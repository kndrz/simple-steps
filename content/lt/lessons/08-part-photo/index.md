---
id: 08-part-photo
status: published
order: 8
group: work
reviewed: 2026-12-19
title: Sugedusios detalės ar klaidos kodo nuotrauka – paklauskite DI, kas tai
summary: Nežinote, kaip vadinasi detalė ar ką reiškia kodas ekranėlyje? Nufotografuokite ir paklauskite.
minutes: 10
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo]
uses: [take-photo, ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq and
#   https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - ChatGPT works in Lithuania and has Lithuanian menus: https://help.openai.com/en/articles/8357869-chatgpt-supported-languages
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in (https://help.openai.com/en/articles/8400551, read 2026-12-15).
# Pictures of the AI app (steps 2-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/08-part-photo.md.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 2, rule first-visit).
#   The + next to the text field opens a menu of three rows: "Kamera", "Nuotraukos", "Failai" (step 2). On a
#   computer the + shows "Pridėti nuotraukų" with a paper clip (step 3 tip). Step 3 is the phone's own camera:
#   its shutter and its confirm key differ per phone, so they are named by their look.
# - The iPhone's confirm key after a website opens its camera: „Naudoti nuotrauką“ (iOS 26.7.1, CameraUI.framework,
#   USE_PHOTO, read 2026-12-20 on applelocalization.com). ChatGPT's own words, page catalog lt.51d5826531.json read
#   2026-12-20: composer.camera „Kamera“, composer.photos „Nuotraukos“, composer.addPhotos „Pridėti nuotraukų“.
short:
  - Telefone atsidarykite DI programėlę, pavyzdžiui, ChatGPT, ir paspauskite fotoaparato arba pliuso ženklą.
  - Ryškiai nufotografuokite detalę, jos etiketę arba klaidos kodą ekranėlyje.
  - 'Paklauskite: „Kas tai? Kas dažniausiai genda ir ką tikrinti pirmiausia?“'
  - 'Parašykite, ką žinote: markę, modelį, metus. Atsakymas bus tikslesnis.'
  - DI gali klysti. Prieš užsakydami detalę, jos numerį pasitikrinkite kataloge, o dirbdami su dujomis ar elektra vadovaukitės gamintojo instrukcija.
explain:
  image: media/shared/explain/parts-counter.svg
  alt: Žmogus padėjo ant prekystalio nudilusį krumpliaratį ir klausia, kas tai. Pagalbininkas prie detalių lentynų rodo dvi panašias detales. Viena pažymėta žalia varnele, kita – raudonu kryžiuku.
  lines:
    - Tai tarsi padėti detalę ant prekystalio detalių parduotuvėje.
    - Pardavėjas matė tūkstančius detalių, todėl dažniausiai iškart pasako, kas tai.
    - Pasakykite markę, modelį ir metus – atsakymas bus tikslesnis.
    - Dvi panašias detales jis vis tiek gali supainioti. Prieš mokėdami palyginkite numerį.
steps:
  - title: Paruoškite detalę nuotraukai
    kind: do
    away: none
    text: |
      Ant detalės ar prietaiso susiraskite lentelę su užrašais ir numeriais.

      Nuvalykite ją ir gerai apšvieskite. Klaidos kodą fotografuokite tiesiai iš priekio, kad ekranėlis neblizgėtų.

      Skaitote kompiuteryje? Šią pamoką atsidarykite telefone ir darykite ten.
    image:
      src: media/shared/ai/sharp-photo.svg
      alt: Kairėje telefono ekrane – susiliejusi lentelės nuotrauka, taip nedarykite. Dešinėje – ryški nuotrauka, lentelė apšviesta ir visa telpa į kadrą.
    tip: Lentelė pasako daugiau nei pati detalė. Šią pamoką telefone rasite taip – atsidarykite šią svetainę taip pat, kaip čia, ir susiraskite ją pamokų sąraše.
  - title: DI programėlėje paspauskite pliusą
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Šalia teksto laukelio paspauskite pliuso ženklą **+** (1), tada **Kamera** (2). Jei telefonas paklaus, ar leisti naudotis kamera, leiskite.

      Kompiuteryje? Šią pamoką tęskite telefone.
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'Telefonas, jo naršyklėje – „ChatGPT“, viršuje – chatgpt.com. Dešinėje padidinta ekrano apačia: 1 – pliuso ženklas prie teksto laukelio, 2 – pirmoji meniu eilutė su fotoaparatu.'
      marked: [+, Kamera]
    tip: |
      Nuotrauką jau turite? Vietoj **Kamera** paspauskite **Nuotraukos**. Telefono naršyklėje nuotrauką galima pridėti ir be paskyros, bet nemokamai – tik kelias per dieną.

      Galite atsidaryti ir kitą DI programėlę. Dar nenaudojote DI? Pirmiausia peržiūrėkite [pirmojo klausimo pamoką](lesson:05-first-ai-question).

      Kompiuteryje? Savo vietą telefone rasite taip: atsidarykite šią svetainę taip pat, kaip čia. Paspauskite **Pamokos**, atverkite šią pamoką ir eikite į 2 žingsnį.
  - title: Nufotografuokite
    kind: do
    shares: nothing-private
    text: |
      Nufotografuokite lentelę, detalę arba ekranėlį: paspauskite didelį apvalų mygtuką (1).

      Tada patvirtinkite nuotrauką: dažniausiai varnele (✓) (2). „iPhone“ telefone paspauskite **Naudoti nuotrauką** (3) apačioje dešinėje.
    image:
      src: media/shared/chatgpt/phone-camera.svg
      alt: Trys telefonai. Kairėje – kamera prieš lentelę, 1 žymi didelį apvalų mygtuką. Viduryje – nuotrauka, 2 žymi varnelę. Dešinėje, atskirtas – „iPhone“, 3 žymi mygtuką apačioje dešinėje.
      marked: [Naudoti nuotrauką]
    tip: |
      Nuotrauka neryški? Nufotografuokite dar kartą, kol raidės bus aiškios.

      Kompiuteryje? Nufotografuokite telefonu ir šiuos žingsnius darykite telefone. Nuotrauka jau kompiuteryje? Paspauskite pliuso ženklą, tada **Pridėti nuotraukų** su sąvaržėle: atsivers failų langas, pasirinkite ją jame.
  - title: Parašykite klausimą
    kind: do
    text: |
      Po nuotrauka, tame pačiame laukelyje, parašykite klausimą (1): **Kas tai? Kas dažniausiai genda ir ką tikrinti pirmiausia?**

      Pridėkite, ką žinote: markę, modelį, pagaminimo metus. Pavyzdžiui: **Skalbyklė, 2018 metų, ekranėlyje rodo E21.**

      Paspauskite siuntimo mygtuką su rodykle (2).
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: nuotrauka teksto laukelyje, po ja klausimas (1) ir apvalus siuntimo mygtukas su rodykle (2). Mikrofono ženklas – jo kairėje.'
    tip: Rašyti nepatogu? Paspauskite mikrofono ženklą ir klausimą pasakykite balsu.
  - title: Klauskite toliau
    kind: do
    text: |
      DI parašys, kas tai per detalė ir ką tikrinti. Klauskite toliau taip, kaip klaustumėte kolegos:

      **Kaip patikrinti, ar ji tikrai sugedusi?**

      **Kokio detalės numerio ieškoti?**

      Atsakymas per sudėtingas? Parašykite: **Paaiškink paprasčiau.**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų nuotrauka ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
  - title: Pasitikrinkite prieš užsakydami
    kind: do
    away: none
    text: |
      DI gali suklysti: supainioti panašias detales arba parašyti numerį, kurio nėra.

      Prieš užsakydami detalę, jos numerį patikrinkite gamintojo kataloge arba paklauskite pardavėjo.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – katalogo puslapis, kuriame ta pati eilutė surasta per didinamąjį stiklą.
    warning: Dirbdami su dujomis, elektra ar stabdžiais vadovaukitės gamintojo instrukcija. DI atsakymas jos neatstoja.
---
Nuotrauka pasako daugiau nei aprašymas. DI ją apžiūri ir atsako paprastais žodžiais.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.
