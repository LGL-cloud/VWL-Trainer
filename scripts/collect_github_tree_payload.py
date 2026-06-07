from pathlib import Path
import json

FILES = [
    ".gitignore",
    "index.html",
    "README.md",
    "docs/PROJEKTPLAN.md",
    "wiso-lern-app/index.html",
    "wiso-lern-app/styles.css",
    "wiso-lern-app/app.js",
    "marktmodell-trainer/index.html",
    "marktmodell-trainer/styles.css",
    "marktmodell-trainer/app.js",
    "preis-mengen-quiz-app/index.html",
    "vwl-kurventrainer/index.html",
    "vwl-kurventrainer/README.txt",
    "vwl-kurventrainer/server.cjs",
]

root = Path(__file__).resolve().parents[1]
payload = [
    {
        "path": path,
        "mode": "100644",
        "type": "blob",
        "content": (root / path).read_text(encoding="utf-8"),
    }
    for path in FILES
]
print(json.dumps(payload, ensure_ascii=True))
