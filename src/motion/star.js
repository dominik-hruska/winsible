// The winsible four-point star (same curve as assets/img/icons/star.svg),
// normalised: centred on 0,0 with a tip radius of 1.
export const STAR_PATH =
  "M0 -1C0.0195 -0.456 0.456 -0.0195 1 0C0.456 0.0195 0.0195 0.456 0 1C-0.0195 0.456 -0.456 0.0195 -1 0C-0.456 -0.0195 -0.0195 -0.456 0 -1Z";

// Radius of the biggest circle that fits inside the unit star (its "waist").
// A star of tip radius R covers everything within R * STAR_INNER of its centre.
export const STAR_INNER = 0.429;

const SEGMENTS = [
  [[0, -1], [0.0195, -0.456], [0.456, -0.0195], [1, 0]],
  [[1, 0], [0.456, 0.0195], [0.0195, 0.456], [0, 1]],
  [[0, 1], [-0.0195, 0.456], [-0.456, 0.0195], [-1, 0]],
  [[-1, 0], [-0.456, -0.0195], [-0.0195, -0.456], [0, -1]],
];

function bezier([p0, p1, p2, p3], t) {
  const u = 1 - t;
  const a = u * u * u;
  const b = 3 * u * u * t;
  const c = 3 * u * t * t;
  const d = t * t * t;
  return [
    a * p0[0] + b * p1[0] + c * p2[0] + d * p3[0],
    a * p0[1] + b * p1[1] + c * p2[1] + d * p3[1],
  ];
}

// Outline sampled into points, for CSS polygon() clip paths.
export const STAR_POINTS = SEGMENTS.flatMap((seg) =>
  Array.from({ length: 14 }, (_, i) => bezier(seg, i / 14))
);

function starPoints(cx, cy, radius, rotationDeg) {
  const a = (rotationDeg * Math.PI) / 180;
  const cos = Math.cos(a);
  const sin = Math.sin(a);
  return STAR_POINTS.map(([x, y]) => [
    (cx + (x * cos - y * sin) * radius).toFixed(1),
    (cy + (x * sin + y * cos) * radius).toFixed(1),
  ]);
}

// clip-path showing only the star
export function starPolygon(cx, cy, radius, rotationDeg = 0) {
  const pts = starPoints(cx, cy, radius, rotationDeg);
  return `polygon(${pts.map(([x, y]) => `${x}px ${y}px`).join(", ")})`;
}

// clip-path showing a w×h box with a star-shaped hole punched through it
export function starHole(w, h, cx, cy, radius, rotationDeg = 0) {
  const pts = starPoints(cx, cy, radius, rotationDeg);
  const star = pts.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y}`).join(" ");
  // (padded past the edges so no sliver of the old page is cut off)
  return `path(evenodd, "M-50 -50H${w + 50}V${h + 50}H-50Z ${star}Z")`;
}
