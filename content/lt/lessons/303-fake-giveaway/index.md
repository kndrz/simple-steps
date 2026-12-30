---
# Saugumo pamoka: netikras žaidimas su prizais socialiniame tinkle. Ne mokinio tekstas.
# Kodėl ši pamoka: netikri puslapiai nukopijuoja žinomos parduotuvės pavadinimą ir logotipą, žada čekius ar prizus
# už pasidalinimą ir anketą, o anketoje prašo kortelės duomenų ar mažo mokesčio „už pristatymą“. Viena taisyklė:
# už tikrą prizą nemokama, kortelės duomenų niekas neprašo. Sudaryta kaip 195 pamoka (siuntinio mokestis).
# Parduotuvė ir adresas sugalvoti („Šeimos prekės“, seimos-prekes-dovanos.example). Šalia: 30 (netikra reklama),
# 162 (pardavimo apgaulė), 165 (kur veda nuoroda), 148 (užrakinti kortelę).
# Paveikslėliai: piešinys be žodžių (media/shared/giveaway/): paieška, pirmoji eilutė – parduotuvės svetainė;
# paskutiniame žingsnyje – 12 pamokos piešinys (media/shared/safety/call-back.svg).
id: 303-fake-giveaway
status: published
order: 572
group: safe
reviewed: 2026-12-27
title: Laimėjote prizą? Jei prašo kortelės, tai apgaulė
summary: Puslapis su žinomos parduotuvės pavadinimu dovanoja čekius, jei pasidalinsite įrašu ir užpildysite anketą? Tikrame žaidime neprašoma nei kortelės duomenų, nei mokesčio.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [giveaway-scam]
uses: [spot-scam]
skills: {giveaway-scam: Atpažinti netikrą žaidimą su prizais}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žada prizą ar čekį, jei pasidalinsite įrašu ir užpildysite anketą? Pirmiausia patikrinkite.
  - Tikrame žaidime neprašoma kortelės duomenų ar mokesčio „už pristatymą“.
  - Parduotuvės svetainę susiraskite patys ir pažiūrėkite, ar žaidimas tikras.
  - Jau įrašėte kortelės duomenis? Iškart skambinkite savo bankui.
steps:
  - title: Parduotuvė „dovanoja“
    kind: read
    text: |
      Tokius įrašus sukčiai kuria tūkstančiais. Jie nukopijuoja žinomos parduotuvės pavadinimą ir logotipą, o anketoje prašo kortelės duomenų.
    example:
      got:
        from: Šeimos prekės
        text: 'Švenčiame 25-erius metus! **Dovanojame 300 € čekius** pirmiesiems 500 žmonių. Pasidalinkite įrašu ir **užpildykite anketą: seimos-prekes-dovanos.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Parduotuvę pažįstate, puslapyje – jos logotipas. Anketos pabaigoje prašoma kortelės duomenų, nes „pristatymas kainuoja 1 €“.
    compare:
      - text: Įrašyti kortelės duomenis – juk tik vienas euras
        why: Sukčiams reikia ne euro, o jūsų kortelės duomenų.
        good: false
      - text: Nieko nerašyti ir patikrinti parduotuvės svetainėje
        why: Tinka. Tikras žaidimas būtų ir parduotuvės svetainėje.
        good: true
  - title: Patikrinkite patys
    kind: do
    away: true
    text: Paieškoje parašykite parduotuvės pavadinimą ir atidarykite jos svetainę (1). Ten ieškokite žinios apie žaidimą. Nieko neradote? Įrašo nuorodos nespauskite.
    image:
      src: media/shared/giveaway/check.svg
      alt: 'Paieškos puslapis. Viršuje – paieškos laukelis su įrašytu tekstu. 1 – apibrėžtas pirmasis rezultatas su parduotuvės ženklu.'
    tip: Netikras puslapis dažnai sukurtas prieš kelias dienas ir turi vos kelis įrašus.
  - title: Jau įrašėte kortelės duomenis?
    kind: read
    text: |
      Iškart skambinkite savo bankui kortelėje nurodytu numeriu ir paprašykite ją užblokuoti. Paskui praneškite policijai.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    warning: Skambina „bankas“ ir prašo kodo, kad „atšauktų mokėjimą“? Padėkite ragelį – tai tie patys sukčiai.
---
Tikri žaidimai būna, bet už prizą nereikia mokėti, o kortelės duomenų niekas neprašo. Juo labiau niekas neprašo banko prisijungimo duomenų, PIN kodo ar kodo iš žinutės.

Kortelę dažnai galima užrakinti ir patiems banko programėlėje. Kaip tai padaryti, rodo pamoka [„Pametėte kortelę? Užrakinkite ją programėlėje“](lesson:148-lock-card). Kur iš tikrųjų veda nuoroda, rodo pamoka [„Pažiūrėkite, kur veda nuoroda, prieš paspausdami“](lesson:165-check-link).
