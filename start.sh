#!/usr/bin/env bash
set -euo pipefail

PROJECT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd -P)"
cd "$PROJECT_DIR"
PORT="${PORT:-3000}"
[[ "$PORT" =~ ^[0-9]+$ ]] && (( PORT > 0 && PORT < 65536 )) || { echo 'PORT must be between 1 and 65535.' >&2; exit 1; }
: "${OPENCODE_WEB_DIR:?OPENCODE_WEB_DIR must point to worker metadata storage}"
DIST_DIR="$PROJECT_DIR/dist"

/usr/bin/time -p mkdir -p "$DIST_DIR" "$OPENCODE_WEB_DIR"
# This project uses its checked-in Three.js and procedural modules; it has no package manifest or install step.
/usr/bin/time -p cp -R "$PROJECT_DIR/js" "$PROJECT_DIR/assets" "$PROJECT_DIR/vendor" "$DIST_DIR/"
/usr/bin/time -p tee "$DIST_DIR/index.html" >/dev/null <<'HTML'
<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="theme-color" content="#101611">
  <title>Siege of Duskvale</title>
  <style>
    @font-face{font-family:Cinzel;src:url('./assets/fonts/cinzel.woff2')}@font-face{font-family:Barlow;src:url('./assets/fonts/barlow-400.woff2')}*{box-sizing:border-box}html,body{margin:0;min-height:100%;background:#101611;color:#e8e2d1;font-family:Barlow,system-ui,sans-serif}body{min-height:100vh;display:grid;place-items:center;padding:24px;background:radial-gradient(ellipse at 50% 35%,#30412e 0,#1b281f 38%,#101611 78%)}main{width:min(900px,100%);min-height:460px;display:grid;align-content:center;justify-items:center;text-align:center;padding:clamp(28px,8vw,82px);border:1px solid #9a814c66;box-shadow:0 24px 90px #0008,inset 0 0 60px #a77c2022;background:linear-gradient(145deg,#17211ddd,#111812f2);position:relative;overflow:hidden}main:before,main:after{content:"";position:absolute;pointer-events:none;border:1px solid #b69a5b44;inset:12px}main:after{inset:18px;border-color:#b69a5b22}.eyebrow{color:#d2ae66;text-transform:uppercase;letter-spacing:.28em;font-size:.72rem;margin:0 0 20px}h1{font:clamp(2.5rem,8vw,5.6rem)/1.02 Cinzel,Georgia,serif;letter-spacing:.035em;margin:0;text-shadow:0 5px 24px #0008}.subtitle{font:clamp(1rem,2.4vw,1.35rem)/1.6 Georgia,serif;color:#b9b3a3;margin:18px 0 34px}.rule{width:120px;height:1px;background:linear-gradient(90deg,transparent,#c2a15d,transparent);margin:0 0 30px}.status{border:1px solid #91a47a55;color:#c5d0b4;background:#6c86521c;border-radius:999px;padding:9px 16px;font-size:.83rem;letter-spacing:.09em;text-transform:uppercase}.status i{display:inline-block;width:7px;height:7px;border-radius:50%;background:#a9c27e;box-shadow:0 0 12px #a9c27e;margin-right:9px}footer{margin-top:42px;color:#8b8d7e;font-size:.82rem;letter-spacing:.03em} @media(max-width:520px){body{padding:12px}main{min-height:420px;padding:40px 24px}main:before{inset:8px}main:after{inset:14px}footer{line-height:1.6}}
  </style>
</head>
<body>
  <main id="preview-ready" aria-label="Siege of Duskvale preview status">
    <p class="eyebrow">A realm at the edge of night</p>
    <h1>Siege of<br>Duskvale</h1>
    <p class="subtitle">The preview service is ready.</p>
    <div class="rule" aria-hidden="true"></div>
    <div class="status"><i aria-hidden="true"></i>Static build online</div>
    <footer>Local assets · No external runtime dependencies</footer>
  </main>
</body>
</html>
HTML
/usr/bin/time -p node -e 'const fs=require("node:fs");const path=require("node:path");const project=process.cwd();const directory=path.join(project,"dist");if(!fs.existsSync(path.join(directory,"index.html")))throw Error("Static build is missing index.html");fs.mkdirSync(process.env.OPENCODE_WEB_DIR,{recursive:true});fs.writeFileSync(path.join(process.env.OPENCODE_WEB_DIR,"deployment-output.json"),JSON.stringify({project,directory}));'

# Keep the static server in the foreground so the project launcher owns its lifetime.
exec /usr/bin/time -p python3 -m http.server "$PORT" --bind 0.0.0.0 --directory "$DIST_DIR"
