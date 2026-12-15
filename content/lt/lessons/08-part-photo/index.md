---
id: 08-part-photo
status: published
order: 8
group: work
title: Sugedusios detalės ar klaidos kodo nuotrauka – paklauskite DI, kas tai
summary: Nežinote, kaip vadinasi detalė ar ką reiškia kodas ekranėlyje? Nufotografuokite ir paklauskite.
minutes: 10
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
# Pictures of the AI app (steps 2-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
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
    text: |
      Ant detalės ar prietaiso susiraskite lentelę su užrašais ir numeriais. Ji pasako daugiau nei pati detalė.

      Nuvalykite ją ir pašvieskite. Klaidos kodą fotografuokite tiesiai iš priekio, kad ekranėlis neblizgėtų.
    image:
      src: media/shared/ai/sharp-photo.svg
      alt: Kairėje telefono ekrane – susiliejusi lentelės nuotrauka, taip nedarykite. Dešinėje – ryški nuotrauka, lentelė apšviesta ir visa telpa į kadrą.
  - title: DI programėlėje paspauskite pliusą
    text: |
      Atsidarykite DI programėlę, pavyzdžiui, ChatGPT. Dar jos nenaudojote? Pirmiausia peržiūrėkite [pirmojo klausimo pamoką](lesson:05-first-ai-question).

      Šalia teksto laukelio paspauskite pliuso ženklą **+**.
    image:
      src: media/shared/ai/chat-plus.svg
      alt: DI programėlės teksto laukelis. Jo kairėje apibrėžtas pliuso ženklas.
    tip: Nuotraukoms pridėti dažniausiai reikia nemokamos paskyros. Nemokamai per dieną galima įkelti tik kelias nuotraukas.
  - title: Nufotografuokite
    text: |
      Atsidariusiame meniu pasirinkite fotoaparatą. Telefonas gali paklausti, ar leisti programėlei juo naudotis. Leiskite.

      Nufotografuokite lentelę, detalę arba ekranėlį ir patvirtinkite nuotrauką.

      Nuotrauką jau turite? Tada meniu vietoj fotoaparato pasirinkite nuotraukų galeriją.
    image:
      src: media/shared/ai/chat-camera.svg
      alt: Virš pliuso ženklo atsidaręs meniu. Apibrėžta pirmoji jo eilutė su fotoaparatu. Antroji eilutė su paveikslėliu – nuotraukų galerija.
  - title: Parašykite klausimą
    text: |
      Prie nuotraukos parašykite: **Kas tai? Kas dažniausiai genda ir ką tikrinti pirmiausia?**

      Pridėkite, ką žinote: markę, modelį, pagaminimo metus. Pavyzdžiui: **Skalbyklė, 2018 metų, ekranėlyje rodo E21.**

      Paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/ai/chat-photo-question.svg
      alt: Nuotrauka pridėta teksto laukelyje. Skaičiumi 1 pažymėtas po ja parašytas klausimas, skaičiumi 2 – apvalus siuntimo mygtukas. Mikrofono ženklas – jo kairėje.
    tip: Rašyti nepatogu? Paspauskite mikrofono ženklą ir klausimą pasakykite balsu.
  - title: Klauskite toliau
    text: |
      DI parašys, kas tai per detalė ir ką tikrinti. Klauskite toliau taip, kaip klaustumėte kolegos:

      **Kaip patikrinti, ar ji tikrai sugedusi?**

      **Kokio detalės numerio ieškoti?**

      Atsakymas per sudėtingas? Parašykite: **Paaiškink paprasčiau.**
    image:
      src: media/shared/ai/chat-ask-more.svg
      alt: DI atsakymas ir apačioje – teksto laukelis dar vienam klausimui. Laukelis apibrėžtas.
  - title: Pasitikrinkite prieš užsakydami
    text: |
      DI gali suklysti: supainioti panašias detales arba parašyti numerį, kurio nėra.

      Prieš užsakydami detalę, jos numerį patikrinkite gamintojo kataloge arba paklauskite pardavėjo.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – katalogo puslapis, kuriame ta pati eilutė surasta per didinamąjį stiklą.
    warning: Dirbdami su dujomis, elektra ar stabdžiais vadovaukitės gamintojo instrukcija. DI atsakymas jos neatstoja.
---
Nuotrauka pasako daugiau nei aprašymas. DI ją apžiūri ir atsako paprastais žodžiais.
