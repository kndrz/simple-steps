---
# Saugumo pamoka: pažiūrėti, kur iš tikrųjų veda nuoroda, prieš ją paspaudžiant. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčių žinutės ir laiškai po draugišku žodžiu ar mygtuku slepia netikrą adresą.
# Pamokos 04 (sukčiai) ir 12 (ar tai sukčiai? paklauskite DI) šalia; ši moko vieno veiksmo – perskaityti adresą.
# Šaltiniai (skaityta 2026-12-26): telefone – palaikyti nuorodą, adresas rodomas lango viršuje
# (https://michigan.it.umich.edu/news/2018/11/27/check-links-on-your-smartphone-before-tapping); kompiuteryje – užvesti
# pelę, adresas apačioje kairėje; praleidus „https://“, svarbi vardo pabaiga iki kito „/“
# (https://www.malwarebytes.com/cybersecurity/basics/how-to-check-if-a-link-is-safe).
# „Mac“ meniu angliški: „View“ › „Show Status Bar“ (https://support.apple.com/lt-lt/guide/safari/ibrw1012/mac).
# Adresai pavyzdyje sugalvoti. Paveikslėliai – piešiniai be žodžių (media/shared/safety/link-*.svg).
id: 165-check-link
status: published
order: 405
group: safe
reviewed: 2026-12-26
unverified: "Lango išvaizda priklauso nuo programėlės; eiga paimta iš universitetų ir „Malwarebytes“ patarimų. „Slėpti peržiūrą“ („iPhone“) ir „View“ › „Show Status Bar“ („Mac“) dar nepatikrinti tikrame ekrane"
title: Pažiūrėkite, kur veda nuoroda, prieš paspausdami
summary: Žinutėje parašyta „Jūsų bankas“, o nuoroda veda visai kitur? Adresą galite perskaityti jos nepaspaudę.
minutes: 3
recipe: how-to
level: everyday
teaches: [check-link]
skills: {check-link: Perskaityti nuorodos adresą jos nepaspaudus}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Telefone palaikykite pirštą ant nuorodos – lango viršuje bus adresas.
  - Kompiuteryje užveskite pelės žymeklį ant nuorodos – adresas bus apačioje kairėje.
  - Praleiskite „https://“ ir žiūrėkite vardo pabaigą iki kito „/“ – ten turi būti tikrosios svetainės vardas.
  - Adresas keistas? Nespauskite.
steps:
  - title: Kaip skaityti adresą
    kind: read
    text: |
      Praleiskite „https://“ ir žiūrėkite vardo pabaigą iki kito „/“. Kuri nuoroda veda į „bank.example“?
    compare:
      - text: '`https://bank.example/`'
        why: Tinka.
        good: true
      - text: '`https://bank.example.vartai.example/`'
        why: Ne – baigiasi „vartai.example“.
        good: false
  - title: Telefone – palaikykite pirštą
    kind: do
    away: true
    only: [android]
    text: Palaikykite pirštą ant nuorodos (1), kol atsiras langas. Viršuje perskaitykite adresą (2). Nespauskite jo – paspauskite šalia, ir langas užsidarys.
    image:
      src: media/shared/safety/link-phone.svg
      alt: 'Du telefonai. 1 – žinutėje apibrėžta mėlyna pabraukta nuoroda. 2 – iššokusio lango viršuje apibrėžta eilutė su gaublio ženklu.'
    tip: Žinučių programėlė lango nerodo? Nuorodos nespauskite – jei abejojate, ištrinkite žinutę.
  - title: Telefone – palaikykite pirštą
    kind: do
    away: true
    only: [iphone]
    text: Palaikykite pirštą ant nuorodos (1). Atsirado puslapio vaizdas? Jo nespauskite – viršuje dešinėje paspauskite **Slėpti peržiūrą** (2). Tada virš meniu bus adresas.
    image:
      src: media/shared/safety/link-iphone.svg
      alt: 'Du telefonai. 1 – žinutėje apibrėžta mėlyna pabraukta nuoroda. 2 – iššokusio puslapio vaizdo viršuje dešinėje apibrėžtas mėlynas žodis.'
      marked: [Slėpti peržiūrą]
    tip: Kai atsiranda puslapio vaizdas, svetainė jau kraunama, todėl peržiūrą slėpkite iškart. Paspauskite šalia, ir langas užsidarys.
  - title: Kompiuteryje – užveskite pelės žymeklį
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Užveskite pelės žymeklį ant nuorodos, bet nespauskite (1). Apačioje kairėje perskaitykite adresą (2).
    tip: Pašto programoje adresas gali iššokti šalia pelės žymeklio. „Mac“ kompiuterio naršyklė „Safari“ apačioje nieko nerodo? Meniu „View“ pasirinkite „Show Status Bar“.
    image:
      src: media/shared/safety/link-computer.svg
      alt: 'Kompiuterio ekranas su laišku. 1 – apibrėžta mėlyna nuoroda su pelės žymekliu ant jos. 2 – apačioje kairėje apibrėžta eilutė su adresu.'
---
Adresas keistas ar nepažįstamas? Nespauskite. Banko ar parduotuvės svetainę atidarykite patys – per savo žymę ar paiešką, ne per atsiųstą nuorodą. Abejojate? Ką daryti, rodo pamoka „Ar tai sukčiai? Paklauskite DI“.
