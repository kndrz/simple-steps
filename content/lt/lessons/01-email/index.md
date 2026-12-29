---
# Facts checked 2026-12-14 (not learner text):
# - Screens, their order and the Lithuanian button words: Google's own sign-up pages, read by
#   capture/01-email.ts (accounts.google.com/signup?hl=lt) up to "create a strong password".
# - "Sukurti paskyrą", optional recovery details:
#   https://support.google.com/mail/answer/56256?hl=lt and https://support.google.com/accounts/answer/27441?hl=lt
# - Password advice (12 characters or more, Latin letters only): https://support.google.com/accounts/answer/32040?hl=lt
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, signed out; no account made: stopped
#   on the password page without pressing Kitas): gmail.com opens accounts.google.com, tab title "Gmail",
#   „Prisijungti“ with the button „Sukurti paskyrą“. It opens a menu „Asmeniniais tikslais“ / „Vaikui“ /
#   „Darbe ar įmonėje“ (step 3; the older „Asmeniniams tikslams“ is gone). Then „Įveskite vardą“ (Vardas,
#   Pavardė (nebūtina), Kitas), „Įveskite gimimo datą ir lytį“ (Metai, Mėnuo, Diena, Lytis, Kitas), „El. pašto
#   adreso arba telefono numerio naudojimas“ with the link „Neturite el. pašto adreso ar telefono numerio?“
#   (step 4, its picture), „El. pašto adreso kūrimas“ (two suggestions and „Sukurti savo „Gmail“ adresą“),
#   „Sud. slapt. kūrimas“ (Slaptažodis, Patvirtinti, Rodyti slaptažodį, Kitas).
# - Step 5 cannot be reached without making an account: the phone number, the SMS code, Skip and I agree
#   come from Google's help pages and a wordless drawing (public/media/shared/email/terms-agree.svg), not
#   a real screen (capture/manual/01-email.md):
#   - the phone check is needed only "sometimes" (text or call; costs as a usual message):
#     https://support.google.com/accounts/answer/114129?hl=lt. "QR code or device check verification" is
#     done with a phone (step 5, a computer): https://support.google.com/accounts/answer/14107600?hl=lt
#   - a choice of "express" or "manual" personalisation may come before the terms (reported in the EU in
#     2022, https://www.beuc.eu/enforcement/fast-track-surveillance; not seen live, no button words); the
#     settings can be changed at any time: https://support.google.com/accounts/answer/54068 (step 5 tip)
# - Step 1: an Android phone is signed in with a Google account; the Gmail app shows its address under the
#   round profile picture at the top right; on a device already signed in, the account list has "use
#   another account" (step 3 tip). Help-page words, not read off a screen, so not in bold:
#   https://support.google.com/mail/answer/6078445?hl=lt&co=GENIE.Platform%3DAndroid,
#   https://support.google.com/accounts/answer/1721977?hl=lt
# - No drawing of the Gmail app exists, so step 1 is a step to read, for every device.
# Translating: step 2 (compare and text) names the letters an address or a password cannot have (here:
#   Lithuanian letters). Name your own language's letters there.
id: 01-email
status: published
unverified: steps 3 and 4 were read live off Google's sign-up pages at phone size (2026-12-24, up to the password page); step 1 (the address in the Gmail app) and step 5 (phone number, SMS code, Skip, I agree) come from Google's help pages, because nobody may make an account to write this lesson (capture/manual/01-email.md)
order: 1
reviewed: 2026-12-24
group: talk
title: Susikurkite el. pašto dėžutę
summary: Nemokamas el. pašto adresas per maždaug 10 minučių. Jo reikia sąskaitoms, prisijungimo kodams ir daugumai programėlių, taip pat DI programėlėms.
minutes: 10
recipe: how-to
level: everyday
teaches: [email-address]
short:
  - El. pašto adresas – tai jūsų adresas internete. Į jį ateina sąskaitos, prisijungimo kodai ir laiškai.
  - Turite „Android“ telefoną ar kada nors naudojotės „Gmail“? Adresą tikriausiai jau turite.
  - Adresas nemokamas. Sugalvojate jį be lietuviškų raidžių, sukuriate slaptažodį – ir adresas jūsų.
  - Telefoną laikykite šalia. „Google“ gali atsiųsti kodą SMS žinute – taip patikrina, ar tai tikrai jūs.
explain:
  image: media/shared/explain/letter-box.svg
  alt: Pašto dėžučių siena. Viena dėžutė geltona, su mėlyna vardo lentele ir laišku plyšyje. Šalia stovi žmogus su raktu. Kitas žmogus atneša dar vieną laišką.
  lines:
    - El. pašto adresas – tai pašto dėžutė su jūsų vardu.
    - Kas žino adresą, gali įmesti sąskaitą, kodą ar draugo laišką.
    - Raktą turite tik jūs. Tas raktas – jūsų slaptažodis.
    - Nauji namai ar naujas telefonas – dėžutė lieka ta pati ir jūsų.
steps:
  - title: Gal adresą jau turite?
    kind: read
    sensitive: true
    text: |
      Turite „Android“ telefoną ar kada nors naudojotės „Gmail“? Adresą tikriausiai jau turite. Programėlėje „Gmail“ viršuje, dešinėje, paspauskite apskritimą: ten rasite savo adresą.

      Radote? Naujo nereikia – [išmokite atsakyti į laišką](lesson:116-reply-forward-email).
    image:
      src: media/shared/email/gmail-account.svg
      alt: 'Telefonas su „Gmail“: viršuje paieškos juosta, po ja laiškų sąrašas. Apibrėžtas apskritimas su žmogaus ženklu viršuje, dešinėje; šalia jis padidintas.'
  - title: Koks adresas tinka?
    kind: read
    text: |
      Adrese negali būti nei lietuviškų raidžių, nei tarpų. Slaptažodžiui tinka trys nesusiję žodžiai ir skaičius, irgi be lietuviškų raidžių.
    compare:
      - text: ona.pavyzdienė
        why: Lietuviškos raidės netinka.
        good: false
      - text: ona pavyzdiene
        why: Tarpas netinka.
        good: false
      - text: ona.pavyzdiene
        why: Tinka. Užimtas? Pridėkite skaičių.
        good: true
  - title: Pradėkite kurti paskyrą
    kind: do
    open: {url: https://gmail.com, name: Gmail}
    sensitive: true
    text: |
      Naują adresą sukursite „Gmail“ puslapyje. „Google“ paklaus vardo, gimimo datos ir lyties.
    there: Ten spauskite **Sukurti paskyrą** (1), **Asmeniniais tikslais**, o užpildę puslapį – **Kitas**.
    image:
      src: third-party/lt/01-email/3.webp
      alt: „Google“ prisijungimo puslapis naujame skirtuke, viršuje jo adresas accounts.google.com. Rodyklė rodo į nuorodą „Sukurti paskyrą“, pažymėtą skaičiumi 1.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: [Sukurti paskyrą]
    tip: Vietoj šio puslapio – paskyrų sąrašas? Pasirinkite eilutę apie kitą paskyrą, tada paspauskite **Sukurti paskyrą**. Gimimo datos kiti žmonės nemato.
  - title: Adresas ir slaptažodis
    kind: do
    sensitive: true
    text: |
      Jei „Google“ prašo jau turimo el. pašto adreso, nieko nerašykite – spauskite **Neturite el. pašto adreso ar telefono numerio?**

      Tada pasirinkite **Sukurti savo „Gmail“ adresą** ir įrašykite adresą be „@gmail.com“ – šią dalį prideda „Google“. Kitame puslapyje du kartus įrašykite slaptažodį.
    image:
      src: third-party/lt/01-email/4.webp
      alt: „Google“ puslapis, kuriame prašoma el. pašto adreso arba telefono numerio. Rodyklė rodo į nuorodą „Neturite el. pašto adreso ar telefono numerio?“ po laukeliu.
      credit: Gmail yra Google LLC prekių ženklas.
      marked: ['Neturite el. pašto adreso ar telefono numerio?']
      unmarked: {Sukurti savo „Gmail“ adresą: later}
    tip: Užpildę puslapį, spauskite **Kitas**. Pažymėkite **Rodyti slaptažodį** – matysite, ką rašote. Adresą ir slaptažodį galite užsirašyti ir laikyti namuose.
  - title: SMS kodas ir sutikimas
    kind: do
    away: notice
    sensitive: true
    text: |
      Jei „Google“ paprašys, įrašykite telefono numerį, tada kodą iš SMS. Kai paprašys atsarginio el. pašto adreso, spauskite **Praleisti** (1). Taisyklių gale spauskite **Sutinku** (2). Atsidarys jūsų pašto dėžutė.
    warning: Kodo niekam nesakykite.
    image:
      src: media/shared/email/terms-agree.svg
      alt: 'Du puslapiai, tarp jų rodyklė. Pirmajame – vienas tuščias laukelis. 1 – šviesus mygtukas kairėje. Antrasis – ilgas teksto puslapis, paslinktas iki galo. 2 – tamsus mygtukas apačioje.'
      marked: [Praleisti, Sutinku]
    tip: 'Kompiuteryje vietoj SMS gali būti QR kodas: nukreipkite į jį telefono kamerą ir darykite, ką rodo telefonas. Telefone kodą skaitykite pranešime, žinutės neatidarę. „Google“ siūlo rinktis suasmeninimo būdą? Rinkitės bet kurį – vėliau galėsite pakeisti.'
---
Tiks ir telefonas, ir kompiuteris. Kitą kartą prie „Gmail“ prisijungsite tuo pačiu adresu ir slaptažodžiu.
