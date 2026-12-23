/* Sve o izmišljenom kafiću Hlad na jednom mestu: meni, radno vreme, slike.
   Isti podaci idu u sva tri sajta, zato se vidi razlika samo u paketu. */
export const KAFIC = { ime: 'Hlad', adresa: 'Bođoška 7, Sombor', tel: '060 000 0000', telLink: '+381600000000', mejl: 'hlad@primer.rs' };
export const RADNO = [ // dan 0 = nedelja
  { d: ['Ponedeljak – četvrtak', 'Monday – Thursday'], dani: [1, 2, 3, 4], od: 7, do: 23 },
  { d: ['Petak i subota', 'Friday and Saturday'], dani: [5, 6], od: 7, do: 24 },
  { d: ['Nedelja', 'Sunday'], dani: [0], od: 8, do: 22 },
];
/* s: ključ slike iz SLIKE */
export const MENI = [
  { id: 'jutro', ime: ['Jutro', 'Morning'], sati: ['od 7 do 12', '7 to 12'], od: 7, do: 12, opis: ['Sunce tek stiže do stolova, kafa je već gotova.', 'The sun is just reaching the tables and the coffee is ready.'], st: [
    ['domaca', ['Domaća kafa', 'Serbian coffee'], ['u džezvi, sa ratlukom', 'in a džezva, with Turkish delight'], 140],
    ['espreso', ['Espreso', 'Espresso'], ['', ''], 160, 'zuta'],
    ['kapucino', ['Kapućino', 'Cappuccino'], ['', ''], 220, 'prozor'],
    ['jaja', ['Jaja na tostu', 'Eggs on toast'], ['dva jaja, avokado, ljuta paprika', 'two eggs, avocado, chilli'], 390, 'jaja'],
    ['kroasan', ['Kroasan sa puterom', 'Butter croissant'], ['peče se u šest, nestane do devet', 'baked at six, gone by nine'], 240, 'kroasan'],
    ['pomorandza', ['Ceđena pomorandža', 'Fresh orange juice'], ['0,3 l', '0.3 l'], 320],
  ] },
  { id: 'podne', ime: ['Podne', 'Midday'], sati: ['od 12 do 18', '12 to 18'], od: 12, do: 18, opis: ['Sunce je gore, a bođoš radi svoj posao.', 'The sun is high and the old hackberry does its job.'], st: [
    ['limunada', ['Domaća limunada', 'House lemonade'], ['sa mentom i medom, 0,4 l', 'mint and honey, 0.4 l'], 260, 'limun'],
    ['ledena', ['Ledena kafa', 'Iced coffee'], ['dupli espreso, led, mleko', 'double espresso, ice, milk'], 290, 'ledena'],
    ['tost', ['Tost sa šunkom i sirom', 'Ham and cheese toast'], ['hleb iz pekare preko puta', 'bread from the bakery across the street'], 380],
    ['palacinke', ['Palačinke sa kajsijom', 'Apricot pancakes'], ['dve komada, domaći džem', 'two pieces, homemade jam'], 340],
    ['pita', ['Pita sa višnjama', 'Sour cherry pie'], ['parče', 'slice'], 280],
  ] },
  { id: 'vece', ime: ['Veče', 'Evening'], sati: ['od 18 do zatvaranja', '18 to closing'], od: 18, do: 24, opis: ['Hlad pređe celu baštu, pa se upale lampice.', 'Shade crosses the whole terrace, then the lights come on.'], st: [
    ['spric', ['Špric od pomorandže', 'Orange spritz'], ['gorki liker, penušavo vino, soda', 'bitter liqueur, sparkling wine, soda'], 560, 'spric'],
    ['spricer', ['Špricer', 'White wine spritzer'], ['belo vino i soda, 0,3 l', 'white wine and soda, 0.3 l'], 220],
    ['pivo', ['Točeno pivo', 'Draught beer'], ['0,5 l', '0.5 l'], 280],
    ['negroni', ['Crveni koktel kuće', 'House red cocktail'], ['džin, vermut, gorki liker', 'gin, vermouth, bitters'], 620, 'crveni'],
    ['dunja', ['Dunjevača', 'Quince brandy'], ['0,03 l', '0.03 l'], 260],
    ['daska', ['Daska sira i kulena', 'Cheese and kulen board'], ['za dvoje, sa turšijom', 'for two, with pickles'], 980],
  ] },
];
/* Unsplash: id fotografije, deo adrese, autor se navodi u podnožju */
export const SLIKE = {
  zuta:   { id: 'HOYuT3zFXfA', u: '1600447196220-eaca91b66c5f', p: 'hue=350&sat=-8', alt: ['Šoljica kafe na suncu', 'Coffee cup in hard sunlight'] },
  casa:   { id: 'IhqDpFz7I8Q', u: '1559496417-e7f25cb247f3', alt: ['Kafa u čaši i senka lišća', 'Coffee in a glass and leaf shadows'] },
  prozor: { id: '1AMsQMsERy4', u: '1575430232936-f06cb6c9f4f4', alt: ['Kapućino i senka prozora na stolu', 'Cappuccino and a window shadow on the table'] },
  ruka:   { id: 'OUhxVl4nT3c', u: '1649357527160-82d95ca33b48', alt: ['Senka ruke sa šoljicom na zidu', 'Shadow of a hand holding a cup'] },
  kroasan:{ id: 'qqIj5pV48-s', u: '1599940778173-e276d4acb2bb', alt: ['Kroasan na tanjiru', 'Croissant on a plate'] },
  spric:  { id: 'iorJHuL9KMs', u: '1593433855865-6046a14605b9', alt: ['Koktel sa kriškom pomorandže', 'Cocktail with an orange slice'] },
  crveni: { id: 'py2fvXhnAnQ', u: '1618924385085-aa725b876250', alt: ['Crveni koktel u senci palminog lista', 'Red cocktail in leaf shade'] },
  ledena: { id: 'xCGqw7ErsFQ', u: '1630184799086-5284df54bd55', alt: ['Ledena kafa na letvicama', 'Iced coffee on wooden slats'] },
  limun:  { id: 'oUJW1GIG2o0', u: '1651352882217-8f376a116a02', alt: ['Žuto piće u hladu, odozgo', 'Yellow drink in the shade from above'] },
  basta:  { id: 'FDT9N240DQw', u: '1778233156690-502b488e2fc6', alt: ['Mermerni sto i stolice, pola u hladu', 'Marble table and chairs, half in the shade'] },
  jaja:   { id: 'rQsYZnCRU00', u: '1525351326368-efbb5cb6814d', alt: ['Jaje na tostu', 'Egg on toast'] },
  stolice:{ id: 'lfJUECoO8_E', u: '1770886814452-7a21d3e66366', alt: ['Bele stolice uz okrečen zid', 'White chairs by a painted wall'] },
  drvo:   { id: 'v5A2GY1Zd4c', u: '1772521341006-d1357b0ffc81', alt: ['Sto u bašti pod krošnjom', 'Garden table under the trees'] },
  case:   { id: 'o09l6wRwIX8', u: '1691403970049-d9ec6b27117f', alt: ['Čaše i duge senke na stolu', 'Glasses with long shadows'] },
};
