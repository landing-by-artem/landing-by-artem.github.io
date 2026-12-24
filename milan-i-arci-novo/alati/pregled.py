"""Kopija za pregled: python3 alati/pregled.py <folder> <adresa/>  (noindex, bez strana za advokate i stvarnih lokala)."""
import sys,os,re,subprocess,shutil
N,ADR=sys.argv[1],sys.argv[2];ima={os.path.relpath(os.path.join(d,f),N) for d,_,x in os.walk(N) for f in x}
sve=subprocess.check_output(['git','ls-files','-z']).decode().split('\0')[:-1]
OK=('js/','fonts/','img/novo/','alati/','nfc/')+tuple('radovi/%s/'%r for r in 'hlad zaryad kvadrat gromko nebo brica brsljan bistrina kutijica zrno etar tropa polok'.split())
for f in sve:
    if not(f in ima or f.startswith(OK) or f in('sajtovi.html','radovi.html','mape.html','stalci.html','kontakt.html','qr-meni.html') or f.startswith('qr/')) or f.endswith('.blend') : continue
    c=os.path.join(N,f);os.makedirs(os.path.dirname(c) or '.',exist_ok=True)
    if f.endswith('.html'):
        s=open(f,encoding='utf-8').read()
        if 'name="robots"' not in s: s=re.sub(r'(<meta charset="utf-8">\n?)',r'\1<meta name="robots" content="noindex">\n',s,count=1,flags=re.I)
        s=re.sub(r'<link rel="canonical"[^>]*>\n?','',s)
        s=re.sub(r'(<meta property="og:(?:image|url)" content=")https://milan-i-arci\.github\.io/',r'\1'+ADR,s)
        s=s.replace('href="advokati/index.html"','href="https://milan-i-arci.github.io/advokati/"')
        open(c,'w',encoding='utf-8').write(s)
    elif f=='NAPREDAK.md':
        s=open(f,encoding='utf-8').read().split('\n');s.insert(2,'> Ova kopija je samo za pregled: nema strana za advokate, starih demoa stvarnih lokala ni `hlad.blend`. Glavna verzija je grana `novi-sajt`.\n');open(c,'w',encoding='utf-8').write('\n'.join(s))
    else: shutil.copyfile(f,c)
for f in ima-set(sve): print('nema ga više u glavnoj verziji:',f)
