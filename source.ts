import { readFileSync } from "fs";

// Read the entire standard input as a UTF-8 string.
const input: string = readFileSync(0, "utf8");

// Remove one trailing newline; console.log re-adds exactly one.
const body: string = input.replace(/\n$/, "");

// Split into individual lines, preserving empty lines.
const lines: string[] = body.split("\n");

// On each line, swap every adjacent pair of Unicode code points.
const result: string[] = lines.map((line: string) => {
  return line.replace(/(.)(.)/gu, "$2$1");
});

// Rejoin lines and emit with a single trailing newline.
console.log(result.join("\n"));
