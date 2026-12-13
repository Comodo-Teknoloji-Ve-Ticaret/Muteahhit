// plan-svg.mjs — örnek evin kat planını (3D sahnedeki duvar koordinatlarından) temiz bir mimari SVG olarak üretir.
//   node scripts/plan-svg.mjs  ->  public/media/plan.svg
// Koordinatlar plan pikseli (75 px ≈ 1 m); PlanAnimasyon/src/insaat.js ile aynı.
import { writeFileSync } from 'node:fs'

const WALLS = [
  // [a, b, kalınlık, açıklıklar[[p0, p1, tür]]]
  [[19, 266], [19, 745], 18, [[[19, 420], [19, 540], 'win']]],
  [[12, 266], [640, 266], 22, [[[110, 266], [200, 266], 'win'], [[330, 266], [385, 266], 'win'], [[492, 266], [545, 266], 'win']]],
  [[640, 266], [693, 75], 28, [[[646, 246], [657, 206], 'win']]],
  [[693, 75], [1165, 226], 28, []],
  [[1165, 226], [1146, 516], 28, [[[1163, 262], [1153, 452], 'win']]],
  [[1146, 516], [1015, 850], 28, [[[1116, 589], [1044, 771], 'win']]],
  [[1015, 850], [885, 850], 22, [[[992, 850], [918, 850], 'win']]],
  [[885, 850], [885, 1030], 22, [[[885, 890], [885, 1008], 'win']]],
  [[885, 1030], [300, 1030], 28, [[[515, 1030], [785, 1030], 'win']]],
  [[300, 1030], [300, 266], 22, [[[300, 900], [300, 968], 'door'], [[300, 445], [300, 500], 'door']]],
  [[19, 745], [300, 745], 20, [[[55, 745], [250, 745], 'gar']]],
  [[300, 516], [1146, 516], 20, [[[537, 516], [603, 516], 'door']]],
  [[392, 516], [392, 752], 12, []],
  [[300, 752], [445, 752], 10, []],
  [[435, 266], [435, 516], 10, [[[435, 428], [435, 500], 'door']]],
  [[435, 412], [597, 412], 10, [[[482, 412], [540, 412], 'door']]],
  [[597, 266], [597, 412], 10, []],
  [[597, 412], [790, 412], 10, [[[672, 412], [732, 412], 'door']]],
  [[610, 412], [610, 516], 10, [[[610, 428], [610, 500], 'door']]],
  [[788, 412], [880, 140], 10, []],
  [[652, 218], [835, 272], 10, [[[700, 232], [760, 250], 'pass']]],
  [[440, 752], [440, 1030], 9, [[[440, 845], [440, 962], 'pass']]],
]
const ROOMS = [
  ['Garaj', '24,80 m²', 160, 505],
  ['Kiler', '4,70 m²', 367, 340],
  ['WC', '3,44 m²', 516, 338],
  ['Banyo', '5,71 m²', 690, 340],
  ['Giyinme', '3,87 m²', 762, 178],
  ['Yatak odası', '22,89 m²', 990, 345],
  ['Salon + mutfak', '47,28 m²', 720, 740],
  ['Giriş', '5,72 m²', 372, 900],
  ['Hol', '2,75 m²', 522, 464],
  ['Sundurma', '19,15 m²', 160, 960],
  ['Teras', '', 600, 1110],
]

const INK = '#1c1b19'
const out = []
const seg = (a, b, th, color = INK) => out.push(`<line x1="${a[0].toFixed(1)}" y1="${a[1].toFixed(1)}" x2="${b[0].toFixed(1)}" y2="${b[1].toFixed(1)}" stroke="${color}" stroke-width="${th}" stroke-linecap="square"/>`)

for (const [a, b, th, ops] of WALLS) {
  const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L
  const proj = (p) => (p[0] - a[0]) * ux + (p[1] - a[1]) * uy
  const at = (s) => [a[0] + ux * s, a[1] + uy * s]
  const ol = ops.map(([p, q, t]) => { let s0 = proj(p), s1 = proj(q); if (s0 > s1) [s0, s1] = [s1, s0]; return [s0, s1, t] }).sort((p, q) => p[0] - q[0])
  let cur = 0
  for (const [s0, s1, t] of ol) {
    seg(at(cur), at(s0), th); cur = s1
    const nx = -uy, ny = ux
    if (t === 'win') { // pencere: ince çift çizgi
      for (const k of [-0.22, 0.22]) seg([at(s0)[0] + nx * th * k, at(s0)[1] + ny * th * k], [at(s1)[0] + nx * th * k, at(s1)[1] + ny * th * k], 2)
      seg(at(s0), at(s1), 1.2)
    } else if (t === 'door') { // kapı: kanat + yay
      const w = s1 - s0, p0 = at(s0), tip = [p0[0] + nx * w, p0[1] + ny * w]
      seg(p0, tip, 3)
      out.push(`<path d="M ${tip[0].toFixed(1)} ${tip[1].toFixed(1)} A ${w.toFixed(1)} ${w.toFixed(1)} 0 0 1 ${at(s1)[0].toFixed(1)} ${at(s1)[1].toFixed(1)}" fill="none" stroke="${INK}" stroke-width="1.2" stroke-dasharray="4 4"/>`)
    } else if (t === 'gar') {
      seg(at(s0), at(s1), 4, '#8a857c')
    }
  }
  seg(at(cur), at(L), th)
}
// teras ve sundurma sınırları (kesikli)
out.push(`<rect x="300" y="1030" width="585" height="160" fill="none" stroke="#8a857c" stroke-width="1.5" stroke-dasharray="8 6"/>`)
out.push(`<path d="M 19 745 L 19 1165 L 300 1165" fill="none" stroke="${INK}" stroke-width="3"/>`)
out.push(`<rect x="285" y="1150" width="15" height="15" fill="${INK}"/>`)
// merdiven
for (let i = 0; i < 8; i++) seg([462, 745 - i * 20], [530, 745 - i * 20], 1.2)
seg([462, 745], [462, 590], 1.2)

const labels = ROOMS.map(([n, a, x, y]) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="19" font-weight="600" fill="${INK}">${n}</text>` +
  (a ? `<text x="${x}" y="${y + 22}" text-anchor="middle" font-family="Inter, system-ui, sans-serif" font-size="15" fill="#6b665d">${a}</text>` : ''))

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-20 40 1220 1180" role="img" aria-labelledby="t">
<title id="t">Örnek ev kat planı: salon + mutfak, yatak odası, banyo, giyinme, WC, kiler, giriş, garaj, sundurma ve teras</title>
${out.join('\n')}
${labels.join('\n')}
</svg>
`
writeFileSync(new URL('../public/media/plan.svg', import.meta.url), svg)
console.log('public/media/plan.svg')
