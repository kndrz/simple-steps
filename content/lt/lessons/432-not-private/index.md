---
# Saugumo pamoka: naršyklės įspėjimas „Jūsų ryšys nėra privatus“. Ne mokinio tekstas.
# Kodėl ši pamoka: raudonas „Chrome“ įspėjimas vienus išgąsdina, o kiti jį apeina per „Išplėstiniai“ ir įrašo
#   slaptažodį ar kortelės duomenis puslapyje, kurio naršyklė negalėjo patikrinti. Teisingas veiksmas – grįžti. Kai
#   įspėjimą rodo visos svetainės, dažniausiai kaltas neteisingas įrenginio laikrodis. Šalia – 431 (automatinis laikas),
#   38 (ar parduotuvė tikra), 125 (paleisti kompiuterį iš naujo).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba „Pagalba dėl dažnai rodomų klaidų pranešimų naršyklėje „Chrome““
#   (https://support.google.com/chrome/answer/95669?hl=lt): klaida „Jūsų ryšys nėra privatus“ (NET::ERR_CERT_…);
#   klaidos „Laikrodis atsilieka“, „Laikrodis skuba“ ar NET::ERR_CERT_DATE_INVALID taisomos patikrinus įrenginio datą
#   ir laiką.
# - Tikros „Chromium“ 159 naršyklės lietuviškos eilutės (locales/lt.pak): „Jūsų ryšys nėra privatus“, „Atakų vykdytojai
#   gali bandyti pavogti jūsų informaciją iš … (pvz., slaptažodžius, pranešimus ar kredito kortelių duomenis)“,
#   mygtukai „Grįžti prie saugumo“ ir „Išplėstiniai“, nuoroda „Eiti į svetainę … (nesaugu)“; laikrodžio klaida „Jūsų
#   laikrodis atsilieka“ / „Jūsų laikrodis skuba“ su mygtuku „Atnaujinti datą ir laiką“.
# - „Safari“ įspėjimo lietuviškų žodžių nerasta, todėl patarimas jų necituoja.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/notprivate/. Šalies faktų nėra.
id: 432-not-private
status: published
order: 701
group: safe
reviewed: 2026-12-28
title: Naršyklė rodo užrašą „Jūsų ryšys nėra privatus“? Neikite toliau
summary: Taip naršyklė įspėja, kad negali patikrinti svetainės. Grįžkite ir svetainę atidarykite patys. Įspėjimą rodo visos svetainės? Patikrinkite įrenginio laikrodį.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [connection-warning]
skills: {connection-warning: Suprasti įspėjimą apie nesaugų ryšį}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Raudonas ženklas ir užrašas „Jūsų ryšys nėra privatus“ reiškia, kad naršyklė negali patikrinti, ar svetainė tikra.
  - Paspauskite **Grįžti prie saugumo**. Slaptažodžio ar kortelės duomenų tokiame puslapyje nerašykite.
  - Banko ar parduotuvės svetainę atidarykite patys – įrašę adresą ar per programėlę.
  - Įspėjimą rodo visos svetainės? Patikrinkite įrenginio datą ir laiką.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Atidarote svetainę, o vietoj jos matote raudoną ženklą ir užrašą „Jūsų ryšys nėra privatus“ (1). Naršyklė negali patikrinti, ar svetainė tikra, todėl jos neatidaro.
    image:
      src: media/shared/notprivate/page.svg
      alt: 'Telefonas ir kompiuterio naršyklės langas su tuo pačiu puslapiu: raudonas ženklas su šauktuku, po juo antraštė ir tekstas, apačioje mėlynas mygtukas. 1 – abiejuose apibrėžta antraštė.'
    tip: „iPhone“ telefone naršyklė „Safari“ įspėja kitais žodžiais, bet patarimas tas pats – toliau neikite.
  - title: Ką darote?
    kind: read
    text: |
      Norite prisijungti prie banko, o naršyklė rodo šį įspėjimą. Ką darote?
    compare:
      - text: Spaudžiu „Išplėstiniai“ ir einu toliau
        why: Ne. Jei svetainė netikra, slaptažodis atiteks sukčiams.
        good: false
      - text: Grįžtu ir svetainę atidarau kitaip
        why: Tinka. Įrašykite banko adresą patys arba atidarykite banko programėlę.
        good: true
  - title: Grįžkite
    kind: read
    text: |
      Paspauskite mėlyną mygtuką **Grįžti prie saugumo** (1). Naršyklė grįš į ankstesnį puslapį. Svetainę atidarykite iš naujo – įrašę jos adresą patys.
    image:
      src: media/shared/notprivate/back.svg
      alt: 'Tas pats įspėjimas telefone ir kompiuteryje. 1 – abiejuose apibrėžtas mėlynas mygtukas.'
      marked: [Grįžti prie saugumo]
    tip: Mėlynas mygtukas vadinasi „Uždaryti puslapį“? Paspauskite jį – tai tas pats.
  - title: Patikrinkite laikrodį
    kind: do
    text: Jei įspėjimą rodo visos svetainės, dažniausiai kaltas neteisingas laikas. Pažiūrėkite, ar laikrodis ekrano kampe (1) rodo teisingą datą ir valandą.
    image:
      src: media/shared/notprivate/clock.svg
      alt: 'Telefonas ir nešiojamasis kompiuteris. 1 – telefono ekrano viršuje ir kompiuterio ekrano apačioje dešinėje apibrėžti laikrodžiai.'
    tip: Naršyklė rodo užrašą „Jūsų laikrodis atsilieka“ ar „Jūsų laikrodis skuba“? Pataisykite įrenginio laiką ir atidarykite svetainę iš naujo.
  - title: Įspėjimo neapeikite
    kind: read
    text: |
      Bankas, parduotuvė ar valstybės įstaiga niekada neprašo eiti į svetainę, kai naršyklė įspėja. Slaptažodžio ar kortelės duomenų tokiame puslapyje nerašykite.
    warning: Kas nors skambina ar rašo ir liepia spausti „Išplėstiniai“? Tai sukčiai – nutraukite pokalbį.
---
Kaip pataisyti telefono laiką, rodo pamoka [„Telefonas rodo neteisingą laiką? Įjunkite automatinį laiką“](lesson:431-auto-time).

Norite įsitikinti, kad internetinė parduotuvė tikra? Padės pamoka [„Ar ši internetinė parduotuvė tikra?“](lesson:38-check-shop).
