#!/bin/bash
# Chạy bộ test hồi quy, nhiều bài cùng lúc. Mỗi bài in "<tên> <số lỗi>"; tất cả phải là 0.
# Dùng: bash tools/ci/suite.sh            chạy cả bộ
#       J=3 bash tools/ci/suite.sh        số bài chạy cùng lúc (mặc định: 1/3 số luồng máy, từ 2 đến 8; mỗi bài mở một trình duyệt ~300–500 MB RAM)
#       bash tools/ci/suite.sh t84 t85    chỉ chạy các bài này
# Bài lỗi được chạy lại một mình 1 lần: qua thì ghi là "chập chờn" (nên tìm nguyên nhân), vẫn lỗi thì cả bộ hỏng.
# Ảnh chụp và nhật ký từng bài (tNN.log) nằm trong thư mục OUT, không rơi vào gốc repo.
# Bài test mới: thêm tên vào cuối danh sách T.
cd "$(dirname "$0")/../.."
source tools/ci/env.sh
export ROOT="$PWD" OUT=${OUT:-/tmp/tts-up}; mkdir -p "$OUT"
T="t21 t12 t16 t18 t22 t24 t26 t28 t29 t30 t32 t34 t35 t36 t38 t40 t41 t42 t44 t46 t47 t48 t50 t51 t52 t53 t54 t55 t56 t57 t58 t59 t60 t61 t62 t63 t64 t65 t66 t67 t68 t69 t70 t71 t72 t73 t74 t75 t76 t77 t78 t79 t80 t81 t82 t83 t84 t85 t86 t87 t88 t89 t90 t91 t92 t93 t94 t95 t96 t97 t98 t99 t100 t101 t102 t103 t104 t105 t106 t107 t108 t109 t110 t111 t112 t113 t114 t115 t116 t117 t118 t119 t120 t121 t122 t123 t124 t125"
[ $# -gt 0 ] && T="$*"
n=$(( $(nproc 2>/dev/null || echo 4) / 3 )); [ $n -lt 2 ] && n=2; [ $n -gt 8 ] && n=8; J=${J:-$n}
one() { # $1 = tên bài; ghi nhật ký, in "<tên> <số lỗi>"
  local f=$(ls "$ROOT"/tools/test/$1.js "$ROOT"/tools/test/$1[!0-9]*.js 2>/dev/null | head -1) rc=0
  [ -z "$f" ] && { echo "$1 1 (không thấy file)"; return; }
  (cd "$OUT" && timeout 400 node "$f") >"$OUT/$1.log" 2>&1 || rc=$?
  local n=$(grep -c 'Error\|ERR \[.\+\]\|Timeout\|same false' "$OUT/$1.log")
  [ $rc != 0 ] && [ "$n" = 0 ] && n=1
  echo "$1 $n"
}
export -f one
t0=$SECONDS
R=$(echo $T | tr ' ' '\n' | xargs -P "$J" -I{} bash -c 'one {}' | tee /dev/stderr)
bad=$(echo "$R" | awk '$2!=0{print $1}'); fl=""; die=""
for t in $bad; do
  cp "$OUT/$t.log" "$OUT/$t.lan1.log" 2>/dev/null
  r=$(one $t); echo "chạy lại $r"
  case "$r" in "$t 0") fl="$fl $t";; *) die="$die $t";; esac
done
echo "$(echo "$R" | wc -l) bài, $((SECONDS-t0)) giây, $J bài cùng lúc"
[ -n "$fl" ] && echo "Chập chờn (lần đầu lỗi, chạy lại qua):$fl, xem $OUT/<tên>.lan1.log"
[ -z "$die" ] && echo "TẤT CẢ 0" || { echo "CÓ LỖI:$die"; exit 1; }
