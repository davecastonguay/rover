// =====================================================================
//  JellyRover simulator lesson · Stage 5 · One motor and its encoder
//
//  The Encoder Motor chip stands in for one MDD10A channel + one
//  JGB37-3530 motor + its encoder. Wire it like the real FL wheel:
//    GPIO25 -> PWM      GPIO26 -> DIR      chip GND -> ESP32 GND
//    chip A -> GPIO34   chip B -> GPIO35   chip PWR -> relay NO (MOT+)
//
//  Serial Monitor commands (the first three are the same as the real
//  rover firmware, so you'll already know them at the real stage 5):
//    m 0 0.3   spin wheel 0 (FL) at 30 % for 3 s   (try -0.3, 1.0)
//    c         print the encoder count
//    z         zero the count
//    t         check my wiring
//    r         measure counts per second at full speed
//
//  Library: ESP32Encoder by Kevin Harrington
// =====================================================================

#include <ESP32Encoder.h>

const int PIN_PWM = 25, PIN_DIR = 26, PIN_A = 34, PIN_B = 35;
const int PIN_LED = 2;
const uint32_t PWM_HZ = 1000;    // the real rover uses 20000 (silent); 1000 keeps the simulator fast

ESP32Encoder enc;
uint32_t stopAt = 0;             // when the current spin ends (0 = not spinning)

// -1.0 = full reverse, 0 = stop, 1.0 = full forward. The same idea as setMotor() in the firmware.
void setMotor(float cmd) {
  cmd = constrain(cmd, -1.0f, 1.0f);
  digitalWrite(PIN_DIR, cmd >= 0 ? HIGH : LOW);          // the sign picks the direction
  ledcWrite(PIN_PWM, (uint32_t)(fabsf(cmd) * 1023.0f));   // the size picks the speed
}

// Spin for `ms` milliseconds and count how often A and B change, to find wiring faults.
void spinAndWatch(float cmd, uint32_t ms, long &countChange, int &aChanges, int &bChanges) {
  long start = (long)enc.getCount();
  int lastA = digitalRead(PIN_A), lastB = digitalRead(PIN_B);
  aChanges = 0; bChanges = 0;
  setMotor(cmd);
  uint32_t t0 = millis();
  while (millis() - t0 < ms) {
    int a = digitalRead(PIN_A), b = digitalRead(PIN_B);
    if (a != lastA) { aChanges++; lastA = a; }
    if (b != lastB) { bChanges++; lastB = b; }
  }
  setMotor(0);
  countChange = (long)enc.getCount() - start;
}

void wiringCheck() {
  Serial.println("Wiring check: FL forward at 40 % for 1.5 s...");
  long d; int a, b;
  spinAndWatch(0.4, 1500, d, a, b);
  Serial.printf("  A changed %d times, B changed %d times, count changed by %ld\n", a, b, d);
  if (a == 0 && b == 0) {
    Serial.println("  PROBLEM: no encoder pulses at all.");
    Serial.println("  Look at the motor's screen. Did it show RPM?");
    Serial.println("   - yes: check chip A -> GPIO34 and chip B -> GPIO35.");
    Serial.println("   - no (0 or OFF): check GPIO25 -> PWM, GPIO26 -> DIR, GND, and PWR -> relay NO.");
    Serial.println("     OFF means no motor power: is the e-stop switch to the LEFT?");
  } else if (a == 0 || b == 0) {
    Serial.printf("  PROBLEM: only %s is pulsing. Check the %s wire.\n",
                  a ? "A" : "B", a ? "B -> GPIO35" : "A -> GPIO34");
  } else if (d < 0) {
    Serial.println("  PROBLEM: the count goes DOWN when the motor turns forward.");
    Serial.println("  A and B are swapped: swap the wires on GPIO34 and GPIO35.");
    Serial.println("  (On the real rover you can also fix it in code with invertEncoder.)");
  } else {
    Serial.println("  OK: the motor turns, both encoder signals pulse, and the count goes up. Well done!");
  }
}

void measure() {
  Serial.println("Full speed for 4 s. Watch the RPM on the motor's screen...");
  setMotor(1.0);
  delay(2000);                              // let it reach full speed first
  long c0 = (long)enc.getCount();
  delay(2000);
  long perSecond = ((long)enc.getCount() - c0) / 2;
  setMotor(0);
  Serial.printf("  %ld counts per second.\n", perSecond);
  Serial.println("  Counts per wheel turn = counts per second x 60 / RPM on the screen.");
  Serial.println("  Work it out: the real motor should give about 2464.");
}

void setup() {
  pinMode(PIN_DIR, OUTPUT);
  ledcAttach(PIN_PWM, PWM_HZ, 10);          // 10-bit PWM: 0..1023
  setMotor(0);                              // motor off before anything else
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(115200);
  delay(200);
  ESP32Encoder::useInternalWeakPullResistors = puType::none;
  enc.attachFullQuad(PIN_A, PIN_B);
  enc.clearCount();
  Serial.println("Stage 5: one motor. Type t to check your wiring.");
}

void loop() {
  digitalWrite(PIN_LED, (millis() / 500) % 2);
  if (stopAt && millis() > stopAt) { setMotor(0); stopAt = 0; Serial.println("Stopped"); }

  if (!Serial.available()) return;
  String line = Serial.readStringUntil('\n');
  line.trim();
  if (line.startsWith("m")) {
    int w; float s;
    if (sscanf(line.c_str() + 1, "%d %f", &w, &s) == 2 && w == 0) {
      setMotor(s);
      stopAt = millis() + 3000;
      Serial.printf("FL at %.2f for 3 s\n", s);
    } else Serial.println("Use: m 0 <-1..1>   (only wheel 0 is wired in this lesson)");
  } else if (line == "c") {
    Serial.printf("FL: %lld\n", (long long)enc.getCount());
  } else if (line == "z") {
    enc.clearCount();
    Serial.println("Count zeroed");
  } else if (line == "t") {
    wiringCheck();
  } else if (line == "r") {
    measure();
  }
}
