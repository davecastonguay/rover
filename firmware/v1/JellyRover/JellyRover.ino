// =====================================================================
//  JellyRover V1 firmware  (ESP32-WROOM-32 DevKitC, Arduino-ESP32 core 3.x or 4.x)
//
//  What it does
//   - Creates a Wi-Fi network "JellyRover". Join it on the iPhone and open
//     http://192.168.4.1 to get the joystick page.
//   - Drives 4 motors through 2 x Cytron MDD10A (PWM + DIR per wheel).
//   - Reads 4 quadrature encoders and (optionally) runs a speed loop per wheel.
//   - Safety: motors are disarmed at boot, stop if no command for 300 ms,
//     disarm when the phone disconnects, and refuse to run on a low battery.
//     The hardware e-stop works independently of all of this.
//
//  Libraries (Arduino IDE > Tools > Manage Libraries):
//   - "WebSockets" by Markus Sattler
//   - "ESP32Encoder" by Kevin Harrington
//  Board: "ESP32 Dev Module" (Boards Manager: "esp32 by Espressif Systems" 3.x or 4.x, checked with 4.0.0)
//
//  Serial monitor at 115200 baud, line ending "Newline". Bench commands:
//   m <wheel 0-3> <-1.0..1.0>   spin one wheel for 3 s   e.g.  m 0 0.2
//   c                            print encoder counts
//   z                            zero encoder counts
//   b                            print battery voltage
//   Wheel numbers: 0 = FL, 1 = RL, 2 = FR, 3 = RR
//
//  Simulator: sim/README.md runs this same file in Wokwi. The simulator
//  build defines WOKWI_SIM; every "#ifdef WOKWI_SIM" block below is for the
//  simulator only and is left out of the real rover's build.
// =====================================================================

#include <WiFi.h>
#include <WebServer.h>
#include <WebSocketsServer.h>
#include <ESP32Encoder.h>

// ---------------- Settings you will change during the build ----------------
const char* AP_SSID = "JellyRover";
const char* AP_PASS = "jellyrover1";      // at least 8 characters. Change it.

// Stage 5: measure encoder counts for ONE full wheel turn and put it here.
// JGB37-3530 1:56 with an 11-pulse encoder should give about 11 x 4 x 56 = 2464.
// Leave 0 until measured: the speed loop stays off and RPM reads 0.
float COUNTS_PER_WHEEL_REV = 0;

// Stage 9: measured wheel RPM at full command with the wheels in the air.
// 24 V 107 RPM motor on a 20 V battery: expect about 85.
float MAX_WHEEL_RPM = 80;

// Stage 9: turn on after every encoder counts up when its wheel goes forward.
bool USE_PID = false;
float KP = 0.005;                           // duty per RPM of error
float KI = 0.010;                           // duty per RPM*second of error

// Stage 7: make the battery reading match your multimeter (e.g. 1.03).
float BATT_CAL = 1.00;

// Highest motor output allowed, 0..1. Keep 1.0 for 24 V motors.
// Set 0.60 ONLY if you bought 12 V motors (limits them to about 12 V average).
float MAX_DUTY = 1.00;

// Fixed safety values
const uint32_t CMD_TIMEOUT_MS = 300;        // stop if the phone goes quiet
const float BATT_WARN_V = 16.5;             // warning on the phone
const float BATT_CUT_V  = 15.0;             // 3.0 V per cell: disarm
const uint32_t BATT_CUT_HOLD_MS = 2000;     // must stay low this long (ignores load sag)
const float RAMP_PER_S = 2.5;               // max change of wheel command per second

// ---------------- Pins (match the wiring table in the build book) ----------
const int PIN_BATT = 32;                    // 100k / 15k divider from switched battery
const int PIN_LED  = 2;                     // on-board blue LED
// Bottom resistor of the battery divider, in kOhm. Our rover uses a 10k and a
// 5.1k in series (15.1k) in place of the 15k. With a single 15k, put 15.0f.
const float DIV_BOTTOM_K = 15.1f;
const float DIVIDER = (100.0f + DIV_BOTTOM_K) / DIV_BOTTOM_K;

struct Wheel {
  const char* name;
  int pwm, dir, encA, encB;
  bool invertMotor;     // flip if the wheel turns backward on a forward command
  bool invertEncoder;   // flip if counts go down when the wheel goes forward
};

// Right-side motors face the other way, so they start inverted.
Wheel wheels[4] = {
  {"FL", 25, 26, 34, 35, false, false},
  {"RL", 27, 14, 36, 39, false, false},
  {"FR", 23,  5, 16, 17, true,  true },
  {"RR", 18, 19,  4, 13, true,  true },
};

// ---------------- State ----------------
ESP32Encoder enc[4];
int64_t lastCount[4] = {0, 0, 0, 0};
float wheelRpm[4]  = {0, 0, 0, 0};
float wheelOut[4]  = {0, 0, 0, 0};          // what is sent to the driver, -1..1
float wheelCmd[4]  = {0, 0, 0, 0};          // ramped command, -1..1
float integ[4]     = {0, 0, 0, 0};

volatile float joyX = 0, joyY = 0, joySpeed = 0.5;
volatile bool  armed = false;
volatile uint32_t lastCmdMs = 0;

float battV = 0;
bool  battLow = false;
uint32_t battLowSince = 0;

int   benchWheel = -1;
float benchCmd = 0;
uint32_t benchUntil = 0;

WebServer server(80);
WebSocketsServer ws(81);

extern const char INDEX_HTML[];

#ifdef WOKWI_SIM
// ---------------- Simulator only: keyboard remote ----------------
// Buttons in the Wokwi diagram, pressed with the keyboard: arrows drive,
// A arms / disarms, hold Q to fake a lost phone signal (no commands sent).
const int SIM_UP = 21, SIM_DOWN = 22, SIM_LEFT = 15, SIM_RIGHT = 33;
const int SIM_ARM = 12, SIM_LOST = 0;
const float SIM_SPEED = 0.5;                // like the phone's speed slider at 50 %
bool simKeyboard = false;                   // true when the keyboard armed the rover
const uint32_t PWM_HZ = 1000;               // slower PWM keeps the simulator fast
#else
const uint32_t PWM_HZ = 20000;              // 20 kHz: silent motors
#endif

// ---------------- Motors ----------------
void setMotor(int i, float cmd) {
  cmd = constrain(cmd, -1.0f, 1.0f);
  wheelOut[i] = cmd;
  cmd *= MAX_DUTY;
  if (wheels[i].invertMotor) cmd = -cmd;
  digitalWrite(wheels[i].dir, cmd >= 0 ? HIGH : LOW);
  ledcWrite(wheels[i].pwm, (uint32_t)(fabsf(cmd) * 1023.0f));
}

void stopAll() {
  for (int i = 0; i < 4; i++) {
    wheelCmd[i] = 0;
    integ[i] = 0;
    setMotor(i, 0);
  }
}

void disarm(const char* why) {
  if (armed) Serial.printf("Disarmed: %s\n", why);
  armed = false;
  stopAll();
}

// ---------------- Battery ----------------
void readBattery() {
  float v = analogReadMilliVolts(PIN_BATT) / 1000.0f * DIVIDER * BATT_CAL;
  battV = (battV == 0) ? v : battV * 0.9f + v * 0.1f;
  if (battV > 1.0f && battV < BATT_CUT_V) {          // > 1 V: ignore USB-only bench use
    if (battLowSince == 0) battLowSince = millis();
    if (!battLow && millis() - battLowSince > BATT_CUT_HOLD_MS) {
      battLow = true;
      disarm("battery low");
    }
  } else {
    battLowSince = 0;
  }
}

// ---------------- Control loop, 50 Hz ----------------
void controlStep(float dt) {
  // Encoder speeds
  for (int i = 0; i < 4; i++) {
    int64_t c = enc[i].getCount();
    if (wheels[i].invertEncoder) c = -c;
    int64_t d = c - lastCount[i];
    lastCount[i] = c;
    wheelRpm[i] = (COUNTS_PER_WHEEL_REV > 0) ? (d / COUNTS_PER_WHEEL_REV) * (60.0f / dt) : 0;
  }

  // Bench test overrides everything except the hardware e-stop
  if (benchWheel >= 0) {
    if (millis() > benchUntil) { benchWheel = -1; stopAll(); Serial.println("Bench test done"); }
    else for (int i = 0; i < 4; i++) setMotor(i, i == benchWheel ? benchCmd : 0);
    return;
  }

  if (armed && millis() - lastCmdMs > CMD_TIMEOUT_MS) disarm("no command for 300 ms");
  if (!armed) { stopAll(); return; }

  // Skid-steer mix: y = forward, x = turn right
  float y = joyY, x = joyX, s = constrain((float)joySpeed, 0.0f, 1.0f);
  float left = y + x, right = y - x;
  float m = max(1.0f, max(fabsf(left), fabsf(right)));
  left = left / m * s;
  right = right / m * s;
  float target[4] = {left, left, right, right};      // FL, RL, FR, RR

  float step = RAMP_PER_S * dt;
  for (int i = 0; i < 4; i++) {
    // ramp toward the target; stopping (target 0) is allowed to be immediate
    if (target[i] == 0) wheelCmd[i] = 0;
    else wheelCmd[i] += constrain(target[i] - wheelCmd[i], -step, step);

    float out = wheelCmd[i];
    if (USE_PID && COUNTS_PER_WHEEL_REV > 0) {
      if (wheelCmd[i] == 0) {
        integ[i] = 0;
        out = 0;
      } else {
        float err = wheelCmd[i] * MAX_WHEEL_RPM - wheelRpm[i];
        integ[i] = constrain(integ[i] + err * dt, -40.0f, 40.0f);
        out = wheelCmd[i] + KP * err + KI * integ[i];   // feed-forward + PI
      }
    }
    setMotor(i, out);
  }
}

// ---------------- WebSocket messages ----------------
//   A            arm
//   S            stop and disarm
//   D x y s      drive: x,y in -1..1, s (speed limit) in 0..1
void onWs(uint8_t num, WStype_t type, uint8_t* payload, size_t len) {
  if (type == WStype_DISCONNECTED) {
    Serial.printf("Phone %u disconnected\n", num);
    disarm("phone disconnected");
    return;
  }
  if (type == WStype_CONNECTED) {
    Serial.printf("Phone %u connected\n", num);
    return;
  }
  if (type != WStype_TEXT || len == 0) return;

  char buf[48];
  size_t n = min(len, sizeof(buf) - 1);
  memcpy(buf, payload, n);
  buf[n] = 0;

  if (buf[0] == 'D') {
    float x, y, s;
    if (sscanf(buf + 1, "%f %f %f", &x, &y, &s) == 3) {
      joyX = constrain(x, -1.0f, 1.0f);
      joyY = constrain(y, -1.0f, 1.0f);
      joySpeed = constrain(s, 0.0f, 1.0f);
      lastCmdMs = millis();
    }
  } else if (buf[0] == 'A') {
    if (battLow) { ws.sendTXT(num, "{\"msg\":\"Battery low: swap the battery\"}"); return; }
    joyX = 0; joyY = 0;
    lastCmdMs = millis();
    armed = true;
    Serial.println("Armed");
  } else if (buf[0] == 'S') {
    disarm("stop pressed");
  }
}

void sendTelemetry() {
  char out[160];
  snprintf(out, sizeof(out),
    "{\"v\":%.2f,\"a\":%d,\"low\":%d,\"warn\":%d,\"rpm\":[%.0f,%.0f,%.0f,%.0f]}",
    battV, armed ? 1 : 0, battLow ? 1 : 0, (battV > 1 && battV < BATT_WARN_V) ? 1 : 0,
    wheelRpm[0], wheelRpm[1], wheelRpm[2], wheelRpm[3]);
  ws.broadcastTXT(out);
}

#ifdef WOKWI_SIM
// Acts like the phone: arms, then sends a drive command every 50 ms.
void simKeyboardRemote() {
  static uint32_t t = 0;
  static bool armWasUp = true;
  bool armUp = digitalRead(SIM_ARM);        // checked every loop so short taps count
  if (armWasUp && !armUp) {                 // A pressed
    if (armed) { disarm("keyboard stop"); simKeyboard = false; }
    else if (battLow) Serial.println("Battery low: swap the battery");
    else { joyX = 0; joyY = 0; lastCmdMs = millis(); armed = true; simKeyboard = true; Serial.println("Armed (keyboard)"); }
  }
  armWasUp = armUp;
  if (!armed) simKeyboard = false;
  if (millis() - t < 50) return;
  t = millis();
  if (!simKeyboard || !digitalRead(SIM_LOST)) return;   // Q held: send nothing
  joyY = (digitalRead(SIM_UP) ? 0 : 1) - (digitalRead(SIM_DOWN) ? 0 : 1);
  joyX = (digitalRead(SIM_RIGHT) ? 0 : 1) - (digitalRead(SIM_LEFT) ? 0 : 1);
  joySpeed = SIM_SPEED;
  lastCmdMs = millis();
}
#endif

// ---------------- Serial bench commands ----------------
void handleSerial() {
  static char line[40];
  static size_t pos = 0;
  while (Serial.available()) {
    char ch = Serial.read();
    if (ch == '\r') continue;
    if (ch != '\n' && pos < sizeof(line) - 1) { line[pos++] = ch; continue; }
    line[pos] = 0;
    pos = 0;
    if (line[0] == 'm') {
      int w; float c;
      if (sscanf(line + 1, "%d %f", &w, &c) == 2 && w >= 0 && w < 4) {
        armed = false;
        benchWheel = w;
        benchCmd = constrain(c, -1.0f, 1.0f);
        benchUntil = millis() + 3000;
        Serial.printf("Bench: %s at %.2f for 3 s\n", wheels[w].name, benchCmd);
      } else Serial.println("Use: m <0-3> <-1..1>");
    } else if (line[0] == 'c') {
      for (int i = 0; i < 4; i++) {
        long long c = enc[i].getCount();
        if (wheels[i].invertEncoder) c = -c;
        Serial.printf("%s: %lld  ", wheels[i].name, c);
      }
      Serial.println();
    } else if (line[0] == 'z') {
      for (int i = 0; i < 4; i++) { enc[i].clearCount(); lastCount[i] = 0; }
      Serial.println("Counts zeroed");
    } else if (line[0] == 'b') {
      Serial.printf("Battery %.2f V (pin %d mV)\n", battV, (int)analogReadMilliVolts(PIN_BATT));
    }
  }
}

// ---------------- Setup and loop ----------------
void setup() {
  // Motors off before anything else
  for (int i = 0; i < 4; i++) {
    pinMode(wheels[i].dir, OUTPUT);
    digitalWrite(wheels[i].dir, LOW);
    ledcAttach(wheels[i].pwm, PWM_HZ, 10);    // 10-bit (0..1023)
    ledcWrite(wheels[i].pwm, 0);
  }
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(115200);
  delay(200);
  Serial.println("\nJellyRover V1 starting");

  ESP32Encoder::useInternalWeakPullResistors = puType::none;  // external 10k pull-ups
  for (int i = 0; i < 4; i++) {
    enc[i].attachFullQuad(wheels[i].encA, wheels[i].encB);
    enc[i].clearCount();
  }

#ifdef WOKWI_SIM
  // The simulator can't host its own network, so join Wokwi's instead.
  const int simPins[] = {SIM_UP, SIM_DOWN, SIM_LEFT, SIM_RIGHT, SIM_ARM, SIM_LOST};
  for (int p : simPins) pinMode(p, INPUT_PULLUP);
  WiFi.mode(WIFI_STA);
  WiFi.begin("Wokwi-GUEST", "", 6);
  Serial.print("Simulator: joining Wokwi-GUEST");
  for (int i = 0; i < 100 && WiFi.status() != WL_CONNECTED; i++) { delay(100); Serial.print("."); }
  Serial.print(" IP ");
  Serial.println(WiFi.localIP());
  Serial.println("Simulator: keyboard remote ready. Click the circuit, A = arm/stop, arrows = drive, hold Q = lost signal.");
  Serial.println("Simulator: phone page at http://localhost:8180 (VS Code) or http://localhost:9080 (IoT Gateway)");
  // Forwarded ports: the page's WebSocket is on the next port up (8181 / 9081)
  // instead of 81. On the real rover the page is unchanged.
  server.on("/", []() {
    String page = INDEX_HTML;
    page.replace("':81/'", "':'+(location.port&&location.port!='80'?+location.port+1:81)+'/'");
    server.send(200, "text/html", page);
  });
#else
  WiFi.mode(WIFI_AP);
  WiFi.softAP(AP_SSID, AP_PASS);
  Serial.print("Wi-Fi \"");
  Serial.print(AP_SSID);
  Serial.print("\" ready. Open http://");
  Serial.println(WiFi.softAPIP());

  server.on("/", []() { server.send(200, "text/html", INDEX_HTML); });
#endif
  server.onNotFound([]() { server.send(404, "text/plain", "Not found"); });
  server.begin();
  ws.begin();
  ws.onEvent(onWs);
}

void loop() {
  server.handleClient();
  ws.loop();
  handleSerial();
#ifdef WOKWI_SIM
  simKeyboardRemote();
#endif

  static uint32_t tCtrl = 0, tBatt = 0, tTel = 0;
  uint32_t now = millis();
  if (now - tCtrl >= 20) { float dt = (now - tCtrl) / 1000.0f; if (tCtrl == 0) dt = 0.02f; tCtrl = now; controlStep(dt); }
  if (now - tBatt >= 100) { tBatt = now; readBattery(); }
  if (now - tTel >= 200) { tTel = now; sendTelemetry(); }

  // LED: slow blink = disarmed, solid = armed, fast blink = battery low
  bool led = battLow ? (now / 100) % 2 : armed ? true : (now / 600) % 2;
  digitalWrite(PIN_LED, led);
}

// ---------------- The phone page ----------------
const char INDEX_HTML[] = R"rawliteral(<!doctype html>
<html><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,maximum-scale=1,user-scalable=no,viewport-fit=cover">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<title>JellyRover</title>
<style>
:root{--bg:#0f1716;--fg:#e6ecea;--mut:#8fa09b;--acc:#4cc2cc;--red:#e5484d;--amb:#f0a948;--ok:#46b36b}
*{box-sizing:border-box;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
html,body{margin:0;height:100%;background:var(--bg);color:var(--fg);font:16px -apple-system,system-ui,sans-serif;overflow:hidden;touch-action:none}
.app{height:100%;display:flex;flex-direction:column;gap:14px;padding:calc(12px + env(safe-area-inset-top)) 16px calc(16px + env(safe-area-inset-bottom))}
.bar{display:flex;justify-content:space-between;align-items:center;gap:8px;font-variant-numeric:tabular-nums}
.dot{display:inline-block;width:10px;height:10px;border-radius:50%;background:var(--red);margin-right:6px}
.dot.on{background:var(--ok)}
#batt{font-weight:600}#batt.warn{color:var(--amb)}#batt.low{color:var(--red)}
#pad{flex:1;display:flex;align-items:center;justify-content:center;min-height:0}
#ring{position:relative;width:min(78vw,52vh);aspect-ratio:1;border-radius:50%;border:2px solid #2c3835;background:radial-gradient(circle,#18211f 0,#0f1716 70%);touch-action:none}
#knob{position:absolute;left:50%;top:50%;width:34%;height:34%;margin:-17% 0 0 -17%;border-radius:50%;background:var(--acc);opacity:.9}
.row{display:flex;gap:12px}
button{flex:1;font:700 20px -apple-system,system-ui,sans-serif;padding:18px;border:0;border-radius:14px;color:#fff}
#arm{background:#2c6e4a}#arm.armed{background:#1b3a2a;color:var(--mut)}
#stop{background:var(--red)}
label{display:flex;align-items:center;gap:12px;color:var(--mut)}
input[type=range]{flex:1}
#rpm{font:12px ui-monospace,monospace;color:var(--mut);text-align:center}
#msg{color:var(--amb);text-align:center;min-height:1.2em}
</style></head><body><div class="app">
<div class="bar"><span><span id="dot" class="dot"></span><span id="conn">Connecting</span></span><span id="state">Disarmed</span><span id="batt">-- V</span></div>
<div id="pad"><div id="ring"><div id="knob"></div></div></div>
<div id="rpm">FL -- RL -- FR -- RR -- rpm</div>
<div id="msg"></div>
<label>Speed <input id="spd" type="range" min="10" max="100" value="40"><span id="spdv">40%</span></label>
<div class="row"><button id="arm">ARM</button><button id="stop">STOP</button></div>
</div><script>
let ws,x=0,y=0,armed=false;
const $=id=>document.getElementById(id);
function connect(){
  ws=new WebSocket('ws://'+location.hostname+':81/');
  ws.onopen=()=>{$('dot').classList.add('on');$('conn').textContent='Connected'};
  ws.onclose=()=>{$('dot').classList.remove('on');$('conn').textContent='Reconnecting';setArmed(false);setTimeout(connect,1000)};
  ws.onmessage=e=>{let t;try{t=JSON.parse(e.data)}catch(_){return}
    if(t.msg){$('msg').textContent=t.msg;return}
    setArmed(!!t.a);
    const b=$('batt');b.textContent=t.v.toFixed(1)+' V';b.className=t.low?'low':t.warn?'warn':'';
    $('msg').textContent=t.low?'Battery low: swap the battery':t.warn?'Battery getting low':'';
    $('rpm').textContent='FL '+t.rpm[0]+'  RL '+t.rpm[1]+'  FR '+t.rpm[2]+'  RR '+t.rpm[3]+' rpm';};
}
function send(s){if(ws&&ws.readyState===1)ws.send(s)}
function setArmed(a){armed=a;$('state').textContent=a?'ARMED':'Disarmed';$('arm').classList.toggle('armed',a);$('arm').textContent=a?'ARMED':'ARM'}
const ring=$('ring'),knob=$('knob');
function move(e){const r=ring.getBoundingClientRect(),R=r.width/2;
  let dx=e.clientX-(r.left+R),dy=e.clientY-(r.top+R);const d=Math.hypot(dx,dy),max=R*0.66;
  if(d>max){dx*=max/d;dy*=max/d}
  knob.style.transform='translate('+dx+'px,'+dy+'px)';x=dx/max;y=-dy/max;}
function release(){x=0;y=0;knob.style.transform=''}
ring.addEventListener('pointerdown',e=>{ring.setPointerCapture(e.pointerId);move(e)});
ring.addEventListener('pointermove',e=>{if(ring.hasPointerCapture(e.pointerId))move(e)});
ring.addEventListener('pointerup',release);ring.addEventListener('pointercancel',release);
$('spd').oninput=()=>{$('spdv').textContent=$('spd').value+'%'};
$('arm').onclick=()=>send('A');
$('stop').onclick=()=>{release();send('S')};
document.addEventListener('visibilitychange',()=>{if(document.hidden){release();send('S')}});
setInterval(()=>send('D '+x.toFixed(2)+' '+y.toFixed(2)+' '+($('spd').value/100).toFixed(2)),50);
connect();
</script></body></html>)rawliteral";
