import { readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const inputDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const inputName = readdirSync(inputDir).find((name) => name.endsWith('.in'));
if (inputName === undefined) throw new Error(`No .in file in ${inputDir}`);

const inputPath = join(inputDir, inputName);
const outputPath = join(outputDir, inputName.slice(0, -3) + '.out');
const input = readFileSync(inputPath);
let output = Buffer.allocUnsafe(Math.max(16, (input.length + 1) * 11));
let outAt = 0;

let chars = 0;
let invalid = false;
let firstA = 0;
let firstB = 0;
let ccValid = true;
let head = 0;
let rem = 0;

function flushLine(): void {
  const countryOk = ccValid && firstA >= 65 && firstA <= 90 && firstB >= 65 && firstB <= 90;
  let valid = countryOk && !invalid && chars >= 15 && chars <= 34 && chars >= 4;
  if (valid && (rem * 27 + head) % 97 !== 1) valid = false;

  if (outAt + 11 > output.length) {
    const grown = Buffer.allocUnsafe(Math.max(output.length * 2, outAt + 11));
    output.copy(grown, 0, 0, outAt);
    output = grown;
  }
  if (countryOk) {
    output[outAt++] = firstA;
    output[outAt++] = firstB;
  } else {
    output[outAt++] = 88;
    output[outAt++] = 88;
  }
  output[outAt++] = 32;
  if (valid) {
    output[outAt++] = 86;
    output[outAt++] = 65;
    output[outAt++] = 76;
    output[outAt++] = 73;
    output[outAt++] = 68;
  } else {
    output[outAt++] = 73;
    output[outAt++] = 78;
    output[outAt++] = 86;
    output[outAt++] = 65;
    output[outAt++] = 76;
    output[outAt++] = 73;
    output[outAt++] = 68;
  }
  output[outAt++] = 10;

  chars = 0;
  invalid = false;
  firstA = 0;
  firstB = 0;
  ccValid = true;
  head = 0;
  rem = 0;
}

for (let i = 0; i < input.length; i++) {
  const byte = input[i];
  if (byte === 10) {
    flushLine();
    continue;
  }
  if (byte === 32 || (byte & 0xc0) === 0x80) continue;

  // Every non-ASCII UTF-8 leading byte represents one non-ASCII character.
  // It can never satisfy the IBAN alphabet, but still counts toward length.
  const position = chars++;
  if (byte >= 0x80) {
    invalid = true;
    if (position < 2) ccValid = false;
    continue;
  }

  let c = byte;
  if (c >= 97 && c <= 122) c -= 32;
  if (position === 0) firstA = c;
  else if (position === 1) firstB = c;

  if (position < 2) {
    if (c < 65 || c > 90) ccValid = false;
  }
  if (chars > 34) {
    invalid = true;
    continue;
  }

  if (position < 4) {
    if (position < 2) {
      if (c < 65 || c > 90) invalid = true;
      head = head * 100 + (c - 55);
    } else {
      if (c < 48 || c > 57) invalid = true;
      head = head * 10 + (c - 48);
    }
  } else {
    let value: number;
    let width: number;
    if (c >= 48 && c <= 57) {
      value = c - 48;
      width = 1;
    } else if (c >= 65 && c <= 90) {
      value = c - 55;
      width = 2;
    } else {
      invalid = true;
      continue;
    }
    if (!invalid) {
      rem = rem * (width === 1 ? 10 : 100) + value;
      if (rem > 20000000) rem %= 97;
    }
  }
}

// A trailing LF terminates the preceding line; it does not start another.
if (input.length > 0 && input[input.length - 1] !== 10) flushLine();

writeFileSync(outputPath, output.subarray(0, outAt));
