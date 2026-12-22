// =====================================================================
//  JellyRover simulator lesson · Stage 4 · Power and the e-stop
//
//  In the simulator:            stands in for, on the real rover:
//    slide switch               the mushroom e-stop (NC contact)
//    relay module               the 40 A relay
//    red MOT+ LED               motor power after the relay (MOT+ bus)
//    ESP32 5V pin               the 12 V buck that feeds the e-stop
//
//  Wiring (8 wires): see the lesson on the website.
//
//  The point of this lesson: the e-stop cuts motor power WITHOUT the
//  ESP32. To prove it, type  x  in the Serial Monitor: the ESP32 freezes
//  (like a crash), and the e-stop still works.
// =====================================================================

const int PIN_LED = 2;   // the board's blue LED: blinking = the ESP32 is alive

void setup() {
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(115200);
  delay(200);
  Serial.println("Stage 4: the e-stop and the relay");
  Serial.println("Slide the switch LEFT = e-stop released: MOT+ lights up.");
  Serial.println("Slide it RIGHT = e-stop pressed: MOT+ goes out.");
  Serial.println("Type x to freeze the ESP32, then try the switch again.");
}

void loop() {
  // Heartbeat: blink so you can see the ESP32 is running
  digitalWrite(PIN_LED, (millis() / 500) % 2);

  if (Serial.available() && Serial.read() == 'x') {
    Serial.println("ESP32 frozen (like a crash). The LED stops blinking.");
    Serial.println("The e-stop still switches MOT+: it doesn't need the ESP32.");
    while (true) delay(1000);   // stuck here forever, on purpose. Restart the simulation to recover.
  }
}
