---
# Saugumo pamoka: bilietą į koncertą ar rungtynes internete parduoda nepažįstamasis. Ne mokinio tekstas.
# Kodėl ši pamoka: prieš didelius koncertus socialiniuose tinkluose ir skelbimų portaluose daugėja įrašų „negaliu
# nueiti, parduodu bilietus“; sumokėjus pervedimu pardavėjas dingsta arba bilietas būna kopija.
# Faktai (skaityta 2026-12-28): LRT, 2024-07-21, „Daugėja sukčiavimo atvejų: kartais bilietai parduodami ir į
# neegzistuojančius renginius“ (https://www.lrt.lt/naujienos/verslas/4/2323410/): „Sukčių parduodami bilietai
# dažniausia identiški tikriems, dažnai tai tiesiog kopijos“; perparduotą bilietą parduoda kelis kartus, įleidžia
# tik pirmąjį; „Apgavystę dažniausiai išduoda neseniai sukurtas internetinės paskyros ar svetainės adresas“; policija
# apie atvejus sužino, kai „pinigai jau būna perversti, o paskyros – panaikintos“; arenos atstovas „primygtinai
# reikalaujame nepirkti bilietų iš tokių asmenų“, „brūkšninio kodo nepakeis“. Didžiosios Britanijos vyriausybė,
# 2025-06-24 (gov.uk, „£1.6m lost to gig ticket scams“): beveik pusė pranešimų – apie pasiūlymus socialiniuose
# tinkluose; „Only buy tickets from the venue's box office or an official ticketing website“, nemokėti pervedimu.
# Pardavėjo vardas, kaina ir renginys sugalvoti; platintojų pavadinimų mokinio tekste nėra.
# Šalia: 38 (tikra parduotuvė), 162 (pardavimo apgaulė), 283 (paskambinti bankui; jos piešinys).
# Paveikslėliai: renginio puslapis su bilietų mygtuku (media/shared/ticketscam/), kortelė ir skambutis bankui
# (media/shared/safety/call-back.svg, kaip 283 pamokoje).
id: 347-ticket-scam
status: published
order: 616
group: safe
reviewed: 2026-12-28
title: Bilietą į koncertą parduoda nepažįstamasis? Pirkite tik iš oficialaus pardavėjo
summary: Prieš didelius koncertus ir rungtynes internete daugėja skelbimų „negaliu nueiti, parduodu bilietus“. Dažnai už jų slepiasi sukčiai.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [ticket-scam]
skills: {ticket-scam: Atpažinti apgaulę perkant bilietą iš rankų}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Nepažįstamasis socialiniame tinkle ar skelbimų portale parduoda bilietą? Dažnai tai apgaulė.
  - Sumokėjus pardavėjas dingsta, arba bilietas būna kopija, parduota daug kartų. Įleidžia tik pirmą atėjusį.
  - Bilietus pirkite renginio, arenos ar oficialaus platintojo svetainėje.
  - Jau sumokėjote? Iškart skambinkite į banką ir praneškite policijai.
steps:
  - title: Įrašas grupėje
    kind: read
    text: |
      Prieš didelį koncertą grupėje pasirodo toks įrašas. Pardavėjo paskyra sukurta prieš savaitę.
    example:
      got:
        from: Monika K.
        text: 'Negaliu nueiti į koncertą, parduodu **2 bilietus už savikainą – 90 €**. Rašykite žinute, bilietus atsiųsiu **iškart po pervedimo**.'
  - title: Ką darote?
    kind: read
    text: |
      Pardavėjas atsiunčia bilieto nuotrauką su brūkšniniu kodu ir ragina skubėti.
    compare:
      - text: Pervesti pinigus, kol kas nors kitas nenupirko
        why: Pinigų greičiausiai nebeatgausite. Tokios paskyros dažnai dingsta tą pačią dieną.
        good: false
      - text: Pirkti, nes bilieto nuotrauka atrodo tikra
        why: Nuotrauka nieko neįrodo. Tą patį kodą galima parduoti daug kartų, o įleidžia tik pirmą atėjusį.
        good: false
      - text: Pirkti renginio ar oficialaus platintojo svetainėje
        why: Tinka. Ten bilietas tikras, ir aišku, į ką kreiptis, jei kas nors nutiktų.
        good: true
  - title: Pirkite iš oficialaus pardavėjo
    kind: do
    away: true
    text: Renginio ar arenos svetainę atidarykite patys, ne per nuorodą iš skelbimo. Paieškoje praleiskite reklamas. Svetainėje paspauskite bilietų mygtuką (1).
    image:
      src: media/shared/ticketscam/official.svg
      alt: 'Renginio puslapis: viršuje – plakatas su scena, po juo – data ir vieta. 1 – apibrėžtas didelis mygtukas po jais.'
    tip: Bilietų neliko? Kartais renginio svetainėje parašyta, kur juos galima saugiai perparduoti ar nusipirkti iš kitų.
  - title: Jau sumokėjote?
    kind: do
    sensitive: true
    away: true
    text: Iškart paskambinkite bankui numeriu, kuris parašytas kortelės kitoje pusėje arba banko programėlėje. Pasakykite, kam ir kada pervedėte pinigus.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    tip: Paskui praneškite policijai, o apie skelbimą – svetainei, kurioje jį radote.
---
Brūkšninio kodo pakeisti neįmanoma, todėl tą patį bilietą sukčius gali parduoti daug kartų. Prie įėjimo kodą nuskaito ir įleidžia tik tą, kuris atėjo pirmas.

Kaip patikrinti, ar internetinė parduotuvė tikra, rodo pamoka [Ar ši internetinė parduotuvė tikra?](lesson:38-check-shop). Patys ką nors parduodate? Pažiūrėkite pamoką [Parduodate internetu? „Nuoroda pinigams gauti“ – apgaulė](lesson:162-selling-scam).
