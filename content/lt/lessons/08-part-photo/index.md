---
id: 08-part-photo
status: published
order: 8
group: work
reviewed: 2026-12-24
title: Sugedo? Parodykite DI nuotrauką
summary: Klaidos kodas ekranėlyje ar nežinoma detalė? Nufotografuokite ir paklauskite DI, ką tai reiškia ir ką galite patikrinti patys.
minutes: 4
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-photo]
platforms: [android, iphone]
uses: [take-photo, ask-ai]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field; free accounts have a daily limit on uploads:
#   OpenAI Help, https://help.openai.com/en/articles/8555545-file-uploads-faq and
#   https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - In a phone's browser photos can be added before signing in (https://help.openai.com/en/articles/8400551, read 2026-12-15).
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - The iPhone's own chooser: „Nuotraukų biblioteka“, „Fotografuoti“; its confirm key after a website opens its
#   camera: „Naudoti nuotrauką“ (iOS 26.7.1, CameraUI.framework, USE_PHOTO, read 2026-12-20 on applelocalization.com).
# - Read live again 2026-12-24 (Chromium set up as a phone, 360 x 640, not a real phone): the + („Pridėti failus ir
#   dar daugiau“) opens three rows, „Kamera“, „Nuotraukos“, „Failai“; a photo attached without an account.
# - Asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640: a made-up photo of a washer's
#   panel („Electrolux“, the display shows E20) with „Skalbyklė „Electrolux“, rodo E20. Ką tai reiškia ir ką galiu
#   patikrinti pats?“. Step 1 shows the answer, shortened: it went on with the filter's steps in detail, a test
#   run, signs to stop, the likely broken parts and a question about the model; its first line also said "or it
#   takes too long". It answered with „jūs“.
# - E20 on the maker's own page, read 2026-12-24: "unable to drain water within the expected time"; clean the
#   drain filter, check the hose for kinks; still not draining: book a repair
#   (https://support.electrolux.co.uk/support-articles/article/washing-machine-displays-error-code-e20-e21-or-c2-emits-2-beeps-or-2-flashes).
# - 2026-12-24, trimmed (See, Do, Your own, Test): 5 steps → 2. Step 2 is lesson 12's photo Do block (the photo
#   is taken first, lesson 24). "Add the maker" does not fit in there: (140 letters): it is in the text.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
short:
  - Nufotografuokite iš arti klaidos kodą ekranėlyje arba lipduką su modeliu ir numeriais.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Ten paspauskite **+**, **Nuotraukos** ir pasirinkite nuotrauką.
  - 'Paklauskite: „Kas tai ir ką tai reiškia? Ką galiu patikrinti be meistro?“ Prirašykite gamintojo pavadinimą.'
  - Prieš užsakydami detalę, jos numerį palyginkite su numeriu ant senosios.
  - Dujų ir elektros patys netaisykite. Kvieskite meistrą.
open: https://chatgpt.com
explain:
  image: media/shared/explain/parts-counter.svg
  alt: Žmogus padėjo ant prekystalio nudilusį krumpliaratį ir klausia, kas tai. Pagalbininkas prie detalių lentynų rodo dvi panašias detales. Viena pažymėta žalia varnele, kita – raudonu kryžiuku.
  lines:
    - Tai tarsi nunešti detalę į parduotuvę ir padėti ant prekystalio.
    - Pardavėjas matė tūkstančius detalių, todėl dažniausiai iškart pasako, kas tai.
    - Pasakykite markę, modelį ir metus – atsakymas bus tikslesnis.
    - Dvi panašias detales jis vis tiek gali supainioti. Prieš mokėdami palyginkite numerį.
steps:
  - title: 'Pažiūrėkite: skalbyklė rodo E20'
    kind: read
    text: Nuotrauka ir vienas klausimas – ir žinote, ką galite patikrinti patys.
    example:
      app: ChatGPT
      got:
        from: Nuotraukoje
        text: Skalbyklės „Electrolux“ ekranėlis rodo **E20**.
      turns:
        - me: Mano „Electrolux“ skalbyklė rodo E20. Ką tai reiškia ir ką galiu patikrinti be meistro?
        - ai: |
            „Electrolux“ skalbyklės klaida **E20** paprastai reiškia vandens išleidimo sutrikimą – skalbyklė negali tinkamai išpumpuoti vandens iš būgno.

            Ką galite patikrinti patys?

            1. Išjunkite skalbyklę iš elektros lizdo.
            2. Išvalykite siurblio filtrą: dažniausiai jis apačioje, priekyje, po mažu dangteliu.
            3. Patikrinkite, ar neužlenkta išleidimo žarna.

            Jei klaida E20 nedingsta, kvieskite meistrą.
  - title: Paklauskite apie daiktą
    kind: do
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Iš arti nufotografuokite klaidos kodą ar lipduką su numeriais. Prie klausimo prirašykite ir gamintoją. Dujų ir elektros netaisykite patys.
    prompt: Kas tai ir ką tai reiškia? Ką galiu patikrinti be meistro?
    there: Ten paspauskite **+** (1), tada **Nuotraukos** (2), pasirinkite nuotrauką, įklijuokite klausimą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: „ChatGPT“ rašo, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dar nenufotografavote? Vietoj **Nuotraukos** paspauskite **Kamera**.
  - title: Paklauskite apie daiktą
    kind: do
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Iš arti nufotografuokite klaidos kodą ar lipduką su numeriais. Prie klausimo prirašykite ir gamintoją. Dujų ir elektros netaisykite patys.
    prompt: Kas tai ir ką tai reiškia? Ką galiu patikrinti be meistro?
    there: Ten paspauskite **+** (1), tada **Nuotraukų biblioteka** (2), pasirinkite nuotrauką, įklijuokite klausimą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: „ChatGPT“ rašo, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dar nenufotografavote? Vietoj **Nuotraukų biblioteka** paspauskite **Fotografuoti**.
---
Nuotrauka pasako daugiau nei aprašymas. DI ją apžiūri ir atsako paprastais žodžiais.
