---
# Pamoka: nuotraukos siuntimas šalia esančiam telefonui – „Spartusis bendrinimas“ (Quick Share, „Android“) ir „AirDrop“
#   („iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: nuotraukos ar vaizdo įrašas žmogui šalia – per šventę, statybose, kelionėje – be pokalbių programėlės,
#   visa kokybe. Šalia – 102 (išsaugoti nuotrauką iš pokalbio), 149 (didelis vaizdo įrašas nuoroda), 263 (persiųsti).
# Faktai (skaityta 2026-12-27):
# - „Android“: atidarykite turinį, paspauskite „Bendrinti“, tada „Spartusis bendrinimas“ ir pasirinkite šalia esantį
#   įrenginį; gavėjas paspaudžia „Priimti“ arba „Atmesti“; „Kas gali bendrinti su jumis“ – „Jūsų įrenginiai“,
#   „Kontaktai“, „Visi dešimt minučių“ (po 10 minučių grįžta ankstesnis); plytelė „Spartusis bendrinimas“ –
#   sparčiuosiuose nustatymuose; „Android“ 6 ir naujesni („Google“ pagalba lietuviškai,
#   https://support.google.com/android/answer/9286773?hl=lt).
# - „Samsung“: bendrinimo ženklas (trys sujungti taškai) › „Quick Share“ › įrenginio pavadinimas; „Who can share with
#   you“ – „No one“, „Your devices“, „Contacts“, „Everyone (10 minutes only)“ („Samsung“ pagalba, ANS10007268).
# - „iPhone“: „Share“, tada „AirDrop“, paspausti žmogaus vardą; gavėjas paspaudžia „Accept“; „Everyone for 10 Minutes“
#   po 10 minučių grįžta į „Contacts Only“; valdymo centre palaikyti ryšio mygtukus, paspausti „AirDrop“ ir pasirinkti;
#   abu su „iOS“ 17 ar naujesne – galima priglausti telefonus („Apple“ pagalba, https://support.apple.com/en-au/119857).
# - „iPhone“ lietuviški užrašai („iOS“ 26.7.1, applelocalization.com, 2026-12-27): „Bendrinti“ (PhotosUIPrivate ·
#   PUPHOTOBROWSER_BUTTON_SHARE), „Priimti“ (AirDropUI · Accept), „Visi 10 minučių“ (AirDropSettings · Everyone for 10
#   Minutes), „Tik adresatai“ (ActionKit, Contacts Only).
# - Tarp „Android“ ir „iPhone“ taip dažniausiai nesiunčiama; tam – pokalbių programėlė.
# Paveikslėliai – piešiniai be žodžių (media/shared/nearby/).
id: 277-nearby-share
status: published
unverified: "„Android“ žodžiai paimti iš „Google“ pagalbos lietuviškai, „iPhone“ – iš „Apple“ lietuviškų užrašų („iOS“ 26.7.1); tikrame telefone ekranai nematyti"
order: 546
group: device
reviewed: 2026-12-27
title: Nusiųskite nuotrauką šalia esančiam telefonui
summary: Nuotraukas ar vaizdo įrašą šalia esančiam žmogui nusiųsite per kelias sekundes, o kokybė nenukentės – pokalbių programėlės nereikia. „Android“ telefone tam skirtas spartusis bendrinimas, „iPhone“ – „AirDrop“.
minutes: 3
recipe: how-to
level: everyday
teaches: [nearby-share]
skills: {nearby-share: Nusiųsti nuotrauką šalia esančiam telefonui}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite nuotrauką, paspauskite **Bendrinti**, tada **Spartusis bendrinimas**.
  - „iPhone“ telefone atidarykite nuotrauką, paspauskite **Bendrinti**, tada **„AirDrop“**.
  - Pasirinkite šalia esantį žmogų. Jo telefone reikia paspausti **Priimti**.
  - Jūsų telefonas jo telefono nemato? Tegul tas žmogus dešimčiai minučių leidžia visiems siųsti jam.
steps:
  - title: Atidarykite spartųjį bendrinimą
    kind: do
    only: [android]
    away: true
    text: Atidarykite nuotrauką ir paspauskite **Bendrinti** (1). Tada paspauskite **Spartusis bendrinimas** (2).
    image:
      src: media/shared/nearby/share-android.svg
      alt: 'Du telefonai. 1 – po nuotrauka kairėje apibrėžtas bendrinimo ženklas, trys sujungti taškai. 2 – atsidariusiame lange apibrėžtas mėlynas apskritimas su dviem rodyklėmis.'
      marked: [Bendrinti, Spartusis bendrinimas]
    tip: „Samsung“ telefone jis gali vadintis **Quick Share**.
  - title: Pasirinkite žmogų
    kind: do
    only: [android]
    away: true
    text: Paspauskite šalia esančio telefono pavadinimą (1). Tame telefone žmogus turi paspausti **Priimti** (2).
    image:
      src: media/shared/nearby/pick-android.svg
      alt: 'Du telefonai. 1 – šalia esančių telefonų eilėje apibrėžtas pirmasis. 2 – kitame telefone lange su nuotrauka apibrėžtas mėlynas mygtukas dešinėje.'
      marked: [Priimti]
    tip: Telefono sąraše nėra? Tegul tas žmogus jį atrakina ir laiko šalia jūsų.
  - title: Trumpam leiskite visiems siųsti jums
    kind: do
    only: [android]
    away: true
    text: Jums siunčia žmogus, kurio nėra jūsų kontaktuose? Perbraukite nuo ekrano viršaus žemyn ir paspauskite **Spartusis bendrinimas** (1). Pasirinkite **Visi dešimt minučių** (2).
    image:
      src: media/shared/nearby/receive-android.svg
      alt: 'Du telefonai. 1 – sparčiuosiuose nustatymuose apibrėžta plytelė su dviem rodyklėmis. 2 – kitame ekrane iš trijų pasirinkimų apibrėžtas paskutinis.'
      marked: [Spartusis bendrinimas, Visi dešimt minučių]
    tip: Po dešimties minučių telefonas pats grįš prie ankstesnio nustatymo.
  - title: Bendrinkite per „AirDrop“
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite nuotrauką ir apačioje kairėje paspauskite **Bendrinti** (1) – kvadratą su rodykle. Tada paspauskite **„AirDrop“** (2).
    image:
      src: media/shared/nearby/share-iphone.svg
      alt: 'Du telefonai. 1 – po nuotrauka kairėje apibrėžtas kvadratas su rodykle aukštyn. 2 – atsidariusiame lange apibrėžtas mėlynas ženklas su žiedais.'
      marked: [Bendrinti, „AirDrop“]
  - title: Pasirinkite žmogų
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite žmogaus nuotrauką ar vardą (1). Tas žmogus savo „iPhone“ telefone turi paspausti **Priimti** (2).
    image:
      src: media/shared/nearby/pick-iphone.svg
      alt: 'Du telefonai. 1 – šalia esančių žmonių eilėje apibrėžtas pirmasis. 2 – kitame telefone lange su nuotrauka apibrėžtas dešinysis mygtukas.'
      marked: [Priimti]
    tip: Abiejuose „iPhone“ telefonuose įdiegta „iOS“ 17 ar naujesnė? Galite tiesiog priglausti telefonus vieną prie kito.
  - title: Trumpam leiskite visiems siųsti jums
    kind: do
    only: [iphone]
    away: true
    text: Perbraukite žemyn nuo viršutinio dešiniojo kampo – atsidarys valdymo centras. Palaikykite pirštą ant ryšio mygtukų (1), paspauskite **„AirDrop“** (2) ir pasirinkite **Visi 10 minučių** (3).
    image:
      src: media/shared/nearby/receive-iphone.svg
      alt: 'Du telefonai. 1 – valdymo centre apibrėžti keturi ryšio mygtukai. 2 – išsiplėtusiame skydelyje apibrėžtas mygtukas su žiedais. 3 – meniu apibrėžta paskutinė eilutė.'
      marked: [„AirDrop“, Visi 10 minučių]
    tip: Po dešimties minučių telefonas pats grįš prie nustatymo „Tik adresatai“ – siųsti vėl galės tik jūsų kontaktai.
---
Taip galite siųsti ir vaizdo įrašus, dokumentus ar daug nuotraukų iš karto. Tarp „Android“ ir „iPhone“ telefonų taip siųsti dažniausiai nepavyks – tada nusiųskite pokalbių programėle.
