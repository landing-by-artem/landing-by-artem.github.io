# Napredak: novi portfolio Milan i Arči

> Ova kopija je samo za pregled: nema strana za advokate, starih demoa stvarnih lokala ni `hlad.blend`. Glavna verzija je grana `novi-sajt`.

Dnevnik rada za Klod kod Artjoma i kod Milana. Pročitaj ceo fajl, nađi prvu stavku bez kvačice i radi dalje. Kad nešto završiš: `[x]`, jedna rečenica šta je urađeno, pa commit.

## Pravila
- Grana je `novi-sajt`. **Na `main` ništa ne ide dok Artjom ili Milan ne kažu „objavi“**: `main` je živi sajt.
- Tekst na sajtu je srpski, latinica. Sa Artjomom se razgovara na ruskom.
- **Cene uvek idu na kraj**, posle primera (Artjom).
- Cene: Osnovni 20.000, Pro 30.000, Maks 45.000 din. Kartica na mapama 6.000 i 10.000. Stalak L 2.500, T 3.000.
- U portfoliju su samo izmišljene firme. Bez izmišljenih ocena, recenzija i broja pratilaca.
- Protiv „nejroslopa“: bez jedne obojene ili kurzivne reči u naslovu, bez etiketa velikim slovima iznad naslova, bez kartica svuda, bez tamne teme sa jednom neonskom bojom ako za to nema razloga. Svaki sajt mora da ima svoju ideju, a ne samo svoju boju.
- Stare strane se ne brišu: veze su već poslate ljudima. Stranu `/advokati/` i sajtove advokata ne diraj bez pitanja.

## Gde je šta
- `index.html`, `js/pocetna.css`, `js/pocetna.js`: početna. `js/prelaz.js`: prelaz slike rada u sajt i nazad. `js/prevodi.js`: prevodi (srpski tekst je ključ; promeniš tekst, promeni i ključ).
- `radovi/hlad/`: kafić Hlad u tri paketa. **HTML se ne menja ručno**, pravi ga `node alati/hlad/gradi.mjs` iz `alati/hlad/*.mjs` (`podaci.mjs` meni i slike, `pro.mjs` i `maks.mjs` strane). Zajednički izgled: `radovi/hlad/zajedno/hlad.css`.
- `alati/maketa/`: Blender model i three.js prikaz (vidi README tamo). `alati/kvadrat/`: 3D kuća.
- `fonts/s/`: svi fontovi demo sajtova, lokalno.
- Pregled: `python3 -m http.server` u korenu, pa `http://localhost:8000`. Dupli klik na `index.html` nije dovoljan, 3D se tada ne učita.

## Urađeno
- [x] Ideja za kafić: Hlad, ime po senci bođoša. Senka pokazuje doba dana, na svim nivoima.
- [x] 3D maketa u Blenderu, pečeno svetlo za dan i za lampice, prikaz u three.js.
- [x] Paket Osnovni: jedna strana. Paket Pro: 5 strana, srpski i engleski, rezervacija sa porukom za Viber. Paket Maks: video, dan u 3D, izbor stola na maketi sa pravim računanjem hlada, korpa.
- [x] Nova početna: maketa se podiže iz plana kako se bira cena, telefon sa živim sajtovima i tabelom, 5 velikih radova umesto 17 malih, prevodi na 6 jezika.
- [x] Kvadrat: 3D kuća koja se zida blok po blok i menja mere sa kalkulatorom.
- [x] Naboj: naslovi u jednoj boji, bez etiketa. Svih 5 radova: lokalni fontovi, prelaz sa početne.
- [x] Svi demoi: dugme „Svi radovi“ više ne pokriva dugmad sajta, sada je u traci na vrhu. Fontovi više ne idu sa Google-a.
- [x] Bršljan, Kutijica, Zrno: izbačene izmišljene ocene i utisci.

- [x] Pregledači bez WebGL-a dobijaju slike iz iste 3D scene (Kvadrat, Hlad Maks). Snima ih `alati/rezervne-slike.py`; pokreni ponovo ako se menja model.
- [x] Kopija za pregled: https://landing-by-artem.github.io/milan-i-arci-novo/ (folder `milan-i-arci-novo` u nalogu landing-by-artem).
- [x] Brica od nule: ime od kose koju posetilac šiša (`radovi/brica/kosa.js`), lista šišanja = cenovnik, tabla slobodnih mesta za tri berberina, kartica od šest pramenova.
- [x] Glasno od nule: jačina zvuka pojačava slova i boju i naduvava duks (16 kadrova). Svih 8 proizvoda u svim bojama je 3D odeća, pravi je `alati/odeca/sve.py` (Blender tkanina pod pritiskom). Nova boja ili proizvod: dopuni `vrste()` u `odeca.py` i listu `P` u `sve.py`.
- [x] Početna posle tuđeg pregleda: paketi krenu od toga šta gost dobija, tabela ima samo razlike, u Maks paketu piše šta je u ceni a šta posebno košta, dodata pitanja pred odluku. „Otvoreno sada“ i termini rade po beogradskom vremenu.
- [x] 3D na početnoj se na slabom telefonu učitava tek na dodir (do tada slika).

- [x] Cene posle objave (potvrdio Artjom 24. 12.): održavanje 3.000 din mesečno ili 30.000 godišnje, izmena 1.500, samo hosting 5.000 godišnje. Domen, hosting i izmene nisu u ceni paketa.
- [x] Početna po Artjomovoj primedbi (24. 12.): prvo izbor usluge (Sajt, Mape, Stalak), pa samo ta usluga ispod; cene su uvek na kraju, posle primera. Na prvom ekranu i u traci demo sajtova Hlad nema cena. Kafić u 3D pokazuje izabranu uslugu: kuća, plan sa iglom, sto sa stalkom i telefonom (`usluge()` u `alati/maketa/maketa.js`, kadrovi u `js/pocetna.js`, rezervne slike `alati/slike-zaglavlja.py`). Veze `#sajtovi`, `#mape`, `#stalci`, `#paketi`, `#cene-mape`, `#naruci` otvaraju pravu uslugu.
- [x] Više strana (24. 12.): početna, Sajtovi, Radovi, Mape, Stalci, Pišite nam. **Strane se ne menjaju ručno**: sadržaj je u `alati/strane/`, a pravi ih `node alati/strane/gradi.mjs`. Izgled: `js/strane.css`. Stare veze `#mape`, `#stalci`, `#paketi` sa početne vode na prave strane.
- [x] Imena Milan i Arči su sklonjena. Radno ime je **Svrati** (predlog, još nije potvrđen). Novo ime svuda: `python3 alati/ime.py NovoIme`, pa `python3 alati/og.py` (uz server na 8124).
- [x] QR meni (24. 12.): strana `qr-meni.html` (sadržaj `alati/strane/qr.html`, račun i proba `js/qr.js`, kod `js/qrkod.js`) i probni meni u `qr/`. Meni čita tabelu `qr/cenovnik.csv`; za pravi lokal u `<html data-tabela="...">` ide adresa Google tabele objavljene kao CSV. Ista strana se štampa kao A4 cenovnik. **Predlog cena, čeka potvrdu Artjoma i Milana:** stalak 1.000 / 850 (od 10) / 700 (od 20) / 600 (od 50) din, meni 9.000 jednom, hosting 5.000 godišnje. Cene su na dva mesta: `alati/strane/qr.html` i `CENE`, `MENI` u `js/qr.js`.

## Sledeće
- [ ] **Dve verzije su se razišle.** Milan je 24. 12. na `main` razvijao staru jednostranu verziju (Tri bođoša u tri paketa, Aeroklub, politika privatnosti, radovi po paketima), a ovde je nova na više strana. Dogovoriti koja je osnova, pa u nju preneti ono najbolje iz druge. Ne spajati na slepo.
- [ ] QR meni: pre prve prodaje probati sa pravom Google tabelom i naručiti jedan probni stalak (ponuda štamparije, rok, debljina).
- [ ] **Prvo ovo:** Artjomu se nova verzija sviđa više od stare, ali kaže da ima još mnogo toga što mu se ne sviđa. Nije nabrojao šta. Pokaži stranu Milanu, pitaj ga (i Artjoma preko njega) za konkretne primedbe i tek onda menjaj izgled. Dve stvari koje bi mogle da smetaju, a niko ih još nije potvrdio: kafić na početnoj može da zbuni frizera ili majstora, a metalni natpis se svađa sa ravnim bojama.
- [ ] Milan čita sav srpski tekst na glavnim stranama i ispravlja šta ne zvuči prirodno (tekst je u `alati/strane/`, a prevodi u `js/prevodi.js` imaju srpski tekst kao ključ).
- [ ] Artjom i Milan biraju ime, pa kupovina .rs domena. 24. 12. su bili slobodni: svrati.rs, punlokal.rs, natpis.rs, nauglu.rs, prvisto.rs. Posle kupovine promeniti adresu u `alati/strane/gradi.mjs` (ADR) i dodati fajl `CNAME`.
- [ ] Odluke Artjoma i Milana: „oko 7 dana“ su kalendarski ili radni dani; u Maks ide kartica od 6.000 i L stalak.
- [ ] Na živom sajtu (`main`) i dalje piše „Sve ostalo je u ceni paketa“ ispod cena. Ispraviti odmah, ne čekati objavu.
- [x] Nebo: prvi ekran posvetljen, soba se sada vidi, naslov ostaje čitljiv.
- [ ] Bršljan, Bistrina, Kutijica, Zrno, Etar, Staza, Polok (lista „za svoju struku“): i dalje liče jedan na drugi. Jedan po jedan, svaki sa svojom idejom i rasporedom.
- [ ] Skinuti slike za Hlad lokalno: `FOTO=1 node alati/hlad/gradi.mjs` (treba mreža do images.unsplash.com).
- [ ] Proveriti na pravom Android telefonu srednje klase i na iPhone-u: početna, Maks, Kvadrat.
- [x] Nova `img/og.jpg` sa maketom kafića.
- [ ] Prelazak sa GitHub Pages na Cloudflare Pages i preusmerenje sa stare adrese, zbog QR koda na vizitkama.
- [ ] Kad se slože: objava, spajanje `novi-sajt` u `main`.
