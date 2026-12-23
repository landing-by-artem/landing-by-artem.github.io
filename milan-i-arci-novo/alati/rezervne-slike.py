"""Rezervne slike za pregledače bez WebGL-a: snima iste 3D scene u webp sa providnom pozadinom.
Pokretanje iz korena sajta: python3 -m http.server 8124 & python3 alati/rezervne-slike.py"""
import base64
from playwright.sync_api import sync_playwright
B = "http://127.0.0.1:8124/"
CUVAJ = "const g=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(t,o){return g.call(this,t,Object.assign({},o,{preserveDrawingBuffer:true}))}"
def snimi(pg, izraz, put):
    d = pg.evaluate(f"({izraz}).toDataURL('image/webp',.86)")
    open(put, "wb").write(base64.b64decode(d.split(",")[1]))
with sync_playwright() as p:
    b = p.chromium.launch(args=["--use-gl=angle", "--use-angle=swiftshader", "--enable-unsafe-swiftshader"])
    pg = b.new_page(viewport={"width": 1000, "height": 800}); pg.add_init_script(CUVAJ)
    posao = [(f"f{i}", dict(p=i, az=-32, okret=0)) for i in range(1, 6)] + [(f"k-{fl}-{m}", dict(area=140, fl=fl, mat=m, p=5, az=-32, okret=0)) for fl in (1, 2) for m in (0, 1, 2)]
    for ime, o in posao:
        pg.set_content("<canvas id=c style='width:1000px;height:800px;display:block'></canvas>"); pg.evaluate("()=>{"+CUVAJ+"}")
        pg.add_script_tag(url=B + "radovi/kvadrat/kuca.js")
        pg.evaluate("o=>{window.K=Kuca.napravi(document.getElementById('c'),o);K.faza(o.p,true)}", o); pg.wait_for_timeout(300)
        snimi(pg, "document.getElementById('c')", f"radovi/kvadrat/slike/{ime}.webp")
    pg.close()
    pg = b.new_page(viewport={"width": 1440, "height": 900}); pg.add_init_script(CUVAJ)
    pg.goto(B + "radovi/hlad/maks/index.html", wait_until="domcontentloaded")
    for i in range(5):
        pg.evaluate("i=>{const s=document.getElementById('d3'),r=s.getBoundingClientRect();scrollTo({top:scrollY+r.top-64+(r.height-innerHeight+64)*i/4,behavior:'instant'})}", i)
        pg.wait_for_selector("#d3.spremno", timeout=90000); pg.wait_for_timeout(9000)
        snimi(pg, "document.getElementById('platno')", f"radovi/hlad/zajedno/dan/{i+1}.webp")
    b.close()
