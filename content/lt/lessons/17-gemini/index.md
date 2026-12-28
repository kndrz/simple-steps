---
# Facts checked 2026-12-14 on Google's help pages (not learner text):
# - Signing in; "You can use some features in Gemini Apps without signing in. To use additional features
#   or save your Gemini history, you'll need to sign in with a Google Account" (step 2 tip); signed out
#   only simple text questions work, on some devices; the Android app needs an account (re-read
#   2026-12-24): https://support.google.com/gemini/answer/13275745
# - The Lithuanian button name „Prisijungti“ is the one Google's Lithuanian help pages print (the same
#   address with ?hl=lt) and the page shows (read live, below).
# - Cookie window: gemini.google.com opened signed out from the EU shows Google's cookie window: on a
#   phone first only „Skaityti daugiau“, then „Priimti viską“ / „Atmesti viską“ / „Daugiau parinkčių“
#   (read live 2026-12-20 and 2026-12-24; the Open key names it, meta.cookieWindows).
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, signed out, from the EU): „Prisijungti“
#   at the top right (step 2), the box „Klauskite „Gemini““ with the plus, the microphone („Diktuoti“) and
#   the send key („Siųsti pranešimą“). A question works signed out from this address: step 1's example
#   is Gemini's real answer to „Kada Lietuvoje sodinti česnaką?“ that day, shortened (its words kept).
#   After the answer the page offers „Prisijungti“ again. Footer: „„Gemini“ nėra žmogus. „Gemini“ gali
#   klysti…“.
# - Planting time (step 1, test question 2), vle.lt: garlic is planted in spring (second half of April) and
#   in autumn (early October): https://www.vle.lt/straipsnis/cesnakai/ (via a search, 2026-12-24). Gemini
#   said mid to late October and end of March to mid April: close, not the same, so the test teaches to
#   check a date that matters.
# - Read again 2026-12-28 on Google's help pages (gemini.google.com itself could not be opened from the
#   machine this was written on): "Sign in" / „Prisijungti“; "You can use some features in the Gemini web
#   app" without signing in, saving the history needs a Google Account; "The Gemini mobile app on an Android
#   device" needs an account (support.google.com/gemini/answer/13278668 and /13275745, also with ?hl=lt).
#   A subset of chats is read by human reviewers and kept up to three years, so "don't enter confidential
#   information" (the explain line; support.google.com/gemini/answer/13594961). The switch for training on
#   your chats is now under Settings > "Gemini History" („„Gemini“ istorija“; /13278892). Age: 13 "or the
#   applicable age in your country" for a personal account (/13278668).
# - 2026-12-28, walked as a newcomer: step 2's text names the Android phone too (its owner has a Google
#   account), and its tip says what a learner sees who is signed in already (no Sign in key).
# - Pictures: the real page of gemini.google.com before signing in, made by capture/17-gemini.ts in each
#   language. Step 3's picture still shows the capture's older example question (potatoes, eggs and an
#   onion) typed in the box: the ring is on the send key.
id: 17-gemini
status: published
unverified: "the first page, the sign-in key and a question signed out were read live (2026-12-24); what Google's account chooser shows after Prisijungti comes from Google's help pages; nobody signed in to write this lesson"
order: 17
group: ai
title: 'Išbandykite „Gemini“'
summary: „Gemini“ – „Google“ DI programėlė. Prisijunkite prie savo „Google“ paskyros ir užduokite pirmą klausimą.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - „Gemini“ – bendrovės „Google“ DI programėlė, nemokama.
  - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, „Google“ paskyrą jau turite – ji tinka ir „Gemini“.
  - Klauskite paprastais žodžiais, kaip žmogaus. Svarbią datą ar skaičių pasitikrinkite kitur.
  - 'Išbandykite: žemiau paspauskite **Atidaryti gemini.google.com**.'
open: https://gemini.google.com
explain:
  image: media/shared/explain/counter-second.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Antrasis, po kvadratu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Gemini“ – vienas iš keturių langelių. Šis priklauso „Google“.
    - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, čia jau esate klientas.
    - Dalį pokalbių skaito darbuotojai. Nesakykite to, ko neturėtų girdėti nepažįstamasis.
steps:
  - title: Pažiūrėkite, ką atsako „Gemini“
    kind: read
    text: Štai ką „Gemini“ atsakė į paprastą klausimą.
    example:
      app: Gemini
      turns:
        - me: Kada Lietuvoje sodinti česnaką?
        - ai: |
            Česnakų sodinimo laikas Lietuvoje priklauso nuo to, kokią rūšį pasirinksite auginti:

            - **Žieminiai česnakai** (sodinami rudenį): spalio mėnuo, dažniausiai nuo spalio vidurio iki pabaigos. Sodinkite likus maždaug 4–6 savaitėms iki nuolatinių šalčių.
            - **Vasariniai česnakai** (sodinami pavasarį): paprastai nuo kovo pabaigos iki balandžio vidurio.
  - title: Prisijunkite prie „Gemini“
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    sensitive: true
    text: |
      Turite „Gmail“ arba „Android“ telefoną? Tinka ta pati „Google“ paskyra.
    there: Ten spauskite **Prisijungti** ir pasirinkite savo „Google“ paskyrą.
    image:
      src: third-party/lt/17-gemini/2.webp
      alt: „Gemini“ puslapis. Rodyklė rodo į apibrėžtą mygtuką „Prisijungti“ viršuje, dešinėje.
      credit: Gemini yra Google LLC prekių ženklas.
      marked: [Prisijungti]
    tip: Mygtuko „Prisijungti“ nėra? Vadinasi, jau esate prisijungę. Klausti galima ir neprisijungus, bet tada pokalbiai neišsaugomi. Prašoma slaptažodžio? Įrašykite tą patį kaip „Gmail“. Siūlomas mokamas planas? Jo nereikia.
  - title: Paklauskite „Gemini“
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      Paklauskite to paties.
    there: Ten įklijuokite tekstą į laukelį ir spauskite rodyklę.
    prompt: Kada Lietuvoje sodinti česnaką?
    image:
      src: third-party/lt/17-gemini/3.webp
      alt: „Gemini“ puslapis, apačioje laukelyje įrašytas klausimas. Rodyklė rodo į apibrėžtą apvalų mygtuką su rodykle laukelio dešinėje.
      credit: Gemini yra Google LLC prekių ženklas.
      marked: [rodyklę]
    tip: 'Telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Atsakymas per ilgas? Parašykite „Trumpiau“. Svarbią datą pasitikrinkite ir kitur.'
  - title: Dabar – jūsų klausimas
    kind: do
    text: |
      Tame pačiame pokalbyje paklauskite to, kas rūpi jums. Pavyzdžiui: **Kaip išvalyti orkaitę be chemijos?**
    image:
      src: third-party/lt/17-gemini/4.webp
      alt: „Gemini“ puslapis, apačioje laukelyje įrašytas klausimas. Rodyklė rodo į apibrėžtą apvalų mygtuką su rodykle laukelio dešinėje.
      credit: Gemini yra Google LLC prekių ženklas.
    tip: Nepatogu rašyti? Laukelyje spauskite mikrofoną ir pasakykite klausimą.
---
Viskas, kas čia aprašyta, nemokama. „Google“ turi ir mokamų planų – jų nereikia.

Paveikslėliuose – tikras „Gemini“ puslapis prieš prisijungiant. Prisijungus vietoje mygtuko „Prisijungti“ bus jūsų paskyros ženklas.
