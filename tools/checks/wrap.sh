#!/bin/sh
# Rebuilds what the checks need from ../../index.html: the asset version map inside index.html, page.html and chk.js here.
# Run from this folder before `node check.js`.
cd "$(dirname "$0")"
python3 -I -c "
import re,zlib,glob,os
R=os.path.abspath('../..')+'/'
fs=sorted(glob.glob(R+'*.txt'))+sorted(glob.glob(R+'*_[dnsg]*.jpg'))+[R+'clips.json',R+'ely_clips.min.json',R+'park_clips.json',R+'exo_body.jpg',R+'exo_suit.jpg']
m={os.path.basename(f):'%d-%08x'%(os.path.getsize(f),zlib.crc32(open(f,'rb').read())&0xffffffff) for f in fs if os.path.exists(f)}
s=open(R+'index.html').read()
n=re.sub(r'const ASV=\\{[^;]*\\};/\\*ASV\\*/','const ASV={'+','.join(\"'%s':'%s'\"%(k,v) for k,v in m.items())+'};/*ASV*/',s,count=1)
if n!=s: open(R+'index.html','w').write(n)
bl=[x.group(1) for x in re.finditer(r'<script(?![^>]*src=)[^>]*>(.*?)</script>',n,flags=re.S)]
open('chk.js','w').write(max(bl,key=len))
"
(echo '<!doctype html><html><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>body{margin:0}</style></head><body>'; cat ../../index.html; echo '</body></html>') > page.html
