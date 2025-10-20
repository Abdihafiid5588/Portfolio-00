export default function buildSrcSet(base, widths = [480, 640, 800, 1200]) {
  if (!base) return undefined;
  const [name, ext] = base.split(/\.(?=[^\.]+$)/);
  return widths.map((w) => `${name}-${w}.${ext} ${w}w`).join(', ');
}
