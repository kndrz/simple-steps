---
id: 08-part-photo
status: published
order: 8
group: work
title: Sugedusios detalės ar klaidos kodo nuotrauka – paklauskite DI, kas tai
summary: Nežinote, kaip vadinasi detalė ar ką reiškia kodas ekranėlyje? Nufotografuokite ir paklauskite.
minutes: 10
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq and
#   https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - ChatGPT works in Lithuania and has Lithuanian menus: https://help.openai.com/en/articles/8357869-chatgpt-supported-languages
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in (https://help.openai.com/en/articles/8400551, read 2026-12-15).
# Pictures of the AI app (steps 2-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/08-part-photo.md. Write the button names of steps 2-3 in bold once they are seen on a real screen.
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
      Ant detalės ar prietaiso susiraskite lentelę su užrašais ir numeriais. Ji pasako daugiau nei pati detalė.

      Nuvalykite ją ir gerai apšvieskite. Klaidos kodą fotografuokite tiesiai iš priekio, kad ekranėlis neblizgėtų.
    image:
      src: media/shared/ai/sharp-photo.svg
      alt: Kairėje telefono ekrane – susiliejusi lentelės nuotrauka, taip nedarykite. Dešinėje – ryški nuotrauka, lentelė apšviesta ir visa telpa į kadrą.
    tip: Skaitote kompiuteryje? Nufotografuokite telefonu ir šiuos žingsnius darykite telefone.
  - title: DI programėlėje paspauskite pliusą
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com** arba atsidarykite kitą DI programėlę. Dar nenaudojote DI? Pirmiausia peržiūrėkite [pirmojo klausimo pamoką](lesson:05-first-ai-question).

      Šalia teksto laukelio paspauskite pliuso ženklą **+** (1). Virš laukelio atsivers meniu. Paspauskite pirmąją jo eilutę – su sąvaržėle (2).
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Telefonas, jo naršyklėje – „ChatGPT“, viršuje – chatgpt.com. Dešinėje padidinta ekrano apačia: 1 – pliuso ženklas prie teksto laukelio, 2 – atidaryto meniu eilutė su sąvaržėle.'
    tip: Telefono naršyklėje nuotrauką galima pridėti ir be paskyros. Nemokamai per dieną galima įkelti tik kelias nuotraukas.
  - title: Nufotografuokite
    kind: do
    text: |
      Paspaudėte eilutę su sąvaržėle (1). Dabar telefonas klausia, kuo naudotis: pasirinkite fotoaparatą (2). Jis gali dar paklausti, ar leisti naudotis fotoaparatu. Leiskite.

      Nufotografuokite lentelę, detalę arba ekranėlį ir patvirtinkite nuotrauką.

      Nuotrauką jau turite? Tada vietoj fotoaparato pasirinkite nuotraukų galeriją.
    image:
      src: media/shared/chatgpt/phone-camera.svg
      alt: Du telefonai su „ChatGPT“ (chatgpt.com). Kairėje virš pliuso ženklo atsidaręs meniu, 1 žymi pirmąją jo eilutę su sąvaržėle. Dešinėje – paties telefono meniu, 2 žymi eilutę su fotoaparatu.
    tip: Kompiuteryje? Nufotografuokite telefonu ir šiuos žingsnius darykite telefone. Nuotrauka jau kompiuteryje? Atsivers failų langas – pasirinkite ją jame.
  - title: Parašykite klausimą
    kind: do
    text: |
      Po nuotrauka, tame pačiame laukelyje, parašykite klausimą (1): **Kas tai? Kas dažniausiai genda ir ką tikrinti pirmiausia?**

      Pridėkite, ką žinote: markę, modelį, pagaminimo metus. Pavyzdžiui: **Skalbyklė, 2018 metų, ekranėlyje rodo E21.**

      Paspauskite siuntimo mygtuką (2) – rodyklę šalia teksto laukelio.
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
