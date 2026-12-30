---
# Saugumo pamoka: žinutė ar laiškas, kad mokėjimas už prenumeratą nepavyko ir paslauga bus sustabdyta, su nuoroda
#   „atnaujinti kortelę“ – dažniausiai sukčių. Tikrinti reikia pačioje programėlėje ar svetainėje. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės tikrai moka už filmus, muziką, ryšį ar saugyklą, todėl žinutė atrodo tikra, o grasinimas
#   sustabdyti paslaugą skubina. Netikras puslapis prašo kortelės duomenų, paskui – banko patvirtinimo kodo.
# Faktai (skaityta 2026-12-28):
# - „Netflix“ pagalba „Phishing or suspicious emails or texts claiming to be from Netflix“
#   (https://help.netflix.com/node/65674): bendrovė niekada neprašo žinute ar el. laišku kortelės numerio, banko
#   sąskaitos duomenų ar slaptažodžio; abejotinų nuorodų nespausti, eiti tiesiai į bendrovės svetainę.
# - JAV FTC, 2024-09-04, „Don't take the bait on phishing scams“ (https://consumer.ftc.gov/node/86214): pavyzdys –
#   žinutė apie problemą su filmų paslaugos paskyra; „Don't click. There's likely nothing wrong.“; susisiekti su
#   bendrove per jau naudojamą nuorodą ar žinomą numerį. Patarimas tinka bet kuriai šaliai.
# - Ką daryti įrašius kortelės duomenis – kaip 195 pamokoje (bankas, policija).
# Žinutės siuntėjas ir adresas sugalvoti (….example). Paveikslėliai: naujas piešinys be žodžių media/shared/payscam/; paskutiniame žingsnyje – 12 pamokos piešinys (media/shared/safety/call-back.svg).
# Šalia: 90 (prenumeratos), 376 (siuntėjo adresas), 195 (SMS apie siuntinį), 12 (ar tai apgaulė).
id: 497-payment-failed-scam
status: published
order: 766
group: safe
reviewed: 2026-12-28
title: Gavote žinutę, kad mokėjimas nepavyko? Tikrinkite pačioje programėlėje
summary: Sukčiai rašo filmų, muzikos ar ryšio bendrovių vardu, kad mokėjimas nepavyko ir reikia atnaujinti kortelę, kitaip paslauga bus sustabdyta. Nuoroda veda į netikrą puslapį.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [payment-failed-scam]
skills: {payment-failed-scam: Atpažinti netikrą žinutę apie nepavykusį mokėjimą}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Gavote žinutę ar laišką, kad mokėjimas už prenumeratą nepavyko ir paslauga bus sustabdyta? Nuorodos nespauskite.
  - Atidarykite tos paslaugos programėlę ar svetainę patys ir patikrinkite savo paskyrą.
  - Ten viskas gerai? Žinutę ištrinkite.
  - Jau įrašėte kortelės duomenis? Iškart skambinkite savo bankui.
steps:
  - title: „Atnaujinkite kortelę“
    kind: read
    text: |
      Tokias žinutes sukčiai siunčia žinomų paslaugų vardu: filmų, muzikos, ryšio, nuotraukų saugyklų. Grasinimas, kad paslauga bus sustabdyta, turi jus paskubinti. Nuoroda veda į netikrą puslapį, kuriame prašoma kortelės duomenų.
    example:
      got:
        from: Filmai
        text: 'Jūsų mokėjimas nepavyko. Per 24 valandas atnaujinkite kortelės duomenis, kitaip paskyra bus sustabdyta: **filmai-paskyra.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Filmus per šią paslaugą žiūrite kiekvieną vakarą. Spausti nuorodą ar ne?
    compare:
      - text: Paspausti nuorodą ir įrašyti kortelės duomenis, kad filmai nedingtų
        why: Puslapis netikras – kortelės duomenys atitektų sukčiams.
        good: false
      - text: Nespausti ir patikrinti paskyrą programėlėje
        why: Tinka. Jei mokėjimas tikrai nepavyko, programėlė tai parodys.
        good: true
  - title: Patikrinkite programėlėje
    kind: do
    away: true
    text: Atidarykite tos paslaugos programėlę patys (1). Paskyros skiltyje pažiūrėkite, ar prenumerata galioja (2). Viskas gerai? Žinutę ištrinkite.
    image:
      src: media/shared/payscam/check.svg
      alt: 'Du telefonai. 1 – kairėje, pradžios ekrane, apibrėžta programėlės piktograma. 2 – dešinėje, paskyros puslapyje, apibrėžta eilutė su žalia varnele.'
    tip: Programėlės neturite? Paslaugos adresą naršyklėje įrašykite patys ir prisijunkite.
  - title: Jau įrašėte kortelės duomenis?
    kind: read
    text: |
      Iškart skambinkite savo bankui kortelėje nurodytu numeriu ir paprašykite užblokuoti kortelę. Paskui praneškite policijai. Žinutę pasilikite – ji bus įrodymas.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    warning: Bankas atsiuntė patvirtinimo kodą, nors nieko neperkate? Niekur jo neįrašykite – sukčiai bando mokėti jūsų kortele.
---
Tokių žinučių ateina ir el. paštu: logotipas, spalvos ir parašas atrodo tikri. Kaip patikrinti, kas iš tikrųjų atsiuntė laišką, rodo [siuntėjo adreso pamoka](lesson:376-check-sender).

Mokate už prenumeratą, kurios nebereikia? Kaip ją atšaukti, rodo [prenumeratų pamoka](lesson:90-cancel-subscription).
