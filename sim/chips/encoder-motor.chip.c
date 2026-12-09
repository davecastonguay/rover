// =====================================================================
//  JellyRover simulator: fake JGB37 encoder gear motor + MDD10A channel
//  (Wokwi custom chip, compiled to WebAssembly)
//
//  Inputs (from the ESP32, like one Cytron MDD10A channel):
//    PWM  speed, 0..100 % duty (any PWM frequency)
//    DIR  HIGH = motor turns "positive", LOW = "negative"
//    PWR  motor power. HIGH when the e-stop relay is closed (MOT+ live)
//  Outputs (like the motor's Hall encoder):
//    A, B quadrature. Turning positive makes B lead A, which ESP32Encoder
//         counts UP. Turning negative counts down.
//
//  The motor speeds up and slows down smoothly (no physics, no current).
//  The little screen shows the wheel name and its RPM in ROBOT terms:
//  positive = this wheel pushes the rover forward.
//
//  Attributes (set in diagram.json, "attrs"):
//    wheel     0 FL, 1 RL, 2 FR, 3 RR (only for the screen label)
//    mirrored  1 for right-side motors: they face the other way, so
//              robot-forward is the motor's negative direction
//    maxRpm    wheel RPM at 100 % duty, no load (default 85)
//    cpr       encoder counts per wheel turn (default 2464 = 11 x 4 x 56)
//    reverse   1 swaps A and B (a motor wired "backwards")
//  Control (slider while the simulation runs):
//    load      0..100. Slows the wheel like grass or a hill. At 100 the
//              wheel stalls below half duty.
//
//  No C library: this file builds with plain clang (see build.sh) and in
//  the wokwi.com editor.
// =====================================================================
#include "wokwi-api.h"

#define MAX_CHIPS 8
#define TICK_US 1000          // motor model step: 1 ms
#define DRAW_EVERY 50         // redraw the screen every 50 ms
#define FB_W 80
#define FB_H 32

typedef struct {
  pin_t pwm, dir, pwr, a, b;
  uint32_t aWheel, aMirror, aMaxRpm, aCpr, aReverse, aLoad;
  // PWM measurement
  uint64_t lastRise, lastEdge;
  uint64_t period, high;
  float duty;
  // Motor model
  float rpm;      // motor frame, signed
  int phase;      // 0..3 quadrature state
  bool edgeRunning;
  uint64_t lastEdgeAt, nextEdgeAt;
  timer_t edgeTimer;
  uint32_t ticks;
  buffer_t fb;
  uint32_t fbw, fbh;
  uint8_t pix[FB_W * FB_H * 4];
} chip_t;

static chip_t chips[MAX_CHIPS];
static int chipCount = 0;

// The compiler may call these for loops; give them a home (weak, so a C
// library wins if there is one).
__attribute__((weak)) void *memset(void *d, int c, unsigned long n) {
  unsigned char *p = d; while (n--) *p++ = (unsigned char)c; return d;
}
__attribute__((weak)) void *memcpy(void *d, const void *s, unsigned long n) {
  unsigned char *p = d; const unsigned char *q = s; while (n--) *p++ = *q++; return d;
}

static float fabsf_(float x) { return x < 0 ? -x : x; }

// ---------------- PWM duty measurement ----------------
static void on_pwm(void *user_data, pin_t pin, uint32_t value) {
  chip_t *c = user_data;
  uint64_t now = get_sim_nanos();
  if (value) {
    if (c->lastRise) c->period = now - c->lastRise;
    c->lastRise = now;
  } else if (c->lastRise) {
    c->high = now - c->lastRise;
  }
  c->lastEdge = now;
  if (c->period > 0 && c->high <= c->period) c->duty = (float)c->high / (float)c->period;
}

// ---------------- Tiny 3x5 font ----------------
static const char FONT_CH[] = "0123456789FLR-+OP ";
static const uint16_t FONT[] = {
  0x7B6F, 0x2C97, 0x73E7, 0x73CF, 0x5BC9, 0x79CF, 0x79EF, 0x7249, 0x7BEF, 0x7BCF,
  0x79A4, 0x4927, 0x7BAD, 0x01C0, 0x05D0, 0x7B6F, 0x7BE4, 0x0000,
};

static void px(chip_t *c, int x, int y, uint8_t r, uint8_t g, uint8_t b) {
  if (x < 0 || y < 0 || x >= FB_W || y >= FB_H) return;
  uint8_t *p = &c->pix[(y * FB_W + x) * 4];
  p[0] = r; p[1] = g; p[2] = b; p[3] = 255;
}

static void rect(chip_t *c, int x0, int y0, int w, int h, uint8_t r, uint8_t g, uint8_t b) {
  for (int y = y0; y < y0 + h; y++) for (int x = x0; x < x0 + w; x++) px(c, x, y, r, g, b);
}

static int text(chip_t *c, int x, int y, const char *s, uint8_t r, uint8_t g, uint8_t b) {
  for (; *s; s++) {
    int idx = -1;
    for (int i = 0; FONT_CH[i]; i++) if (FONT_CH[i] == *s) { idx = i; break; }
    if (idx >= 0) {
      uint16_t bits = FONT[idx];
      for (int row = 0; row < 5; row++)
        for (int col = 0; col < 3; col++)
          if (bits & (1 << (14 - (row * 3 + col)))) rect(c, x + col * 2, y + row * 2, 2, 2, r, g, b);
    }
    x += 8;
  }
  return x;
}

static void draw(chip_t *c) {
  static const char *names[4] = {"FL", "RL", "FR", "RR"};
  uint32_t w = attr_read(c->aWheel);
  bool power = pin_read(c->pwr);
  float robotRpm = attr_read(c->aMirror) ? -c->rpm : c->rpm;
  float maxRpm = attr_read_float(c->aMaxRpm);
  if (maxRpm < 1) maxRpm = 1;

  rect(c, 0, 0, FB_W, FB_H, 16, 23, 22);
  text(c, 2, 2, w < 4 ? names[w] : "", 140, 160, 155);

  char buf[6];
  int n = (int)(fabsf_(robotRpm) + 0.5f);
  if (!power && n == 0) {
    text(c, 34, 2, "OFF", 229, 72, 77);
  } else {
    if (n > 999) n = 999;
    int i = 0;
    buf[i++] = robotRpm < -0.5f ? '-' : robotRpm > 0.5f ? '+' : ' ';
    if (n >= 100) buf[i++] = '0' + n / 100;
    if (n >= 10) buf[i++] = '0' + (n / 10) % 10;
    buf[i++] = '0' + n % 10;
    buf[i] = 0;
    text(c, 34, 2, buf, 230, 236, 234);
  }

  // Speed bar: green to the right = pushing the rover forward,
  // orange to the left = backward.
  int mid = FB_W / 2;
  rect(c, 2, 20, FB_W - 4, 9, 44, 56, 53);
  int len = (int)(fabsf_(robotRpm) / maxRpm * (FB_W / 2 - 3));
  if (len > FB_W / 2 - 3) len = FB_W / 2 - 3;
  if (robotRpm > 0) rect(c, mid, 21, len, 7, 70, 179, 107);
  else rect(c, mid - len, 21, len, 7, 240, 169, 72);
  rect(c, mid, 19, 1, 11, 230, 236, 234);

  buffer_write(c->fb, 0, c->pix, sizeof(c->pix));
}

// ---------------- Motor + encoder model ----------------
static void step_encoder(chip_t *c, int dirSign) {
  static const uint8_t SEQ_A[4] = {0, 0, 1, 1};
  static const uint8_t SEQ_B[4] = {0, 1, 1, 0};   // B leads A when stepping +1
  if (attr_read(c->aReverse)) dirSign = -dirSign;
  c->phase = (c->phase + dirSign) & 3;
  pin_write(c->a, SEQ_A[c->phase]);
  pin_write(c->b, SEQ_B[c->phase]);
}

// Encoder edges get their own one-shot timer, spaced by the current speed.
// Called after each edge and every model tick (so speeding up is not
// stuck behind a long wait that was planned while the wheel was slow).
static void schedule_edge(chip_t *c) {
  uint64_t now = get_sim_nanos();
  float cps = fabsf_(c->rpm) / 60.0f * attr_read_float(c->aCpr);   // counts per second
  if (cps < 0.5f) {
    if (c->edgeRunning) timer_stop(c->edgeTimer);
    c->edgeRunning = false;
    return;
  }
  uint64_t due = c->lastEdgeAt + (uint64_t)(1e9f / cps);
  if (due < now + 1000) due = now + 1000;
  if (c->edgeRunning && due >= c->nextEdgeAt) return;   // already planned sooner
  c->edgeRunning = true;
  c->nextEdgeAt = due;
  timer_start_ns(c->edgeTimer, due - now, false);
}

static void on_edge(void *user_data) {
  chip_t *c = user_data;
  c->edgeRunning = false;
  c->lastEdgeAt = get_sim_nanos();
  if (c->rpm > 0) step_encoder(c, +1);
  else if (c->rpm < 0) step_encoder(c, -1);
  schedule_edge(c);
}

static void on_tick(void *user_data) {
  chip_t *c = user_data;
  const float dt = TICK_US / 1e6f;
  uint64_t now = get_sim_nanos();

  // PWM stopped toggling: it is sitting at 0 % or 100 %
  if (now - c->lastEdge > 2000000ULL) {
    c->duty = pin_read(c->pwm) ? 1.0f : 0.0f;
    c->period = 0;
    c->lastRise = 0;
  }

  bool power = pin_read(c->pwr);
  float maxRpm = attr_read_float(c->aMaxRpm);
  float load = attr_read_float(c->aLoad) / 100.0f;
  if (load < 0) load = 0;
  if (load > 1) load = 1;

  float target = 0;
  float tau = 0.25f;                       // coasting with no power
  if (power) {
    // Simple DC motor: speed follows voltage, minus a droop for the load.
    float drive = c->duty - load * 0.5f;
    if (drive < 0) drive = 0;
    target = drive * maxRpm * (pin_read(c->dir) ? 1.0f : -1.0f);
    tau = 0.12f;                           // the driver brakes when PWM is low
  }
  c->rpm += (target - c->rpm) * (dt / tau);
  if (fabsf_(c->rpm) < 0.05f && target == 0) c->rpm = 0;

  // Encoder edges run on their own timer while the wheel turns
  schedule_edge(c);

  if (++c->ticks >= DRAW_EVERY) { c->ticks = 0; draw(c); }
}

void chip_init(void) {
  if (chipCount >= MAX_CHIPS) return;
  chip_t *c = &chips[chipCount++];

  c->pwm = pin_init("PWM", INPUT_PULLDOWN);
  c->dir = pin_init("DIR", INPUT_PULLDOWN);
  c->pwr = pin_init("PWR", INPUT_PULLDOWN);
  c->a = pin_init("A", OUTPUT_LOW);
  c->b = pin_init("B", OUTPUT_LOW);

  c->aWheel = attr_init("wheel", 0);
  c->aMirror = attr_init("mirrored", 0);
  c->aReverse = attr_init("reverse", 0);
  c->aMaxRpm = attr_init_float("maxRpm", 85.0f);
  c->aCpr = attr_init_float("cpr", 2464.0f);
  c->aLoad = attr_init_float("load", 0.0f);

  const pin_watch_config_t watch = { .user_data = c, .edge = BOTH, .pin_change = on_pwm };
  pin_watch(c->pwm, &watch);

  c->fb = framebuffer_init(&c->fbw, &c->fbh);
  draw(c);

  const timer_config_t ec = { .user_data = c, .callback = on_edge };
  c->edgeTimer = timer_init(&ec);
  const timer_config_t tc = { .user_data = c, .callback = on_tick };
  timer_t t = timer_init(&tc);
  timer_start(t, TICK_US, true);
}
