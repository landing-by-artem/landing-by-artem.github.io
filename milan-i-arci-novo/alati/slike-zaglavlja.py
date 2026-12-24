# rezervne slike za zaglavlje: isti kadrovi kao js/pocetna.js
import base64,io
from PIL import Image
from playwright.sync_api import sync_playwright
B="http://127.0.0.1:8124/"
K={"sajt":dict(k=dict(az=28,el=24,d=49,tx=-.2,ty=2.2,tz=-.2,fov=26,fiksno=1),r=1,h=15,u=[0,0,0]),"mape":dict(k=dict(az=28,el=36,d=49,tx=-.2,ty=2.4,tz=-.2,fov=26,fiksno=1),r=0,h=15,u=[1,0,0]),"qr":dict(k=dict(az=24,el=33,d=50,tx=0,ty=1.6,tz=.6,fov=26,fiksno=1),r=1,h=13,u=[0,0,0,0,1]),"stalak":dict(k=dict(az=34,el=13,d=5.6,tx=1.8,ty=1.42,tz=3.55,fov=26,fiksno=1),r=1,h=21,u=[0,1,5])}
with sync_playwright() as p:
    b=p.chromium.launch(args=["--use-gl=angle","--use-angle=swiftshader","--enable-unsafe-swiftshader"])
    pg=b.new_page(viewport={"width":1200,"height":840},device_scale_factor=2);pg.goto(B+"nfc/model.html",wait_until="domcontentloaded")
    pg.evaluate("document.documentElement.innerHTML='<body style=margin:0><canvas id=c style=\"width:1200px;height:840px;display:block\"></canvas>'");pg.add_script_tag(url=B+"radovi/hlad/zajedno/maketa.js")
    pg.evaluate("""async()=>{const f=new FontFace('Unbounded','url(/fonts/unbounded-latin-900-normal.woff2)',{weight:'900'});await f.load();document.fonts.add(f);window.A=await Maketa.napravi(document.getElementById('c'),{baza:'/radovi/hlad/zajedno/3d/',sat:15,rast:1,usluge:1,mali:false,snimanje:1})}""")
    for n,j in K.items():
        d=pg.evaluate("j=>{A.kamera(j.k);A.rast(j.r);A.sat(j.h);A.usluge(...j.u);A.crtaj(0);return document.getElementById('c').toDataURL()}",j)
        im=Image.open(io.BytesIO(base64.b64decode(d.split(",")[1]))).convert("RGBA")
        for suf,w in(("",1200),("-t",760)): im.resize((w,int(w*.7)),Image.LANCZOS).save(f"img/novo/maketa-{n}{suf}.webp",quality=84,method=6)
    b.close()
