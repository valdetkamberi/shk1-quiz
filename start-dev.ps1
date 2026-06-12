$nodeDir = "C:\Users\Valdet\Documents\Codex\2026-05-16\files-mentioned-by-the-user-kompjuteri\node-v22.22.0-win-x64"
$env:PATH = "$nodeDir;$env:PATH"
& "$nodeDir\npm.cmd" run dev
