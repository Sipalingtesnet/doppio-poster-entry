// Reads POST.json and copies it into /output for the gate.
import * as fs from "fs";

const post = fs.readFileSync("POST.json", "utf-8").trim() + "\n";
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/POST.json", post);
