const seed = "snfmqphd";
const part1Start = 1679n;
const passStart = part1Start + 100000000000000n;
const passLength = 16n;
const baseLen = BigInt(seed.length);

function charAt1Based(pos) {
  let current = pos;

  while (current > baseLen) {
    const target = current - baseLen - 1n;
    let n = isqrt(8n * target + 1n);
    n = (n + 1n) / 2n;

    while (baseLen + (n * (n - 1n)) / 2n >= current) {
      n -= 1n;
    }
    while (baseLen + (n * (n + 1n)) / 2n < current) {
      n += 1n;
    }

    const prevLen = baseLen + (n * (n - 1n)) / 2n;
    const offset = current - prevLen;
    current = 2n * n - offset;
  }

  return seed[Number(current - 1n)];
}

function isqrt(value) {
  if (value < 2n) return value;
  let x0 = value;
  let x1 = (x0 + value / x0) >> 1n;
  while (x1 < x0) {
    x0 = x1;
    x1 = (x0 + value / x0) >> 1n;
  }
  return x0;
}

let password = "";
for (let i = 0n; i < passLength; i += 1n) {
  password += charAt1Based(passStart + i);
}

console.log(password);
