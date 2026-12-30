---
# Naršyklės pamoka: grąžinti netyčia uždarytą skirtuką kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: netyčia paspaustas kryželis uždaro ilgai ieškotą puslapį. Žmonės ieško jo iš naujo, nors
# naršyklė jį prisimena ir grąžina trimis klavišais, be prisijungimo ir be nustatymų.
# Faktai (skaityta 2026-12-26):
# - „Chrome“ pagalba „Skirtuko arba lango atkūrimas“ (https://support.google.com/chrome/answer/95622?hl=lt,
#   kompiuteris): „Jei netyčia uždarėte skirtuką arba langą, galite jį vėl atidaryti naudodami toliau nurodytus
#   sparčiuosius klavišus“ – „Windows“ ir „Linux“: „Ctrl“ + „Shift“ + t, „Mac“: ⌘ + „Shift“ + t. „Chromebook“
#   naršyklė – ta pati „Chrome“, todėl jo žingsnis bendras su „Windows“.
# - „Chrome“ sparčiųjų klavišų sąrašas (https://support.google.com/chrome/answer/157179?hl=lt): „Iš naujo atidaryti
#   anksčiau uždarytus skirtukus tokia tvarka, kokia jie buvo uždaryti“ – todėl „Paspauskite dar kartą“.
# - „Safari“ („Mac“): „Re-open the last tab you closed“ ir „Re-open the last window you closed“ – Shift-Command-T
#   („Apple“ „Keyboard shortcuts and gestures in Safari on Mac“, support.apple.com/guide/safari/cpsh003). „Edge“ ir
#   „Firefox“ – tie patys klavišai, todėl žingsniai naršyklės nevardija.
# - Istorija („Chrome“, https://support.google.com/chrome/answer/95589?hl=lt): „Viršuje dešinėje pasirinkite
#   „Daugiau“ > „Istorija“ > „Istorija“.“ – įžangoje ir 3 klausime (docs/ui-labels.md).
# - Telefonams – ne čia: „Chrome“ telefone uždarytų skirtukų sąrašą rodo kitaip nei planšetėje, o „iPhone“
#   skirtukų mygtukas priklauso nuo „Safari“ juostos išdėstymo. Tam tiktų atskira pamoka.
# - Mokinys bando čia pat: 2 žingsnio mygtukas atidaro „Vikipediją“ naujame skirtuke (todėl be away: none),
#   mokinys ją uždaro ir grįžta į pamoką, 3 žingsnis ją grąžina (away: none – klavišai šiame lange, ne kita
#   programa). Klavišai rašomi kaip docs/TRANSLATING.md: „Kartu paspauskite „Ctrl“, „Shift“ ir „T““;
#   „Laikykite …, tada …“ – tik tip'e, kai neveikia.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/browser/).
id: 103-reopen-tab
status: published
order: 328
group: internet
reviewed: 2026-12-26
title: Grąžinkite netyčia uždarytą skirtuką
summary: Uždarėte ne tą skirtuką? Trys klavišai kartu jį grąžins – su tuo pačiu puslapiu.
minutes: 2
recipe: how-to
level: start
teaches: [reopen-tab]
skills: {reopen-tab: Grąžinti uždarytą skirtuką}
platforms: [windows, mac, chromebook]
phone: 110-reopen-tab-phone
short:
  - Laikydami nuspaustus Ctrl ir Shift, paspauskite T – ką tik uždarytas skirtukas grįš.
  - Paspauskite dar kartą – grįš ir prieš jį uždarytas.
  - „Mac“ kompiuteryje vietoj Ctrl spauskite Cmd.
  - Uždarėte visą langą? Tie patys klavišai grąžins ir jį.
steps:
  - title: Kaip grąžinti uždarytą skirtuką?
    kind: read
    text: |
      Ilgai ieškojote reikiamo puslapio – ir netyčia paspaudėte kryželį.
    compare:
      - text: Ieškoti puslapio iš naujo
        why: Ilgai, ir ne visada rasite tą patį.
        good: false
      - text: Paspausti rodyklę „Atgal“
        why: Ji grąžina ankstesnį puslapį tame pačiame skirtuke, o uždarytas negrįš.
        good: false
      - text: Grąžinti uždarytą skirtuką
        why: Tinka. Naršyklė jį prisimena – užtenka trijų klavišų.
        good: true
  - title: Uždarykite naują skirtuką
    kind: do
    open: https://lt.wikipedia.org
    text: Paspauskite **Atidaryti lt.wikipedia.org** – Vikipedija atsidarys naujame skirtuke. Uždarykite ją kryželiu jos skirtuke (1). Vėl matysite šią pamoką.
    image:
      src: media/shared/browser/reopen-close.svg
      alt: 'Naršyklės langas su dviem skirtukais. 1 – antrojo skirtuko, su gaubliu, dešinėje apibrėžtas kryželis.'
    tip: Kryželio nematote? Užveskite pelės žymeklį ant skirtuko – kryželis atsiras.
  - title: Grąžinkite jį
    kind: do
    only: [windows, chromebook]
    away: none
    text: Laikydami nuspaustus Ctrl ir Shift, paspauskite T (1) – Vikipedija grįš. Tada spustelėkite šios pamokos skirtuką.
    image:
      src: media/shared/browser/reopen-keys-windows.svg
      alt: 'Klaviatūra. 1 – apibrėžti trys klavišai: apatinis kairėje, virš jo esantis su rodykle aukštyn ir klavišas su raide T.'
    tip: Neveikia? Neatleiskite Ctrl ir Shift, kol nepaspausite T.
  - title: Grąžinkite jį
    kind: do
    only: [mac]
    away: none
    text: Laikydami nuspaustus Cmd ir Shift, paspauskite T (1) – Vikipedija grįš. Tada spustelėkite šios pamokos skirtuką.
    image:
      src: media/shared/browser/reopen-keys-mac.svg
      alt: 'Klaviatūra. 1 – apibrėžti trys klavišai: apačioje su keturlapiu ženklu, kairėje su rodykle aukštyn ir su raide T.'
    tip: Neveikia? Neatleiskite Cmd ir Shift, kol nepaspausite T.
  - title: Dabar – jūsų svetainė
    kind: do
    away: true
    text: Naujame skirtuke atidarykite svetainę, kurią lankote dažnai, – naujienas ar orus. Uždarykite ją ir grąžinkite tais pačiais klavišais – ji grįš į savo vietą (1).
    image:
      src: media/shared/browser/reopen-own.svg
      alt: 'Naršyklės langas su trimis skirtukais. 1 – apibrėžtas paskutinis skirtukas, grįžęs į savo vietą.'
    tip: Uždarėte kelis? Spauskite klavišus dar kartą – grįš ir prieš tai uždarytas.
---
Puslapį uždarėte seniau? Jis – naršyklės istorijoje. Naršyklėje „Chrome“ paspauskite tris taškus viršuje dešinėje, tada **Istorija** ir dar kartą **Istorija**.
