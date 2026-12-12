import sys
A='/tmp/claude-0/s/919258946543/scratchpad/art/';G='/home/user/thi-tran-tho-san/'
b=open(A+'prev2_body.html').read();s=open(A+'bgscene.js').read()
b=b.replace('/*SCENE*/',s)
spr=open(G+'sprites.js').read();bga=open(G+'bgart.js').read()
b=b.replace('<script>\nconst TW','<script>'+spr+'\n'+bga+'</script>\n<script>\nconst TW',1)
open(G+'xem-truoc-nen.html','w').write(b)
print(len(b))
