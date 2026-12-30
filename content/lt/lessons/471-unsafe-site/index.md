---
# Saugumo pamoka: „Chrome“ raudonas puslapis „Pavojinga svetainė“ – grįžti atgal. Puslapis „Jūsų ryšys nėra privatus“ –
#   432 pamokoje, todėl čia jo nėra.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: sukčių nuoroda iš SMS ar laiško atveda į svetainę, kurią „Chrome“ jau žino kaip pavojingą; žmonės
#   ieško, kaip „vis tiek patekti“, nes žinutė skubina. Kaimynės: 452 (pavojingas failas), 462 (nepažįstama programa),
#   432 (ryšys nėra privatus).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba 99020 (lt, „Tvarkykite įspėjimus apie nesaugias svetaines“): raudonas įspėjimas „Pavojinga
#   svetainė“ – tokioje svetainėje nesilankyti. Eiti toliau: „Išsami informacija“ › „Apsilankyti šioje nesaugioje
#   svetainėje“ – „Tai nerekomenduojama.“ Mygtuko grįžti lietuviško vardo pagalba nemini, todėl pamoka jo nevadina.
# Paveikslėliai – piešiniai be žodžių (media/shared/unsafesite/), spalvos ir išdėstymas – kaip „Chrome“ įspėjimuose.
id: 471-unsafe-site
status: published
unverified: "įspėjimų puslapiai nupiešti pagal pagalbą, ne pagal ekrano nuotraukas"
order: 740
group: safe
reviewed: 2026-12-28
title: Naršyklė rodo raudoną puslapį „Pavojinga svetainė“? Grįžkite atgal
summary: Vietoj svetainės „Chrome“ parodė raudoną puslapį „Pavojinga svetainė“? Neikite toliau, net jei žinutė skubina.
minutes: 2
recipe: stay-safe
level: everyday
teaches: [unsafe-site-warning]
uses: [spot-scam]
skills: {unsafe-site-warning: Paklausyti naršyklės įspėjimo apie pavojingą svetainę}
platforms: [windows, mac, chromebook]
short:
  - Raudonas puslapis „Pavojinga svetainė“ reiškia, kad svetainė gali pavogti slaptažodžius ar kortelės duomenis.
  - Spustelėkite didelį mygtuką dešinėje – naršyklė grįš atgal. Tada uždarykite skirtuką.
  - Užrašų „Išsami informacija“ ir „Apsilankyti šioje nesaugioje svetainėje“ nespustelėkite.
steps:
  - title: Kodėl naršyklė jus sustabdo
    kind: read
    text: „Chrome“ tikrina svetaines. Jei svetainė vagia slaptažodžius ar platina kenkėjiškas programas, vietoj jos „Chrome“ parodo įspėjimą. Ką daryti, kai jį matote?
    compare:
      - text: Ieškoti, kaip vis tiek patekti į svetainę
        why: Sukčiai būtent to ir nori. Jų žinutės skubina, kad nespėtumėte pagalvoti.
        good: false
      - text: Grįžti atgal ir uždaryti skirtuką
        why: Tinka. Jei reikalas tikras, jį sutvarkysite kitu keliu.
        good: true
  - title: Raudonas puslapis
    kind: spot
    text: Visas puslapis raudonas, viršuje įspėjimo ženklas ir užrašas „Pavojinga svetainė“ (1). Taip „Chrome“ sustabdo svetaines, kurios jau pagautos apgaudinėjant.
    image:
      src: media/shared/unsafesite/danger.svg
      alt: 'Naršyklė su raudonu puslapiu. 1 – apibrėžtas baltas įspėjimo trikampis ir antraštė. Apačioje – mažas mygtukas kairėje ir baltas mygtukas dešinėje.'
  - title: Grįžkite atgal
    kind: do
    away: browser
    text: Spustelėkite didelį mygtuką dešinėje (1) – naršyklė grįš atgal. Tada uždarykite tą skirtuką.
    image:
      src: media/shared/unsafesite/back.svg
      alt: 'Tas pats raudonas puslapis. 1 – apačioje dešinėje apibrėžtas baltas mygtukas.'
    warning: Užrašų „Išsami informacija“ ir „Apsilankyti šioje nesaugioje svetainėje“ nespustelėkite – pati „Google“ to nerekomenduoja.
    tip: Įspėjimą matote vietoj svetainės, kuria pasitikite, pavyzdžiui, banko? Neikite toliau. Įrašykite jos adresą patys arba paskambinkite į tą įstaigą.
---
Naršyklė užblokavo atsisiunčiamą failą? [Taip ir palikite](lesson:452-dangerous-download). Nežinote, ar žinutė tikra? [Štai kaip atpažinti sukčius](lesson:04-scams).

Naršyklė rodo įspėjimą „Jūsų ryšys nėra privatus“? [Ir čia neikite toliau](lesson:432-not-private).
