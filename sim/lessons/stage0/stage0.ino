// =====================================================================
//  JellyRover simulator lesson · Stage 0 · Your first sketch
//
//  Wiring (2 wires):  LED long leg (A) -> GPIO2,  LED short leg (C) -> GND
//  On the real board this LED is already there: the small blue one.
//
//  What it does: blinks the LED and counts in the Serial Monitor.
// =====================================================================

const int PIN_LED = 2;       // the same pin the rover firmware uses
int blinkMs = 500;           // TRY IT: change to 100, then 1000
int count = 0;

// setup() runs once, when the board powers on.
void setup() {
  pinMode(PIN_LED, OUTPUT);
  Serial.begin(115200);
  delay(200);
  Serial.println("Hello from JellyRover!");   // TRY IT: print your own names
  Serial.println("If the LED blinks, your wiring is right.");
}

// loop() runs again and again, forever.
void loop() {
  digitalWrite(PIN_LED, HIGH);   // LED on
  delay(blinkMs);
  digitalWrite(PIN_LED, LOW);    // LED off
  delay(blinkMs);

  count = count + 1;
  Serial.print("Blink number ");
  Serial.println(count);
}
