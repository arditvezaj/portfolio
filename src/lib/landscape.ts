/** Mountain ridges drawn from a fixed seed, so every render is identical. */
export const WORLD = { width: 2400, height: 1000 };

function ridge(seed: number, base: number, height: number, roughness: number) {
  let state = seed;
  const random = () => {
    state = (state * 16807) % 2147483647;
    return state / 2147483647 - 0.5;
  };
  // Midpoint displacement: split each segment and push the middle up or down.
  let points = [random(), random(), random(), random(), random()];
  let spread = 1;
  for (let pass = 0; pass < 5; pass++) {
    spread *= roughness;
    points = points.flatMap((point, i) =>
      i === points.length - 1
        ? [point]
        : [point, (point + points[i + 1]) / 2 + random() * spread],
    );
  }
  const step = WORLD.width / (points.length - 1);
  const line = points
    .map((p, i) => `${Math.round(i * step)} ${Math.round(base - p * height)}`)
    .join("L");
  return `M${line}V${WORLD.height}H0Z`;
}

export const ridges = [
  ridge(8117, 585, 210, 0.56),
  ridge(3391, 665, 190, 0.54),
  ridge(5023, 745, 170, 0.5),
  ridge(1277, 830, 150, 0.46),
  ridge(9043, 915, 110, 0.42),
];
