#version 440

// Kaiju Terminal: a prompt and a cursor wait in the dark. Then letters fall and
// write the monster around them. After a while they wash it away, and it comes
// back at a different place. This is the shader `monster` of the terminal Kaiju.

layout(location = 0) in vec2 qt_TexCoord0;
layout(location = 0) out vec4 fragColor;

layout(std140, binding = 0) uniform buf {
  mat4 qt_Matrix;
  float qt_Opacity;
  float time;
  float seed;
  vec2 size;
  vec4 background;
  vec4 foreground;
  vec4 accent;
};

// Seconds: one visit, the first letter, and the moment when the monster goes.
const float LENGTH = 40.0;
const float WRITE = 4.0;
const float LEAVE = 35.5;

// The monster has 16 rows of 16 pixels, from the top. Its eyes are a prompt and a cursor.
const int BODY[16] = int[16](0x0000, 0x2004, 0x300c, 0x3a5c, 0x7ffe, 0x7ffe, 0x79e6, 0x79ce, 0x799e, 0x79ce, 0x79e6, 0x7ffe, 0x7ffe, 0x766e, 0x6246, 0x0000);
// The word kaiju has 12 rows, and each letter has 6 dots in a row.
const int WORD[12] = int[12](0x0060c003, 0x0060c003, 0x00000003, 0x3370e7b3, 0x3360cc1b, 0x3360cf8f, 0x3360cccf, 0x3360ccdb, 0x3e61efb3, 0x006c0000, 0x00380000, 0x00000000);

float random(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

bool body(ivec2 p) { return p.x >= 0 && p.y >= 0 && p.x < 16 && p.y < 16 && ((BODY[p.y] >> p.x) & 1) == 1; }

// The ink of the word. `p` counts the dots.
float word(vec2 p) {
  ivec2 d = ivec2(floor(mod(p, vec2(36.0, 12.0)))) - ivec2(1, 0);
  return d.x < 0 || d.x % 7 == 6 ? 0.0 : float((WORD[d.y] >> (d.x / 7 * 6 + d.x % 7)) & 1);
}

// A weak rain of single letters, far behind.
float rain(vec2 p) {
  vec2 cell = floor(p / vec2(7.0, 12.0));
  float a = random(vec2(cell.x, seed + 1.0)), b = random(vec2(cell.x * 1.3, seed + 5.0));
  if (a < 0.72) return 0.0;
  float len = 10.0 + 24.0 * b, run = 75.0 + len;
  float behind = floor(mod(time * (3.0 + 5.0 * b) + a * 900.0, run)) - cell.y;
  if (behind < 0.0 || behind > len) return 0.0;
  float letter = mod(cell.x + cell.y * 2.0, 5.0);
  vec2 dot_ = vec2(1.0 + letter * 7.0 + mod(p.x, 7.0), mod(p.y, 12.0));
  return word(dot_) * (1.0 - behind / len) * (0.35 + 0.65 * b) * (behind < 1.0 ? 1.5 : 1.0);
}

void main() {
  vec2 at = floor(qt_TexCoord0 * size) + 0.5;
  float visit = floor(time / LENGTH), t = mod(time, LENGTH);
  // Each visit has its own place, so no part of the display stays lit.
  vec2 room = max(size - vec2(576.0), vec2(0.0));
  vec2 corner = floor(room * vec2(fract(0.62 + visit * 0.382), fract(0.5 + visit * 0.618)));
  vec2 p = at - corner;

  vec3 red = accent.rgb, hotter = foreground.rgb;
  vec3 color = background.rgb;
  ivec2 pixel = ivec2(floor(p / 36.0));
  bool inside = p.x >= 0.0 && p.y >= 0.0 && p.x < 576.0 && p.y < 576.0;
  bool lit_eye = false;
  float ink = 0.0;
  vec3 tint = red;

  if (inside) {
    ivec2 cell = ivec2(p / vec2(7.2, 12.0));
    bool eyes = pixel.x > 2 && pixel.x < 13 && pixel.y > 5 && pixel.y < 11, solid = body(pixel);
    float blink = mod(time, 6.5);
    bool closed = blink > 6.3 && cell.y != 25 && t > WRITE + 4.0;
    float a = random(vec2(cell.x, 3.0)), c = random(vec2(float(cell.x) * 1.7, 9.0)), y = float(cell.y);
    float wrote = (t - WRITE - 0.9 * a) * 30.0 - y, gone = (t - LEAVE - 0.9 * a) * 30.0 - y;
    if (wrote > 0.0 && gone < 0.0 && (solid || (eyes && closed))) {
      float len = 16.0 + 22.0 * c, behind = floor(mod(time * (5.0 + 7.0 * c) + a * 90.0, 48.0 + len + 20.0 * a)) - y;
      float lit = behind < 0.0 ? 0.0 : max(1.0 - behind / len, 0.0);
      float hot = max(behind < 0.0 ? 0.0 : exp(-behind * 1.1), max(exp(-wrote * 0.35), exp(gone * 0.5)));
      tint = mix(red, hotter, hot);
      ink = 0.10 + word(p) * min(0.42 + 0.40 * lit + 0.08 * random(vec2(cell)) + 0.5 * hot, 0.9);
    }
    // The prompt and the cursor wait. The letters that fall switch them off.
    if (eyes && !solid && wrote <= 0.0) {
      bool cursor = pixel.x > 7;
      bool on = t > 0.6 && (!cursor || mod(t - 0.6, 1.0) < 0.55 || t > WRITE - 0.4);
      if (on) { ink = 0.95; tint = red; }
    }
  }
  color = mix(color + red * rain(at) * 0.13 * (inside && body(pixel) ? 0.0 : 1.0), tint, ink);
  color *= smoothstep(0.0, 1.0, time);
  fragColor = vec4(color, 1.0) * qt_Opacity;
}
