"""Menja ime firme svuda: python3 alati/ime.py NovoIme
Ime je u alati/ime.txt. Posle toga skripta pravi strane, ikonicu i sliku za deljenje.
Ne dira adresu sajta (milan-i-arci.github.io), to se menja kad se kupi domen."""
import sys,subprocess,json,os
from fontTools.ttLib import TTFont
from fontTools.pens.svgPathPen import SVGPathPen
staro=open('alati/ime.txt',encoding='utf-8').read().strip(); novo=sys.argv[1] if len(sys.argv)>1 else staro
OBLICI=[staro]+(['Milan and Archie','Milán és Arcsi','Milan und Archie','Милан и Арчи','Milan a Arči','Milan și Arci'] if staro=='Milan i Arči' else [])
fs=[f for f in subprocess.check_output(['git','ls-files','-co','--exclude-standard','-z']).decode().split('\0') if f.endswith(('.html','.js','.mjs','.svg')) and os.path.exists(f)]
n=0
for f in fs:
    s=t=open(f,encoding='utf-8',newline='').read()
    for o in OBLICI: t=t.replace(o,novo)
    if t!=s: open(f,'w',encoding='utf-8',newline='').write(t); n+=1
open('alati/ime.txt','w',encoding='utf-8').write(novo+'\n')
# ikonica: prvo slovo
for ff in('fonts/unbounded-latin-900-normal.woff2','fonts/unbounded-latin-ext-900-normal.woff2'):
    F=TTFont(ff);c=F.getBestCmap()
    if ord(novo[0].upper()) in c:
        G=F.getGlyphSet();g=c[ord(novo[0].upper())];p=SVGPathPen(G);G[g].draw(p);w=G[g].width;H=F['OS/2'].sCapHeight;k=34/H
        open('img/favicon.svg','w').write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#FFD02B"/><path fill="#141414" transform="translate({32-w*k/2:.2f} 49) scale({k:.5f} {-k:.5f})" d="{p.getCommands()}"/></svg>\n');break
subprocess.check_call(['node','alati/strane/gradi.mjs'])
print(staro,'->',novo,'| izmenjeno fajlova:',n)
