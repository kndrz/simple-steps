---
# Pamoka: po kelių neteisingų kodų telefonas liepia palaukti – palaukti, kodą įvesti lėtai, nespėlioti, užsirašyti
#   kodą ant lapelio. Ne mokinio tekstas.
# Kodėl ši pamoka: vaikas pažaidė su telefonu arba šalti pirštai spaudė ne tuos skaitmenis, ir telefonas minutei ar
#   ilgiau nebeleidžia įvesti kodo. Žmonės mano, kad jis sugedo, arba spėlioja toliau, o laukti tenka vis ilgiau. Šalia –
#   49 (ekrano užraktas PIN kodu), 87 (atrakinimas pirštu ir veidu), 36 (nuotraukų kopija), 291 (telefonas vaikui).
# Faktai (skaityta 2026-12-28):
# - „Apple Platform Security“ „Passcodes and passwords“ (https://support.apple.com/guide/security/sec20230a10d/web):
#   po neteisingų kodų laukti tenka vis ilgiau – 1 min., 5 min., 15 min., 1 val., 3 val., 8 val.; po 10 neteisingų
#   kodų „iPhone“ atrakinamas tik per kompiuterį arba ištrinamas (jei įjungta „Erase Data“); tas pats neteisingas kodas
#   kelis kartus iš eilės skaičiuojamas kaip vienas.
# - „Apple“ „If you forgot your iPhone ... passcode, reset your device without a computer“ (https://support.apple.com/105090,
#   paskelbta 2026-08-11): po per daug neteisingų kodų užrakinimo ekrane – „iPhone Unavailable“; „Forgot Passcode?“ leidžia
#   telefoną ištrinti (reikia interneto, „Find My“ ir „Apple“ paskyros slaptažodžio); duomenis grąžina atsarginė kopija.
# - „iPhone“ žodžiai lietuviškai (iOS 26.7.1, https://applelocalization.com): „„iPhone“ neprieinamas“ (LOCKOUT_TITLE,
#   Device Recovery Assistant.app; „iPhone Unavailable“, ScreenSharingKit.framework), „Bandykite dar kartą po %@“
#   (TRY_AGAIN_AFTER_TIMEOUT, SpringBoardFoundation.framework). Paties užrakinimo ekrano niekas nematė.
# - „Android“ (AOSP, https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/SystemUI/res-keyguard/values-lt/strings.xml):
#   „Bandykite dar kartą po # sekundžių.“, „Netinkamas PIN kodas. Bandykite dar kartą.“ „Samsung“ ir kiti gamintojai gali
#   rašyti kitaip.
# - „Google“ „Can't unlock your Android device“ (https://support.google.com/android/answer/7663172): pamiršus kodą,
#   telefoną tenka ištrinti ir nustatyti iš naujo; duomenis galima atkurti iš „Google“ paskyros atsarginės kopijos.
# Paveikslėliai: nauji bežodžiai media/shared/lockout/screen.svg, wait.svg, slow.svg ir note.svg (lapelis – be ekrano).
id: 466-wrong-code-wait
status: published
unverified: "„Samsung“ ir kitų „Android“ telefonų užrašų po neteisingų kodų niekas nematė – žodžiai gali skirtis"
order: 735
group: device
reviewed: 2026-12-28
title: Telefonas po kelių neteisingų kodų liepia palaukti? Palaukite ir įrašykite kodą lėtai
summary: Kodas kelis kartus įrašytas neteisingai, ir telefonas liepia bandyti vėliau? Tai apsauga nuo vagių, ne gedimas. Palaukite ir įrašykite kodą lėtai – kiekviena nauja klaida laukimą pailgina.
minutes: 2
recipe: how-to
level: everyday
teaches: [wrong-code-wait]
skills: {wrong-code-wait: Atrakinti telefoną po kelių neteisingų kodų}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - Kodas kelis kartus įrašytas neteisingai? Telefonas kuriam laikui neleidžia bandyti – taip jis saugo jūsų duomenis.
  - Palaukite, kol baigsis ekrane nurodytas laikas.
  - Tada įrašykite kodą lėtai ir žiūrėkite į kiekvieną mygtuką.
  - Nespėliokite – kiekviena klaida laukimą pailgina.
steps:
  - title: Kas tai?
    kind: read
    text: |
      „iPhone“ telefono ekrane parašyta, kad jis neprieinamas, ir po kiek laiko bandyti (1). „Android“ telefone rašoma: „Bandykite dar kartą po 30 sekundžių“. Kodas kelis kartus įrašytas neteisingai, todėl telefonas kuriam laikui neleidžia bandyti.
    image:
      src: media/shared/lockout/screen.svg
      alt: 'Telefono užrakinimo ekranas. Viršuje – užraktas ir pilkos eilutės. 1 – po jomis apibrėžtas laikrodis. Apačioje – papilkėję skaitmenų mygtukai.'
  - title: Ką darote?
    kind: read
    text: |
      Vaikas pažaidė jūsų telefonu. Dabar telefonas liepia palaukti 5 minutes. Ką darote?
    compare:
      - text: Bandau kitus kodus – gal kuris tiks
        why: Ne. Kiekviena klaida laukimą pailgins.
        good: false
      - text: Palaukiu ir lėtai įrašau savo kodą
        why: Tinka. Kai laikas baigsis, telefonas vėl leis bandyti.
        good: true
  - title: Palaukite
    kind: do
    away: none
    text: Padėkite telefoną ir palaukite, kol baigsis ekrane nurodytas laikas (1). Nieko spausti nereikia – telefonas pats vėl leis įrašyti kodą.
    image:
      src: media/shared/lockout/wait.svg
      alt: 'Telefonas su užrakinimo ekranu ir didelis laikrodis šalia. 1 – apibrėžtas laikrodis, rodyklė jame eina ratu.'
    tip: Telefonas baigia išsikrauti? Laukdami prijunkite kroviklį.
  - title: Įrašykite kodą lėtai
    kind: do
    away: none
    text: Kai laikas baigsis, įrašykite kodą lėtai (1). Spauskite skaitmenis po vieną ir žiūrėkite į kiekvieną mygtuką. Šaltais ar šlapiais pirštais lengva paspausti ne tą skaitmenį.
    image:
      src: media/shared/lockout/slow.svg
      alt: 'Telefono skaitmenų mygtukai. 1 – pirštas spaudžia vieną mygtuką, jis apibrėžtas. Viršuje – keturi apskritimai, du jau užpildyti.'
  - title: Užsirašykite kodą
    kind: do
    away: none
    text: Kad kodo nereikėtų spėlioti, užsirašykite jį ant lapelio (1). Lapelį laikykite namuose, ne prie telefono.
    image:
      src: media/shared/lockout/note.svg
      alt: 'Atidarytas stalčius, jame sąsiuvinis. 1 – apibrėžtas lapelis su keturiais taškais vietoj skaitmenų.'
---
Kodo visai neprisimenate? Nebespėliokite – telefoną teks išvalyti ir nustatyti iš naujo. Nuotraukos sugrįš, jei jų kopija saugoma internete. Kaip ją pasidaryti, rodo pamoka [„Išsaugokite nuotraukas, jei telefonas sugestų“](lesson:36-photo-backup).

Telefoną dažnai duodate vaikui? Padės pamoka [„Duodate telefoną vaikui? Palikite jam tik vieną programėlę“](lesson:291-one-app).
