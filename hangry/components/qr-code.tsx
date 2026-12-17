import { memo } from "react";

// One version 3-L block, byte mode with a UTF-8 ECI header, mask 0.
function multiply(x: number, y: number) {
  let result = 0;
  while (y) {
    if (y & 1) result ^= x;
    y >>= 1;
    x = (x << 1) ^ (x & 128 ? 0x11d : 0);
  }
  return result;
}
function codewords(bytes: Uint8Array) {
  const bits: number[] = [];
  function append(value: number, width: number) {
    for (let i = width - 1; i >= 0; i--) bits.push((value >> i) & 1);
  }
  append(7, 4);
  append(26, 8);
  append(4, 4);
  append(bytes.length, 8);
  for (const byte of bytes) append(byte, 8);

  if (bits.length < 440) append(0, 8);
  const padding = (440 - bits.length) / 8;
  for (let i = 0; i < padding; i++) append(i % 2 ? 17 : 236, 8);
  appendParity(bits);
  return bits;
}
function appendParity(bits: number[]) {
  let polynomial = [1],
    alpha = 1;
  for (let i = 0; i < 15; i++) {
    const next = [...polynomial, 0];
    polynomial.forEach((v, j) => {
      next[j + 1] ^= multiply(v, alpha);
    });
    polynomial = next;
    alpha = multiply(alpha, 2);
  }
  const parity = Array<number>(15).fill(0);
  for (let i = 0; i < 440; i += 8) {
    const factor = bits.slice(i, i + 8).reduce((a, b) => 2 * a + b, 0) ^ parity[0];
    parity.shift();
    parity.push(0);
    for (let j = 0; j < 15; j++) parity[j] ^= multiply(polynomial[j + 1], factor);
  }
  for (const byte of parity) for (let i = 7; i >= 0; i--) bits.push((byte >> i) & 1);
}
function encode(value: string) {
  const bytes = new TextEncoder().encode(value);
  if (bytes.length > 52) return null;
  const grid = Array.from({ length: 29 }, () => Array<number>(29).fill(-1));
  function mark(x: number, y: number, dark: boolean) {
    if (x >= 0 && x < 29 && y >= 0 && y < 29) grid[y][x] = Number(dark);
  }
  for (let i = 0; i < 29; i++) {
    mark(6, i, i % 2 === 0);
    mark(i, 6, i % 2 === 0);
  }
  drawPatterns(mark);
  drawFormat(mark);
  placeData(grid, codewords(bytes));
  return grid;
}
type Mark = (x: number, y: number, dark: boolean) => void;
function drawPatterns(mark: Mark) {
  for (const [x, y] of [
    [3, 3],
    [25, 3],
    [3, 25],
    [22, 22],
  ]) {
    drawPattern(mark, x, y);
  }
}
function drawPattern(mark: Mark, x: number, y: number) {
  const alignment = x === 22,
    limit = alignment ? 2 : 4;
  for (let a = -limit; a <= limit; a++)
    for (let b = -limit; b <= limit; b++) {
      const r = Math.max(Math.abs(a), Math.abs(b));
      mark(x + a, y + b, alignment ? r !== 1 : r !== 2 && r !== 4);
    }
}
function drawFormat(mark: Mark) {
  const format = (i: number) => Boolean((0x77c4 >> i) & 1);
  // Skip the timing row and column on the top-left copy.
  const positions = [0, 1, 2, 3, 4, 5, 7, 8];
  for (let i = 0; i < 8; i++) {
    mark(8, positions[i], format(i));
    mark(28 - i, 8, format(i));
  }
  for (let i = 8; i < 15; i++) {
    mark(positions[14 - i], 8, format(i));
    mark(8, 14 + i, format(i));
  }
  mark(8, 21, true);
}
function placeData(grid: number[][], bits: number[]) {
  let index = 0,
    up = true;
  function place(x: number, y: number) {
    if (grid[y][x] === -1) grid[y][x] = (bits[index++] ?? 0) ^ Number((x + y) % 2 === 0);
  }
  for (let right = 28; right > 0; right -= 2) {
    if (right === 6) right--;
    for (let i = 0; i < 29; i++) {
      const y = up ? 28 - i : i;
      place(right, y);
      place(right - 1, y);
    }
    up = !up;
  }
}
export const QRCode = memo(function QRCode({
  value = "https://example.com",
  label = "QR code",
}: Readonly<{ value?: string; label?: string }>) {
  const matrix = encode(value);
  if (!matrix) return <output className="text-sm">Use up to 52 UTF-8 bytes.</output>;
  const path = matrix
    .flatMap((row, y) => row.map((dark, x) => (dark ? "M" + x + " " + y + "h1v1h-1z" : "")))
    .join("");
  return (
    <svg
      aria-label={label}

      viewBox="-4 -4 37 37"
      shapeRendering="crispEdges"
      className="size-56 max-w-full rounded-xl bg-white"
    >
      <title>{label}</title>
      <path d={path} fill="black" />
    </svg>
  );
});
