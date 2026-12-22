// =====================================================================
//  JellyRover simulator lesson · Stage 7 · All four wheels and the battery
//
//  Wire RL, FR and RR like FL (already wired), using the wiring table:
//    wheel  PWM   DIR   A        B
//    FL     25    26    34       35
//    RL     27    14    36 (VP)  39 (VN)
//    FR     23     5    16       17
//    RR     18    19     4       13
//  Every chip: GND -> ESP32 GND, PWR -> relay NO (MOT+).
//  Battery knob: VCC -> 3V3, GND -> GND, SIG -> GPIO32.
//
//  Serial Monitor commands (the same as the real rover firmware):
//    m 2 0.3   spin one wheel (0 FL, 1 RL, 2 FR, 3 RR) for 3 s
//    c         print the four counts       z   zero them
//    b         print the battery voltage
//    t         test all four wheels, one after the other
//
//  YOUR JOB: the wheel table below starts with every invert flag false,
//  as if you didn't know which way anything turns. Run t, then fix the
//  flags until all four wheels go forward and count up. That's exactly
//  what you'll do at the real stage 7.
//
//  Library: ESP32Encoder by Kevin Harrington
// =====================================================================

#include <ESP32Encoder.h>

struct Wheel {
  const char* name;
  int pwm, dir, encA, encB;
  bool invertMotor;     // flip if the wheel turns backward on a forward command
  bool invertEncoder;   // flip if counts go down when the wheel goes forward
};

// The same table as in the rover firmware. FIX THE FLAGS HERE.
Wheel wheels[4] = {
  {"FL", 25, 26, 34, 35, false, false},
  {"RL", 27, 14, 36, 39, false, false},
  {"FR", 23,  5, 16, 17, false, false},
  {"RR", 18, 19,  4, 13, false, false},
};

const int PIN_BATT = 32, PIN_LED = 2;
const float DIVIDER = (100.0f + 15.0f) / 15.0f;   // the 100k / 15k divider
float BATT_CAL = 1.00;                            // TRY IT: make b match what the knob should read
const uint32_t PWM_HZ = 1000;                     // real rover: 20000

ESP32Encoder enc[4];
uint32_t stopAt = 0;

void setMotor(int i, float cmd) {
  cmd = constrain(cmd, -1.0f, 1.0f);
  if (wheels[i].invertMotor) cmd = -cmd;
  digitalWrite(wheels[i].dir, cmd >= 0 ? HIGH : LOW);
  ledcWrite(wheels[i].pwm, (uint32_t)(fabsf(cmd) * 1023.0f));
}

void stopAll() { for (int i = 0; i < 4; i++) setMotor(i, 0); }

long count(int i) {
  long c = (long)enc[i].getCount();
  return wheels[i].invertEncoder ? -c : c;
}

float battery() {
  return analogReadMilliVolts(PIN_BATT) / 1000.0f * DIVIDER * BATT_CAL;
}

void testAll() {
  Serial.println("Testing each wheel forward at 30 % for 1 s. Watch the screens!");
  for (int i = 0; i < 4; i++) {
    long before = count(i);
    setMotor(i, 0.3);
    delay(1000);
    setMotor(i, 0);
    delay(300);
    long d = count(i) - before;
    Serial.printf("  %s: count changed by %ld. ", wheels[i].name, d);
    if (d == 0) Serial.println("PROBLEM: no counts. Check this wheel's wires (screen shows RPM? then A/B, else PWM/DIR/PWR).");
    else if (d < 0) Serial.println("Counts went DOWN: flip its invertEncoder.");
    else Serial.println("Counts went up: good.");
  }
  Serial.println("Now the direction: each screen should have shown a GREEN bar (pushing the rover forward).");
  Serial.println("ORANGE = backward: flip that wheel's invertMotor first, upload, and run t again.");
}

void setup() {
  for (int i = 0; i < 4; i++) {
    pinMode(wheels[i].dir, OUTPUT);
    ledcAttach(wheels[i].pwm, PWM_HZ, 10);
  }
  stopAll();                                   // motors off before anything else
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(115200);
  delay(200);
  ESP32Encoder::useInternalWeakPullResistors = puType::none;
  for (int i = 0; i < 4; i++) {
    enc[i].attachFullQuad(wheels[i].encA, wheels[i].encB);
    enc[i].clearCount();
  }
  Serial.println("Stage 7: all four wheels. Type t to test them, b for the battery.");
}

void loop() {
  digitalWrite(PIN_LED, (millis() / 500) % 2);
  if (stopAt && millis() > stopAt) { stopAll(); stopAt = 0; Serial.println("Stopped"); }

  if (!Serial.available()) return;
  String line = Serial.readStringUntil('\n');
  line.trim();
  if (line.startsWith("m")) {
    int w; float s;
    if (sscanf(line.c_str() + 1, "%d %f", &w, &s) == 2 && w >= 0 && w < 4) {
      stopAll();
      setMotor(w, s);
      stopAt = millis() + 3000;
      Serial.printf("%s at %.2f for 3 s\n", wheels[w].name, s);
    } else Serial.println("Use: m <0-3> <-1..1>");
  } else if (line == "c") {
    for (int i = 0; i < 4; i++) Serial.printf("%s: %ld  ", wheels[i].name, count(i));
    Serial.println();
  } else if (line == "z") {
    for (int i = 0; i < 4; i++) enc[i].clearCount();
    Serial.println("Counts zeroed");
  } else if (line == "b") {
    Serial.printf("Battery %.2f V (pin %d mV)\n", battery(), (int)analogReadMilliVolts(PIN_BATT));
  } else if (line == "t") {
    testAll();
  }
}
