"""Slika koja se vidi kad se podeli link: python3 alati/og.py (treba server na 8124)"""
from playwright.sync_api import sync_playwright
import os
ime=open('alati/ime.txt',encoding='utf-8').read().strip()
F=''.join("@font-face{font-family:U;font-weight:%d;src:url(/fonts/unbounded-%s-%d-normal.woff2);unicode-range:%s}"%(w,n,w,r) for w in(500,900) for n,r in(('latin','U+0000-00FF'),('latin-ext','U+0100-024F')))
open('_og.html','w',encoding='utf-8').write('<!doctype html><meta charset=utf-8><style>'+F+'body{margin:0;width:1200px;height:630px;background:#B4C4F8;position:relative;overflow:hidden;font-family:U;color:#141414}img{position:absolute;right:-90px;bottom:-60px;width:920px}h1{position:absolute;left:56px;top:46px;margin:0;font-size:92px;letter-spacing:-.04em;line-height:1}p{position:absolute;left:56px;bottom:52px;margin:0;font-weight:500;font-size:38px;line-height:1.2}</style><img src="/img/novo/maketa-sajt.webp"><h1>'+ime+'</h1><p>Sajt,<br>mesto na mapi,<br>stalak za ocene</p>')
with sync_playwright() as p:
    b=p.chromium.launch();g=b.new_page(viewport={"width":1200,"height":630});g.goto("http://127.0.0.1:8124/_og.html");g.wait_for_timeout(800);g.screenshot(path="img/og.jpg",type="jpeg",quality=88);b.close()
os.remove('_og.html')
