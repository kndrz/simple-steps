---
# Facts checked 2026-12-14 (not learner text):
# - Screens, their order and the Lithuanian button words: Google's own sign-up pages, read by
#   capture/01-email.ts (accounts.google.com/signup?hl=lt) up to "create a strong password".
# - "Sukurti paskyrą", "Asmeniniams tikslams", optional recovery details:
#   https://support.google.com/mail/answer/56256?hl=lt and https://support.google.com/accounts/answer/27441?hl=lt
# - Password advice (12 characters or more, Latin letters only): https://support.google.com/accounts/answer/32040?hl=lt
# - 15 GB free: https://support.google.com/mail/answer/9312312?hl=lt
# - Steps 7 and 8 (phone check, terms) cannot be reached by a script: they show wordless drawings
#   (public/media/shared/email/). Nobody has read their bold words off a real screen yet: check them
#   when you can (capture/manual/01-email.md).
# - Read 2026-12-19 on Google's help pages (Phase B of review round clear-r2):
#   - Step 1, a device already signed in: sign out first, or add an account from the profile picture
#     at the top right (web „Pridėti paskyrą“, Gmail app „Pridėti kitą paskyrą“; help-page words, not
#     read off a screen, so not in bold): https://support.google.com/mail/answer/56256?hl=lt,
#     https://support.google.com/accounts/answer/1721977?hl=lt,
#     https://support.google.com/mail/answer/6078445?hl=lt&co=GENIE.Platform%3DAndroid
#   - Step 7: the phone check is needed only "sometimes" (text or call; costs as a usual message):
#     https://support.google.com/accounts/answer/114129?hl=lt. Google said in 2025-02 that a QR code to
#     scan would replace the texted code (https://9to5google.com/2025/02/24/gmail-sms-account-creation/);
#     no Google help page shows that screen yet, so the tip names it without button words.
#   - Step 7, read 2026-12-20 (clarity round 3): "QR code or device check verification: This option is
#     available only for phones and tablets", "To complete your verification, you need a mobile device",
#     SMS at the usual text rate, no button names ("Follow the instructions on your screen"):
#     https://support.google.com/accounts/answer/14107600?hl=lt. So the text says in sight: a QR code
#     (on a computer) is scanned with the phone; on the phone itself there is nothing to scan.
#   - Step 6 tip, Safari's own password offer („Kitos parinktys“ › „Rinktis savo slaptažodį“), Apple's
#     guide, not read off Google's page on an iPhone: https://support.apple.com/lt-lt/guide/iphone/iphf9219d8c9/ios
#   - Step 8: a choice of "express" (all on) or "manual" personalisation before the terms, reported in
#     the EU in 2022 (https://www.beuc.eu/enforcement/fast-track-surveillance); not seen live, so no
#     button words. The settings can be turned off at any time:
#     https://support.google.com/accounts/answer/54068
# Translating: step 5 (text and tip) and step 6 name the letters an address or a password cannot have
#   (here: Lithuanian letters). Name your own language's letters there.
id: 01-email
status: published
unverified: steps 1 to 6 were read off Google's real sign-up pages (capture/01-email.ts, 2026-12-20); step 1's Add account comes from Google's help page, and the words of steps 7 and 8 (Next on the code page, Skip, I agree) and the same-phone check from Google's help, because a script cannot reach those pages (capture/manual/01-email.md, Words)
order: 1
reviewed: 2026-12-20
group: talk
title: Susikurkite el. pašto dėžutę
summary: Nemokamas el. pašto adresas per maždaug 20 minučių. Jo reikia sąskaitoms, prisijungimo kodams ir daugumai programėlių, taip pat dirbtinio intelekto programėlėms.
minutes: 20
recipe: how-to
level: everyday
teaches: [email-address]
short:
  - El. pašto adresas – tai jūsų adresas internete. Į jį ateina sąskaitos, prisijungimo kodai ir laiškai.
  - Jis nemokamas. Sugalvojate vardą ir slaptažodį – ir adresas jūsų.
  - Telefoną laikykite šalia. Dauguma el. pašto tarnybų atsiunčia kodą SMS žinute – taip patikrina, kad tai jūs.
explain:
  image: media/shared/explain/letter-box.svg
  alt: Pašto dėžučių siena. Viena dėžutė geltona, su mėlyna vardo lentele ir laišku plyšyje. Šalia stovi žmogus su raktu. Kitas žmogus atneša dar vieną laišką.
  lines:
    - El. pašto adresas – tai pašto dėžutė su jūsų vardu.
    - Kas žino adresą, gali įmesti sąskaitą, kodą ar draugo laišką.
    - Raktą turite tik jūs. Tas raktas – jūsų slaptažodis.
    - Nauji namai ar naujas telefonas – dėžutė lieka ta pati ir jūsų.
steps:
  - title: Atidarykite „Gmail“ puslapį
    kind: do
    open: {url: https://gmail.com, name: Google}
    text: |
      Paspauskite **Atidaryti gmail.com**, tada „Google“ puslapyje **Sukurti paskyrą** (1) ir **Asmeniniams tikslams**.

      Paskyrų sąrašas? Pasirinkite naudoti kitą paskyrą, tada **Sukurti paskyrą**. Pašto dėžutė? Adresą jau turite. Naujam: apvalus paveikslėlis viršuje dešinėje, **Pridėti paskyrą**, **Sukurti paskyrą**.
    image:
      src: third-party/lt/01-email/1.webp
      alt: „Google“ prisijungimo puslapis naujame skirtuke, viršuje jo adresas accounts.google.com. Rodyklė rodo į nuorodą „Sukurti paskyrą“, pažymėtą skaičiumi 1.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Sukurti paskyrą]
      unmarked: {Asmeniniams tikslams: later, Pridėti paskyrą: later}
    tip: |
      „Gmail“ – nemokamas bendrovės „Google“ el. paštas. Sąrašo, kam skirta paskyra, nėra? Eikite toliau.

      Apvalus paveikslėlis viršuje dešinėje parodo ir jau turimą adresą.
  - title: Įrašykite vardą ir pavardę
    kind: do
    text: |
      Laukelyje **Vardas** (1) įrašykite savo vardą. Laukelyje **Pavardė** (2) – pavardę.

      Tada paspauskite mėlyną mygtuką **Kitas**.
    image:
      src: third-party/lt/01-email/2.webp
      alt: „Google“ puslapis „Įveskite vardą“. Skaičius 1 žymi laukelį „Vardas“, skaičius 2 – laukelį „Pavardė“. Rodyklė rodo į mygtuką „Kitas“.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Vardas, Pavardė, Kitas]
    tip: Šį vardą matys žmonės, kuriems rašysite laiškus.
  - title: Nurodykite gimimo datą ir lytį
    kind: do
    text: |
      Įrašykite gimimo metus ir dieną. Paspauskite **Mėnuo** ir sąraše pasirinkite savo mėnesį.

      Paspauskite **Lytis** ir pasirinkite. Galite rinktis ir **Norėčiau nesakyti**. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/3.webp
      alt: „Google“ puslapis „Įveskite gimimo datą ir lytį“ su užpildytais laukeliais. Rodyklė rodo į mygtuką „Kitas“.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Kitas]
      unmarked: {Mėnuo: shown, Lytis: shown, Norėčiau nesakyti: shown}
    tip: Gimimo datos kiti žmonės nemato. Ji padeda atgauti paskyrą, jei pamiršite slaptažodį.
  - title: Pasakykite, kad el. pašto dar neturite
    kind: do
    text: |
      „Google“ gali paprašyti jau turimo el. pašto adreso arba telefono numerio. Net jei juos turite, į laukelį nieko nerašykite: taip gausite naują „Gmail“ adresą.

      Po laukeliu paspauskite nuorodą **Neturite el. pašto adreso ar telefono numerio?** Iš karto siūlomi adresai? Eikite prie 5 žingsnio.
    image:
      src: third-party/lt/01-email/4.webp
      alt: „Google“ puslapis, prašantis el. pašto adreso arba telefono numerio. Rodyklė rodo į nuorodą „Neturite el. pašto adreso ar telefono numerio?“ po laukeliu.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: ['Neturite el. pašto adreso ar telefono numerio?']
  - title: Sugalvokite savo adresą
    kind: do
    text: |
      „Google“ pasiūlys kelis adresus. Tinka – pažymėkite vieną iš jų. Norite kitokio – pažymėkite **Sukurti savo „Gmail“ adresą** ir laukelyje įrašykite savo sugalvotą.

      Adrese gali būti raidės, skaičiai ir taškai, pavyzdžiui, **vardas.pavarde**. Rašykite be lietuviškų raidžių. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/5.webp
      alt: „Google“ puslapis „El. pašto adreso kūrimas“. Apibrėžtas laukelis, kuriame įrašytas sugalvotas adresas, o jo gale – @gmail.com.
      marked: [laukelyje]
      unmarked: {Sukurti savo „Gmail“ adresą: shown, vardas.pavarde: shown, Kitas: later}
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Pavyzdžiui, a vietoj ą, s vietoj š. Jei adresas užimtas, pridėkite skaičių.
  - title: Sugalvokite slaptažodį
    kind: do
    text: |
      Sugalvokite slaptažodį iš bent 12 ženklų, be lietuviškų raidžių.

      Pažymėkite **Rodyti slaptažodį** – matysite, ką rašote. Įrašykite jį laukeliuose **Slaptažodis** (1) ir **Patvirtinti** (2). Paspauskite **Kitas**.

      „iPhone“ pats pasiūlė slaptažodį? Paspauskite **Kitos parinktys**, tada **Rinktis savo slaptažodį**.
    image:
      src: third-party/lt/01-email/6.webp
      alt: „Google“ puslapis slaptažodžiui sukurti. Skaičius 1 žymi laukelį „Slaptažodis“, skaičius 2 – laukelį „Patvirtinti“. Apibrėžtas langelis „Rodyti slaptažodį“.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Slaptažodis, Patvirtinti, Rodyti slaptažodį]
      unmarked: {Kitas: later, Kitos parinktys: device, Rinktis savo slaptažodį: device}
    tip: Gerai tinka toks slaptažodis – trys nesusiję žodžiai ir skaičius. Adresą ir slaptažodį galite užsirašyti ir laikyti namuose.
  - title: Patvirtinkite telefonu
    kind: do
    away: notice
    text: |
      Prašo telefono numerio? Įrašykite jį, paspauskite **Kitas**. SMS kodą (1) įrašykite į laukelį (2), paspauskite **Kitas**.

      QR kodas kompiuteryje? Nuskenuokite jį telefonu. Šiame telefone? Ieškokite kito būdo, pvz., SMS. Nėra? Paskyrą kurkite kompiuteryje.
    image:
      src: media/shared/email/phone-code.svg
      alt: Telefone – SMS žinutė su 6 skaitmenų kodu, pažymėta skaičiumi 1. Rodyklė rodo į puslapį, kuriame skaičiumi 2 pažymėtas laukelis kodui. Po juo esantis mygtukas apibrėžtas.
      marked: [Kitas]
    tip: |
      Nieko neprašo? Eikite prie kito žingsnio. Kodą skaitykite pranešime, žinutės neatidarę: „Google“ puslapis liks priekyje. Pranešimas dingo? Perbraukite nuo viršutinio ekrano krašto žemyn.

      Kompiuteryje rodomą QR kodą nuskenuokite telefono kamera ir darykite, ką rodo telefonas. Gali tekti išsiųsti SMS žinutę: paprastai ji kainuoja kaip įprasta.

      Telefonas savo ekrano nenuskenuoja. Paskyrą kurdami kompiuteryje, telefoną pasidėkite šalia.
    warning: Kodo niekam nesakykite ir nepersiųskite.
  - title: Sutikite su sąlygomis
    kind: do
    text: |
      „Google“ gali pasiūlyti pridėti atsarginį el. pašto adresą. Neturite ar nenorite? Paspauskite **Praleisti** (1). Puslapis apie suasmeninimą? Rinkitės, kaip norite: vėliau tai pakeisite.

      Paskutiniame puslapyje – sąlygos. Slinkite į apačią ir paspauskite **Sutinku** (2). Atsivers nauja pašto dėžutė.
    image:
      src: media/shared/email/terms-agree.svg
      alt: 'Du puslapiai, tarp jų rodyklė. Pirmajame – vienas tuščias laukelis: 1 – šviesus mygtukas kairėje. Antrasis – ilgas teksto puslapis, paslinktas iki galo: 2 – tamsus mygtukas apačioje.'
      marked: [Praleisti, Sutinku]
    tip: |
      Siūlomi du suasmeninimo būdai? Greitasis paprastai viską įjungia, rankinis leidžia pasirinkti.

      Kitą kartą paspauskite **Atidaryti gmail.com** [1 žingsnyje](lesson:01-email/1) arba naudokitės programėle „Gmail“ („Android“ telefonuose ji jau yra). Į ją šią paskyrą pridėsite paspaudę apvalų paveikslėlį viršuje dešinėje ir pasirinkę pridėti kitą paskyrą. Tada reikės tik adreso ir slaptažodžio.
---
Turite „Android“ telefoną? Tada „Gmail“ adresą greičiausiai jau turite. Jį pamatysite programėlėje „Gmail“, paspaudę apvalų paveikslėlį viršuje dešinėje.

Patogiausia pamoką skaityti viename įrenginyje, o el. paštą kurti kitame. Turite tik telefoną? Tiks ir jis: pamoka ir „Google“ bus skirtinguose skirtukuose.
