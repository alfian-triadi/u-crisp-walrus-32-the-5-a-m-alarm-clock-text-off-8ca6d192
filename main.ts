import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

// The 5 A.M. Alarm Clock Text-Off — the text an alarm clock sends its
// owner at five in the morning, ending with a period.
const alarmText =
  "Wake up, it's 5 a.m. and your future self just texted me to say he's disappointed in both of us.";

const counted = [...alarmText].length;
if (counted === 0 || counted > 280) {
  throw new Error(`alarm text must be 1-280 characters, counted ${counted}`);
}
if (!alarmText.endsWith(".")) {
  throw new Error("alarm text must end with a period");
}
if (!/\S/.test(alarmText)) {
  throw new Error("alarm text must contain real text, not only whitespace");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", alarmText, "utf8");

const echoed = readFileSync("/output/entry.txt", "utf8");
if (echoed !== alarmText) {
  throw new Error("read-back mismatch: /output/entry.txt is not the alarm text");
}

// Print it as well: the judge and a curious human read the same bytes.
console.log(alarmText);
