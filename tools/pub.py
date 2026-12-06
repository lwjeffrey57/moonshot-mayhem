import sys,json
# usage: pub.py spec.json ; spec = {items:[[num,text]], board:{Q:answer}, open:[row], readme:[line]}
sp=json.load(open(sys.argv[1]))
r=open('UNITY_REVIEW.md').read()
for num,text in sp.get('items',[]):
    assert '—' not in text
    prev='\n%d. '%(num-1); assert r.count(prev)==1,prev
    r=r.replace(prev,'\n%d. %s\n'%(num,text)+prev)
open('UNITY_REVIEW.md','w').write(r)
b=open('UNITY_QUESTIONS.md').read().split('\n')
for q,a in sp.get('board',{}).items():
    assert '—' not in a and '|' not in a
    ix=[i for i,l in enumerate(b) if l.startswith('| %s |'%q)]; assert len(ix)==1,q
    assert b[ix[0]].endswith('| OPEN | |'),q
    b[ix[0]]=b[ix[0]][:-len('| OPEN | |')]+'| ANSWERED | %s |'%a
open('UNITY_QUESTIONS.md','w').write('\n'.join(b))
d=open('OWNER_DECISIONS.md').read()
for row in sp.get('open',[]):
    assert '—' not in row and row.count('|')==6,row.count('|')
    assert d.count('\n\n## DECIDED')==1
    d=d.replace('\n\n## DECIDED','\n'+row+'\n\n## DECIDED')
open('OWNER_DECISIONS.md','w').write(d)
m=open('port/README.md').read()
for line in sp.get('readme',[]):
    k='- `BADGES_BUILD_SHEET.md`'; assert m.count(k)==1
    m=m.replace(k,line+'\n'+k)
open('port/README.md','w').write(m)
print('ok')
