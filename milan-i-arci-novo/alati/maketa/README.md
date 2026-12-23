# Maketa kafića Hlad
1. `pip install bpy opencv-python-headless` (Blender kao Python modul), pa `python3 kafic.py` pravi model, `python3 bake.py` peče svetlo (nebo i lampe) i izvozi `hlad_raw.glb`.
2. `pakuj.sh` (putanje u njemu prilagodite) pravi `hlad.glb`, `svetlo-*.webp` i `tacke.json` u `radovi/hlad/zajedno/3d`.
3. `npm i && npm run build` pakuje `maketa.js` u `radovi/hlad/zajedno/maketa.js`.

Krošnja u `tacke.json` je ručno smanjena da ne pokriva natpis: `kafic.py` je ponovo upiše u starom obliku, pa posle njega treba vratiti `tacke.json` iz ovog foldera.
Putanja sunca je u `maketa.js`, funkcija `pravac`. Ako se menja, promenite i sate u `alati/hlad/pro.mjs` (strana O nama) i ponovo snimite `dan.mp4`.
