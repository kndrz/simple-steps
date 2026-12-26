---
# Saugumo pamoka: skambinantysis liepia įsidiegti programą, kad „padėtų“ (nuotolinė prieiga). Ne mokinio tekstas.
# Kodėl ši pamoka: netikri banko, „Microsoft“ ar „investicijų vadybininkai“ liepia įsidiegti „AnyDesk“ ar panašią
# programą, mato ekraną ir patys perveda pinigus. 4 (sukčiai), 141 (netikras viruso puslapis) ir 167 (netikras
# „nesu robotas“) pamokos – greta.
# Faktai (skaityta 2026-12-26), „AnyDesk“ „How to Avoid Remote Access Scams“ (https://anydesk.com/avoiding-scams):
# - skambina nepažįstamasis, sako esąs iš žinomos įmonės ar banko; prašo įsidiegti programą, prisijungti prie banko;
# - „No bank or company will ask you over the phone to download software!“;
# - ką daryti: padėti ragelį arba nutraukti seansą išjungus įrenginį; bankas, slaptažodžiai, įrenginio patikra, policija.
# Skambučio žodžiai sugalvoti. Paveikslėlis – 12 pamokos piešinys (media/shared/safety/call-back.svg).
id: 197-remote-access-scam
status: published
order: 433
group: safe
reviewed: 2026-12-26
title: Skambina ir liepia įsidiegti programą? Padėkite ragelį
summary: „Bankas“ ar „technikas“ prašo įsidiegti programą, kad padėtų. Tada jis mato jūsų ekraną ir gali išvilioti pinigus.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [remote-access-scam]
skills: {remote-access-scam: Neįsidiegti programos skambinančiojo prašymu}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Skambinantysis liepia įsidiegti programą? Padėkite ragelį.
  - Nė vienas bankas ar įmonė telefonu neprašo nieko diegti.
  - Su tokia programa svetimas mato jūsų ekraną ir gali valdyti banką.
  - Jau įsidiegėte? Išjunkite įrenginį ir skambinkite bankui numeriu nuo kortelės.
steps:
  - title: Skambina „bankas“
    kind: read
    text: |
      Balsas mandagus ir skubus. Programos pavadinimas skamba nekaltai, bet ji atiduoda jūsų ekraną svetimam.
    example:
      call:
        - them: Laba diena, banko saugumo skyrius. Jūsų sąskaitą bando apiplėšti. Įsidiekite „AnyDesk“, ir mes viską sutvarkysime.
        - me: Ačiū. Bankui paskambinsiu numeriu nuo kortelės.
  - title: Ką darote?
    kind: read
    text: |
      Jis sako, kad laiko nėra ir pinigai tuoj dings.
    compare:
      - text: Įsidiegti programą ir pasakyti jos kodą
        why: Tada jis matys ekraną ir pats pervės pinigus.
        good: false
      - text: Padėti ragelį ir paskambinti bankui patiems
        why: Tinka. Tikras bankas jūsų sąskaitą sutvarkys ir be programų.
        good: true
  - title: Paskambinkite bankui patys
    kind: do
    away: true
    text: Paskambinkite bankui numeriu, kuris parašytas kortelės kitoje pusėje. Papasakokite, kas skambino.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    warning: Jau įsidiegėte ir leidote prisijungti? Išjunkite įrenginį, tada iš kito telefono skambinkite bankui. Paskui – policijai 112.
    tip: Prieš vėl naudodami įrenginį, ištrinkite tą programą ir duokite jį patikrinti meistrui. Banko ir el. pašto slaptažodžius pakeiskite iš kito įrenginio. Lietuvoje policijai galite pranešti ir svetainėje epolicija.lt.
country:
  step 3 warning: the police number, 112
  step 3 tip: 'where to report a scam in Lithuania: epolicija.lt'
---
Skambinti gali ir „Microsoft“, „interneto tiekėjas“ ar „investicijų vadybininkas“ – žodžiai skiriasi, prašymas tas pats. Programą, kurią jums įvardija nepažįstamas skambinantysis, diekite tik tada, kai patys ieškojote pagalbos ir žinote, su kuo kalbate. Daugiau sukčių ženklų – [4 pamokoje](lesson:04-scams).
