# Chuẩn bị môi trường chạy test (Windows Git Bash, Linux, macOS). Dùng: source tools/ci/env.sh
command -v node >/dev/null || export PATH="/c/Program Files/nodejs:$PATH"
# python3 trên Windows có thể chỉ là lối tắt mở Microsoft Store, nên phải chạy thử
if python3 -c "" >/dev/null 2>&1; then PY=python3; else PY=python; fi
export PY PYTHONUTF8=1
[ -n "$NODE_PATH" ] || export NODE_PATH="$(npm root -g)"
