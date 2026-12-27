---
# Naršyklės pamoka: padidinti svetainės puslapį kompiuteryje (mastelis). Ne mokinio tekstas.
# Kodėl ši pamoka: nešiojamojo kompiuterio ekrane svetainių raidės dažnai per mažos, o žmonės prisikiša prie ekrano
# ar kopijuoja tekstą kitur. Naršyklė padidina visą puslapį dviem klavišais ir įsimena dydį kiekvienai svetainei.
# Faktai (2026-12-26):
# - „Chrome“: „Ctrl“ ir + padidina, „Ctrl“ ir – sumažina, „Ctrl“ + 0 grąžina numatytąjį dydį („Mac“ – ⌘);
#   „Ctrl“ + pelės ratukas aukštyn padidina (https://support.google.com/chrome/answer/157179?hl=lt).
# - „Chrome“ meniu: „Daugiau“ › „Keisti mastelį“ – „Artinti“ (+), „Tolinti“ (–). Mastelis išsaugomas kiekvienai
#   svetainei („Svetainės nustatymai“ › „Mastelio keitimo lygiai“), visiems puslapiams – „Nustatymai“ › „Išvaizda“ ›
#   „Puslapio mastelio keitimas“ (https://support.google.com/chrome/answer/96810?hl=lt). Tai – kūno tekste.
# - Tie patys klavišai veikia „Edge“, „Firefox“ ir „Safari“. Klavišai rašomi kaip docs/TRANSLATING.md („paspauskite
#   „Ctrl“ ir „+““), „Mac“ – „Cmd“, kaip 25 ir 31 pamokose. Dažniausia klaida – klavišai spaudžiami ne kartu, todėl
#   „Kartu paspauskite“, kaip 31 ir 89 pamokose. Pliusas – ant to paties klavišo kaip =, „Shift“ spausti nereikia:
#   tai – „Mac“ tip'e. Lietuviškame išdėstyme tas klavišas gali rašyti „ž“, todėl „Windows“ tip'e pirmas – pelės
#   ratukas, paskui skaičių klaviatūros pliusas: jie veikia bet kuriame išdėstyme (157179).
# - Pakeitus mastelį, „Chrome“ adreso eilutėje rodo didinamąjį stiklą: 3 žingsnio paveikslėlis. „Safari“ ir „Firefox“
#   jo nerodo, todėl tekstas sako „„Chrome“ adreso eilutėje“.
# - Mokinys bando šiame puslapyje (away: none): svetainė tikrinama ir su dvigubai didesniu tekstu.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/zoom/).
id: 94-zoom-page
status: published
order: 326
group: internet
reviewed: 2026-12-26
title: Padidinkite svetainę kompiuteryje
summary: Raidės svetainėje per mažos? Dviem klavišais padidinsite visą puslapį, o naršyklė tai įsimins.
minutes: 2
recipe: how-to
level: start
teaches: [zoom-page]
skills: {zoom-page: Padidinti puslapį naršyklėje}
platforms: [windows, mac, chromebook]
short:
  - Laikydami nuspaustą Ctrl, paspauskite „+“ – puslapis padidės. Paspauskite kelis kartus, kol skaityti bus patogu.
  - Per didelis? Laikydami nuspaustą Ctrl, paspauskite „−“ – puslapis sumažės, o paspaudę „0“ grąžinsite įprastą dydį.
  - „Mac“ kompiuteryje vietoj Ctrl – Cmd.
  - Naršyklė įsimins dydį – kitą kartą ši svetainė atsidarys tokio pat dydžio.
steps:
  - title: Kaip skaityti smulkias raides?
    kind: read
    text: |
      Raidės svetainėje per mažos, o skaityti reikia.
    compare:
      - text: Prisikišti arčiau ekrano
        why: Pavargs akys ir nugara, o raidės liks mažos.
        good: false
      - text: Nukopijuoti tekstą ir padidinti jį dokumente
        why: Ilgai, o paveikslėliai ir mygtukai liks maži.
        good: false
      - text: Padidinti puslapį naršyklėje
        why: Tinka. Padidės ir raidės, ir paveikslėliai, o naršyklė tai įsimins.
        good: true
  - title: Padidinkite šį puslapį
    kind: do
    only: [windows, chromebook]
    away: none
    text: Laikydami nuspaustą Ctrl, paspauskite „+“ (1) – šis puslapis padidės. Paspauskite dar kartą, kol skaityti bus patogu. Per didelis? Laikydami nuspaustą Ctrl, paspauskite „−“ (2).
    image:
      src: media/shared/zoom/zoom-keys-windows.svg
      alt: 'Klaviatūra. 1 – apibrėžti du klavišai: kairėje apačioje ir su pliusu viršutinės eilės gale. 2 – apibrėžtas klavišas su minusu šalia pliuso.'
    tip: Neveikia? Laikydami nuspaustą Ctrl, pasukite pelės ratuką aukštyn. Arba, laikydami nuspaustą Ctrl, paspauskite pliusą skaičių klaviatūroje dešinėje.
  - title: Padidinkite šį puslapį
    kind: do
    only: [mac]
    away: none
    text: Laikydami nuspaustą Cmd, paspauskite „+“ (1) – šis puslapis padidės. Paspauskite dar kartą, kol skaityti bus patogu. Per didelis? Laikydami nuspaustą Cmd, paspauskite „−“ (2).
    image:
      src: media/shared/zoom/zoom-keys-mac.svg
      alt: 'Klaviatūra. 1 – apibrėžti du klavišai: apačioje su keturlapiu ženklu ir su pliusu viršutinės eilės gale. 2 – apibrėžtas klavišas su minusu šalia pliuso.'
    tip: Neveikia? Pliusas – ant to paties klavišo kaip „=“.
  - title: Dabar – jūsų svetainė
    kind: do
    away: true
    text: Naujame skirtuke atidarykite svetainę, kurią skaitote dažnai – naujienas ar parduotuvę. Padidinkite ją tuo pačiu būdu. „Chrome“ adreso eilutėje atsiras didinamasis stiklas (1).
    image:
      src: media/shared/zoom/zoom-site.svg
      alt: 'Naršyklės langas su didelėmis raidėmis. 1 – adreso eilutės dešinėje apibrėžtas didinamasis stiklas su pliusu.'
    tip: Naršyklė įsimins šios svetainės dydį. Įprastą dydį grąžinsite, kai, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspausite „0“.
---
Norite, kad visos svetainės būtų didesnės? „Chrome“ nustatymuose atidarykite „Išvaizda“ ir prie „Puslapio mastelio keitimas“ pasirinkite didesnį skaičių. Telefone visas raides padidinsite nustatymuose (27 pamoka).
