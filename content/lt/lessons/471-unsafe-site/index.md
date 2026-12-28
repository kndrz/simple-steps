---
# Saugumo pamoka: „Chrome“ raudonas puslapis „Pavojinga svetainė“ ir puslapis „Jūsų ryšys nėra privatus“ – grįžti atgal.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: sukčių nuoroda iš SMS ar laiško atveda į svetainę, kurią „Chrome“ jau žino kaip pavojingą; žmonės
#   ieško, kaip „vis tiek patekti“, nes žinutė skubina. Kaimynės: 452 (pavojingas failas), 462 (nepažįstama programa),
#   174 (viešas „Wi-Fi“).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba 99020 (lt, „Tvarkykite įspėjimus apie nesaugias svetaines“): raudonas įspėjimas „Pavojinga
#   svetainė“ – tokioje svetainėje nesilankyti. Eiti toliau: „Išsami informacija“ › „Apsilankyti šioje nesaugioje
#   svetainėje“ – „Tai nerekomenduojama.“ Mygtuko grįžti lietuviško vardo pagalba nemini, todėl pamoka jo nevadina.
# - „Chrome“ pagalba 95669 (lt): klaida „Jūsų ryšys nėra privatus“; kavinės ar oro uosto „Wi-Fi“ tinkle pirmiausia
#   prisijungti prie tinklo puslapio, tada bandyti dar kartą.
# Paveikslėliai – piešiniai be žodžių (media/shared/unsafesite/), spalvos ir išdėstymas – kaip „Chrome“ įspėjimuose.
id: 471-unsafe-site
status: published
unverified: "įspėjimų puslapiai nupiešti pagal pagalbą, ne pagal ekrano nuotraukas"
order: 740
group: safe
reviewed: 2026-12-28
title: Naršyklė rodo raudoną įspėjimą? Grįžkite atgal
summary: Vietoj svetainės „Chrome“ parodė raudoną puslapį „Pavojinga svetainė“ ar užrašą „Jūsų ryšys nėra privatus“? Neikite toliau, net jei žinutė skubina.
minutes: 2
recipe: stay-safe
level: everyday
teaches: [unsafe-site-warning]
uses: [spot-scam]
skills: {unsafe-site-warning: Paklausyti naršyklės įspėjimo apie pavojingą svetainę}
platforms: [windows, mac, chromebook]
short:
  - Raudonas puslapis „Pavojinga svetainė“ – ši svetainė gali pavogti slaptažodžius ar kortelės duomenis.
  - „Jūsų ryšys nėra privatus“ – ką įvesite, gali pamatyti kiti.
  - Spustelėkite didelį mygtuką dešinėje – naršyklė grįš atgal. Tada uždarykite skirtuką.
  - „Išsami informacija“ ir „Apsilankyti šioje nesaugioje svetainėje“ nespauskite.
steps:
  - title: Kodėl naršyklė sustabdo
    kind: read
    text: „Chrome“ tikrina svetaines. Jei svetainė vagia slaptažodžius ar platina kenkėjiškas programas, vietoj jos parodo įspėjimą.
    compare:
      - text: Ieškoti, kaip vis tiek patekti į svetainę
        why: Sukčiai būtent to ir nori. Žinutė skubina, kad nespėtumėte pagalvoti.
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
  - title: Ryšys nėra privatus
    kind: spot
    text: Baltas puslapis su raudonu trikampiu ir užrašu „Jūsų ryšys nėra privatus“ (1). Adreso juostoje – raudonas įspėjimas (2). Ką čia įvesite, gali pamatyti kiti.
    image:
      src: media/shared/unsafesite/private.svg
      alt: 'Naršyklė su baltu puslapiu. 1 – apibrėžtas raudonas trikampis ir antraštė. 2 – adreso juostos pradžioje apibrėžtas raudonas ženklas.'
    tip: Esate kavinėje ar oro uoste? Pirmiausia prisijunkite prie jų „Wi-Fi“ – kartais įspėjimas tada dingsta.
  - title: Grįžkite atgal
    kind: do
    away: browser
    text: Spustelėkite didelį mygtuką dešinėje (1) – naršyklė grįš atgal. Tada uždarykite tą skirtuką.
    image:
      src: media/shared/unsafesite/back.svg
      alt: 'Tas pats raudonas puslapis. 1 – apačioje dešinėje apibrėžtas baltas mygtukas.'
    warning: „Išsami informacija“ ir „Apsilankyti šioje nesaugioje svetainėje“ nespauskite – pati „Google“ to nerekomenduoja.
    tip: Įspėjimas rodomas svetainėje, kuria pasitikite, pavyzdžiui, banko? Neikite toliau. Įveskite jos adresą patys arba paskambinkite tai įstaigai.
---
Naršyklė užblokavo atsisiunčiamą failą? [Taip ir palikite](lesson:452-dangerous-download). Nežinote, ar žinutė tikra? [Štai kaip atpažinti sukčius](lesson:04-scams).
