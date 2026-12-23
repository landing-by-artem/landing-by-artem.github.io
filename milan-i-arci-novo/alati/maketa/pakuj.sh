#!/bin/bash
# pokreće se iz alati/maketa, posle bake.py; treba npm i @gltf-transform/cli
set -e; cd "$(dirname "$0")"; OUT=../../radovi/hlad/zajedno/3d
npx gltf-transform weld hlad_raw.glb /tmp/w.glb; npx gltf-transform meshopt /tmp/w.glb $OUT/hlad.glb --level high
python3 spakuj.py $OUT; cp tacke.json $OUT/
