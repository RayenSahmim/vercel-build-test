import { mkdir, writeFile } from "node:fs/promises"

await mkdir("dist", { recursive: true })
await writeFile(
  "dist/index.html",
  "<html><body><h1>Emulator CodeBuild test deployment</h1></body></html>",
  "utf8"
)
