#!/bin/bash
# Chạy bộ test hồi quy. Mỗi bài in "<tên> <số lỗi>"; tất cả phải là 0.
# Dùng: bash tools/ci/suite.sh   (chạy từ gốc repo, mất khoảng 20–25 phút)
# Bài test mới: thêm tên vào cuối danh sách T.
cd "$(dirname "$0")/../.."
source tools/ci/env.sh
OUT=${OUT:-/tmp/tts-up}; mkdir -p "$OUT"
T="t21 t12 t16 t18 t22 t24 t26 t28 t29 t30 t32 t34 t35 t36 t38 t40 t41 t42 t44 t46 t47 t48 t50 t51 t52 t53 t54 t55 t56 t57 t58 t59 t60 t61 t62 t63 t64 t65 t66 t67 t68 t69 t70 t71 t72 t73 t74 t75 t76 t77 t78 t79 t80 t81 t82 t83 t84 t85 t86 t87"
bad=0
for t in $T; do
  f=$(ls tools/test/$t*.js | head -1)
  o=$(OUT=$OUT timeout 400 node "$f" 2>&1)
  n=$(echo "$o" | grep -c 'Error\|ERR \[.\+\]\|Timeout\|same false')
  echo -n "$t $n "; [ "$n" != 0 ] && bad=1
done
echo; [ $bad = 0 ] && echo "TẤT CẢ 0" || { echo "CÓ LỖI"; exit 1; }
