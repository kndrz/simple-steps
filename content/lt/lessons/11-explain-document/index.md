---
id: 11-explain-document
status: published
order: 11
group: work
reviewed: 2026-12-24
title: Prieš pasirašydami sutartį paklauskite DI
summary: DI per minutę parodo, į kuriuos sutarties punktus atkreipti dėmesį. Kiekvieną punktą susiraskite pačioje sutartyje.
minutes: 5
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [copy-paste, ask-ai, ai-photo]
platforms: [android, iphone, windows, mac, chromebook]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# - Lithuania: municipalities give free primary legal aid, a one-hour consultation per question:
#   https://vgtpt.lrv.lt/lt/duk/
# - In a phone's browser photos can be added before signing in:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq (read 2026-12-15).
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Read live again 2026-12-24 (Chromium set up as a phone, 360 x 640, not a real phone): the + („Pridėti failus ir
#   dar daugiau“) opens three rows, „Kamera“, „Nuotraukos“, „Failai“; its photo input takes several pictures at
#   once (multiple), so step 3 says „pasirinkite nuotraukas“. Without an account only a few pictures a day pass
#   (step 3 tip).
# - Asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640: step 2's prompt, word for word.
#   Step 1 shows the answer, shortened to its two points and one example each (it went on with what to ask, what to
#   negotiate, a ready clause to propose and a question about the kind of contract). It answered with „jūs“.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 7 entries (a step per device) → 3 steps for every device.
#   Step 2 is lesson 12's paste Do block, step 3 lesson 12's photo Do block (the photo is taken first, lesson 24).
#   A computer reader with a paper contract does step 3 with a phone; "Stuck?" helps.
# - 2026-12-28, after a walk as a newcomer: line 3 of step 3 left out choosing the photos; it is now lesson 40's line
#   (paste the question, **+**, **Nuotraukos**, the photos, the arrow). Step 2's tip is the learner's own device's
#   (it explained both devices on each). The computer's line 3 is under 90 characters; where the file is, is in its tip.
#   Read again 2026-12-28 (a copy of 2026-12-23): https://vgtpt.lrv.lt/lt/duk/ („Asmeniui skiriama nemokama vienos valandos konsultacija
#   kiekvienu jam rūpimu klausimu“). help.openai.com could not be read again; the button names stay as read live on
#   2026-12-24.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Ten įklijuokite sutarties tekstą arba mygtuku **+** pridėkite jos nuotraukas, be vardų ir asmens kodo.
  - 'Paklauskite: „Į ką atkreipti dėmesį prieš pasirašant? Nurodyk punktų numerius.“'
  - Kiekvieną DI paminėtą punktą susiraskite sutartyje ir perskaitykite patys.
  - Dėl paskolos ar būsto sutarties pasitarkite ir su teisininku.
open: https://chatgpt.com
explain:
  image: media/shared/explain/small-print.svg
  alt: Tarp žmogaus ir pagalbininko – ilgas lapas smulkaus teksto. Pagalbininkas laiko padidinamąjį stiklą virš dviejų eilučių. Žmogus laiko rašiklį ir dar nepasirašė.
  lines:
    - Tai tarsi pasiimti kartu žmogų, kuris smulkų šriftą skaito greitai ir nepavargsta.
    - 'Jis parodo: čia mokestis, čia terminas, čia bauda už vėlavimą.'
    - Jis gali parodyti ne tą eilutę ar kurią nors praleisti. Kiekvieną punktą susiraskite patys.
    - Rašiklis – jūsų rankoje. Dėl paskolos ar būsto pasiimkite kartu ir teisininką.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: free legal advice from the municipality
steps:
  - title: 'Pažiūrėkite: du sutarties punktai'
    kind: read
    text: DI nurodė abu punktus, į kuriuos verta atkreipti dėmesį, ir jų numerius. Jis mato tik tai, ką nusiuntėte.
    example:
      app: ChatGPT
      got:
        from: Sutartis
        text: |
          4.2. Sutartis sudaroma 24 mėnesiams. Nutraukęs ją anksčiau, klientas sumoka likusių mėnesių mokestį.\
          4.3. Terminui pasibaigus, sutartis pratęsiama 12 mėnesių, jei klientas prieš 30 dienų raštu nepraneša kitaip.
      turns:
        - me: Į ką atkreipti dėmesį prieš pasirašant?
        - ai: |
            Prieš pasirašant siūlyčiau atidžiai įvertinti šiuos du punktus.

            1. **4.2 punktas – 24 mėnesių įsipareigojimas.** Jei po 6 mėnesių norėsite nutraukti sutartį, gali tekti sumokėti už likusius 18 mėnesių.
            2. **4.3 punktas – automatinis pratęsimas.** Jei pamiršite pranešti prieš 30 dienų, įsipareigojimas pratęsiamas dar 12 mėnesių.
  - title: Pabandykite tą patį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ nurodys, į kuriuos punktus atkreipti dėmesį, ir paaiškins kodėl.
    prompt: |
      Į ką atkreipti dėmesį prieš pasirašant?
      „4.2. Sutartis sudaroma 24 mėnesiams. Nutraukęs ją anksčiau, klientas sumoka likusių mėnesių mokestį.
      4.3. Terminui pasibaigus, sutartis pratęsiama 12 mėnesių, jei klientas prieš 30 dienų raštu nepraneša kitaip.“
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą.
  - title: Pabandykite tą patį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ nurodys, į kuriuos punktus atkreipti dėmesį, ir paaiškins kodėl.
    prompt: |
      Į ką atkreipti dėmesį prieš pasirašant?
      „4.2. Sutartis sudaroma 24 mėnesiams. Nutraukęs ją anksčiau, klientas sumoka likusių mėnesių mokestį.
      4.3. Terminui pasibaigus, sutartis pratęsiama 12 mėnesių, jei klientas prieš 30 dienų raštu nepraneša kitaip.“
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios užrašų eilutės, laukelis apibrėžtas. Mikrofono ženklas – apačioje dešinėje, šalia apvalaus siuntimo mygtuko.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.
  - title: Parodykite savo sutartį
    kind: do
    sensitive: true
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite tik tą sutarties dalį, kurią norite suprasti, be vardų ir asmens kodo.
    prompt: Į ką atkreipti dėmesį prieš pasirašant? Nurodyk punktų numerius.
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukos** (2), nuotraukas ir rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: DI nurodytus punktus raskite popieriuje, kitus puslapius perskaitykite patys. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dėl paskolos ar būsto sutarties pasitarkite ir su teisininku. Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją.
  - title: Parodykite savo sutartį
    kind: do
    sensitive: true
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Nufotografuokite tik tą sutarties dalį, kurią norite suprasti, be vardų ir asmens kodo.
    prompt: Į ką atkreipti dėmesį prieš pasirašant? Nurodyk punktų numerius.
    there: Ten įklijuokite klausimą, spauskite **+** (1), **Nuotraukų biblioteka** (2), nuotraukas ir rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    tip: DI nurodytus punktus raskite popieriuje, kitus puslapius perskaitykite patys. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dėl paskolos ar būsto sutarties pasitarkite ir su teisininku. Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją.
  - title: Parodykite savo sutartį
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pridėkite sutarties failą. Jame yra asmens kodas? Vietoj failo įklijuokite tik pačius punktus.
    prompt: Į ką atkreipti dėmesį prieš pasirašant? Nurodyk punktų numerius.
    there: Ten spustelėkite pliusą, pasirinkite failą, įklijuokite klausimą ir spauskite Enter.
    image:
      src: media/shared/chatgpt/paste-picture.svg
      alt: '„ChatGPT“ naršyklės lange, viršuje – chatgpt.com. Apibrėžtas teksto laukelis: jame – pridėto failo paveikslėlis, apačioje kairėje – pliusas.'
    tip: Sutartis popierinė? Šį žingsnį darykite telefone. Failas dažniausiai būna aplanke **Atsisiuntimai**. „ChatGPT“ praneša, kad pasiekėte ribą? Tęskite rytoj arba prisijunkite. Dėl paskolos ar būsto sutarties pasitarkite ir su teisininku. Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją.
---
Pasirašyti to, ko nesuprantate, neverta. DI padeda suprasti greičiau, bet sprendžiate jūs.
