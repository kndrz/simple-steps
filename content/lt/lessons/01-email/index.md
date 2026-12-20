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
  - Adresą ir slaptažodį užsirašykite ant popieriaus ir laikykite namuose.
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
      Paspauskite **Atidaryti gmail.com**: naujame skirtuke atsivers „Google“ prisijungimo puslapis. Jame paspauskite **Sukurti paskyrą** (1), tada **Asmeniniams tikslams**.

      Vietoj to atsivėrė pašto dėžutė? Adresą jau turite. Jį pamatysite paspaudę apvalų paveikslėlį viršuje dešinėje.
    image:
      src: third-party/lt/01-email/1.webp
      alt: „Google“ prisijungimo puslapis naujame skirtuke, viršuje jo adresas accounts.google.com. Rodyklė rodo į nuorodą „Sukurti paskyrą“, pažymėtą skaičiumi 1.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Sukurti paskyrą]
    tip: |
      „Gmail“ – nemokamas bendrovės „Google“ el. paštas. Sąrašo, kam skirta paskyra, nėra? Eikite toliau.

      Adresą jau turite, bet norite naujo? Paspauskite apvalų paveikslėlį viršuje dešinėje, pasirinkite pridėti paskyrą, tada **Sukurti paskyrą**. Atsivėrė paskyrų sąrašas? Pasirinkite naudoti kitą paskyrą, tada **Sukurti paskyrą**.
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
    tip: Gimimo datos kiti žmonės nemato. Ji padeda atgauti paskyrą, jei pamiršite slaptažodį.
  - title: Pasakykite, kad el. pašto dar neturite
    kind: do
    text: |
      „Google“ gali paprašyti jau turimo el. pašto adreso arba telefono numerio. Net jei juos turite, į laukelį nieko nerašykite: taip gausite naują „Gmail“ adresą.

      Po laukeliu paspauskite nuorodą **Neturite el. pašto adreso ar telefono numerio?**
    image:
      src: third-party/lt/01-email/4.webp
      alt: „Google“ puslapis, prašantis el. pašto adreso arba telefono numerio. Rodyklė rodo į nuorodą „Neturite el. pašto adreso ar telefono numerio?“ po laukeliu.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: ['Neturite el. pašto adreso ar telefono numerio?']
    tip: Tokio puslapio nematote, o iš karto siūlomi adresai? Viskas gerai – eikite prie kito žingsnio.
  - title: Sugalvokite savo adresą
    kind: do
    text: |
      „Google“ pasiūlys kelis adresus. Tinka – pažymėkite vieną iš jų. Norite kitokio – pažymėkite **Sukurti savo „Gmail“ adresą** ir laukelyje įrašykite savo sugalvotą.

      Adrese gali būti raidės, skaičiai ir taškai, pavyzdžiui, **vardas.pavarde**. Rašykite be lietuviškų raidžių. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/5.webp
      alt: „Google“ puslapis „El. pašto adreso kūrimas“. Apibrėžtas laukelis, kuriame įrašytas sugalvotas adresas, o jo gale – @gmail.com.
      marked: [laukelyje]
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Pavyzdžiui, a vietoj ą, s vietoj š. Jei adresas užimtas, pridėkite skaičių.
  - title: Sugalvokite slaptažodį
    kind: do
    text: |
      Sugalvokite slaptažodį iš bent 12 ženklų, be lietuviškų raidžių.

      Įrašykite jį laukeliuose **Slaptažodis** (1) ir **Patvirtinti** (2). Pažymėkite **Rodyti slaptažodį** – matysite, ką rašote. Paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/6.webp
      alt: „Google“ puslapis slaptažodžiui sukurti. Skaičius 1 žymi laukelį „Slaptažodis“, skaičius 2 – laukelį „Patvirtinti“. Apibrėžtas langelis „Rodyti slaptažodį“.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Slaptažodis, Patvirtinti, Rodyti slaptažodį]
    tip: |
      Gerai tinka toks slaptažodis – trys nesusiję žodžiai ir skaičius.

      „iPhone“ pats pasiūlė slaptažodį? Paspauskite **Kitos parinktys**, tada **Rinktis savo slaptažodį** ir sugalvokite savo.
    warning: Adresą ir slaptažodį užsirašykite ant popieriaus ir laikykite namuose, ne piniginėje.
  - title: Patvirtinkite telefonu
    kind: do
    away: notice
    text: |
      Prašo telefono numerio? Įrašykite jį ir paspauskite **Kitas**. Ateis SMS kodas (1): matysite jį pranešime. Įrašykite jį į laukelį (2), paspauskite **Kitas**.

      Rodomas QR kodas? Nuskenuokite jį telefonu. Kuriate telefone? Skenuoti nereikės: darykite, ką rodo ekranas.
    image:
      src: media/shared/email/phone-code.svg
      alt: Telefone – SMS žinutė su 6 skaitmenų kodu, pažymėta skaičiumi 1. Rodyklė rodo į puslapį, kuriame skaičiumi 2 pažymėtas laukelis kodui. Po juo esantis mygtukas apibrėžtas.
      marked: [Kitas]
    tip: |
      Kompiuteryje rodomą QR kodą nuskenuokite telefono kamera ir darykite, ką rodo telefonas. Gali tekti išsiųsti SMS žinutę: paprastai ji kainuoja kaip įprasta. Telefone „Google“ patikrina patį telefoną arba prašo jo numerio.

      Telefone vis tiek rodomas QR kodas? Savo ekrano jis nenuskenuos. „Google“ puslapyje ieškokite kito būdo, pavyzdžiui, SMS žinutės. Nėra? Paskyrą kurkite kompiuteryje, telefoną pasidėję šalia.

      Taip „Google“ patikrina, ar paskyrą kuria žmogus. Nieko neprašo? Eikite prie kito žingsnio. Kodą skaitykite pranešime, žinutės neatidarę: pamoka liks priekyje. Pranešimas dingo? Perbraukite nuo viršutinio ekrano krašto žemyn. Darote kompiuteryje? Žinutę galite atidaryti telefone.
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
      Siūlomi du suasmeninimo būdai? Greitasis paprastai viską įjungia, rankinis leidžia pasirinkti. Šiuos nustatymus bet kada pakeisite svetainėje [myaccount.google.com](https://myaccount.google.com).

      Kitą kartą paspauskite **Atidaryti gmail.com** [1 žingsnyje](lesson:01-email/1) arba naudokitės programėle „Gmail“ („Android“ telefonuose ji jau yra). Į ją šią paskyrą pridėsite paspaudę apvalų paveikslėlį viršuje dešinėje ir pasirinkę pridėti kitą paskyrą. Tada reikės tik adreso ir slaptažodžio.
---
Pasidėkite šalia telefoną, lapą ir rašiklį.

Turite „Android“ telefoną? Tada „Gmail“ adresą greičiausiai jau turite. Jį pamatysite programėlėje „Gmail“, paspaudę apvalų paveikslėlį viršuje dešinėje.

Patogiausia pamoką skaityti viename įrenginyje, o el. paštą kurti kitame. Turite tik telefoną? Tiks ir jis: pamoka ir „Google“ bus skirtinguose skirtukuose.
