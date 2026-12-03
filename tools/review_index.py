#!/usr/bin/env python3
"""Rebuild UNITY_REVIEW_INDEX.md: one line per numbered item in UNITY_REVIEW.md. Run from the repo root after adding an item."""
import re
rows=[]
for n,line in enumerate(open('UNITY_REVIEW.md',encoding='utf-8'),1):
    m=re.match(r'^(\d{1,3})\. \*\*(.+?)\*\*',line)
    if not m: continue
    t=re.sub(r'\s*\((owner|prototype|awareness)[^)]*\)','',m.group(2)).strip().rstrip(':.')
    rows.append((int(m.group(1)),t[:150],n))
rows.sort(reverse=True)
out=['# Unity review index (newest first)','','One line per item in `UNITY_REVIEW.md`. Search this file for a word (STEAL, crowd, lava), then open the item by its number. Rebuilt by `python3 tools/review_index.py`.','','| Item | Topic | Line |','|---|---|---|']
out+=['| %d | %s | %d |'%(a,b.replace('|','/'),c) for a,b,c in rows]
open('UNITY_REVIEW_INDEX.md','w',encoding='utf-8').write('\n'.join(out)+'\n')
print(len(rows),'items')
