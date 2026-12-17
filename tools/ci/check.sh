#!/bin/bash
# Kiểm tra nhanh sau mỗi lần sửa game/index.html: cú pháp JS và hàm trùng tên.
cd "$(dirname "$0")/../../game"
source ../tools/ci/env.sh
t=$(mktemp --suffix=.js)
$PY -c "import re,sys;h=open('index.html').read();s=re.findall(r'<script>(.*?)</script>',h,re.S);open(sys.argv[1],'w').write(s[-1])" "$t" && node --check "$t" && echo "cú pháp OK"
d=$(grep -o "function [A-Za-z0-9_]*" index.html | sort | uniq -d)
[ -z "$d" ] && echo "không có hàm trùng" || { echo "HÀM TRÙNG: $d"; exit 1; }
