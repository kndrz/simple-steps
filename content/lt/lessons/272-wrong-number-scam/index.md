---
# Saugumo pamoka: nepažįstamasis rašo „per klaidą“, atsiprašo ir kalbina toliau – taip prasideda investavimo ir pažinčių
# sukčiavimas. Ne mokinio tekstas.
# Kodėl ši pamoka: atsakyti „jūs suklydote“ atrodo mandagu, bet būtent to sukčiai ir laukia.
# Faktai (skaityta 2026-12-27):
# - JAV FTC, „Why it's not rude to ignore 'hi, how are you?' text messages from strangers“ (2024-06-03,
#   https://www.consumer.ftc.gov/consumer-alerts/2024/05/why-its-not-rude-ignore-hi-how-are-you-text-messages-strangers):
#   atsakius sukčius „will probably apologize… and find a way to keep the conversation going to befriend you“, paskui
#   siūlo investuoti į kriptovaliutą; „Don't reply to text messages from unknown numbers“, ištrinti ir pranešti kaip
#   šlamštą, nespausti nuorodų; net trumpas atsakymas gali atnešti daugiau skambučių ir žinučių.
# - JAV FTC, „When are you free for coffee?“ (2024-08,
#   https://consumer.ftc.gov/consumer-alerts/2024/08/when-are-you-free-coffee-long-lost-friend-or-scammer-trying-get-you-respond):
#   ta pati gudrybė – žinutė lyg pažįstamam.
# - „Google Messages“ (pagalba lietuviškai, https://support.google.com/messages/answer/9061432?hl=lt): palaikyti pokalbį,
#   „Blokuoti“, „Pranešti apie šlamštą“, „Gerai“.
# - „iPhone“: pokalbio viršuje paspaudus numerį atsidaro adresato kortelė; „Blokuoti adresatą“ – žodis iš
#   docs/ui-labels.md (ContactsUI, aukštas patikimumas), tas pats kaip 43 pamokoje.
# Piešiniai be žodžių, bendri visoms kalboms (media/shared/wrongnumber/*.svg).
id: 272-wrong-number-scam
status: published
unverified: "„iPhone“ žinučių adresato kortelė ir „Google Messages“ langas nupiešti pagal pagalbos puslapius; tikrame telefone niekas nematė"
order: 541
group: safe
reviewed: 2026-12-27
title: Nepažįstamasis parašė per klaidą? Neatsakykite
summary: Iš nepažįstamo numerio jums rašo lyg seniai pažįstamam? Dažnai tai ne klaida, o sukčių jaukas.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [wrong-number-scam]
skills: {wrong-number-scam: Atpažinti sukčių žinutę „per klaidą“}
uses: [spot-scam]
platforms: [android, iphone]
short:
  - Iš nepažįstamo numerio rašo lyg pažįstamam, o paskui atsiprašo, kad suklydo? Neatsakykite.
  - Atsakę parodysite sukčiams, kad numeris veikia. Jie kalbins savaitėmis, o paskui pasiūlys „investuoti“.
  - Užblokuokite numerį. „Android“ telefone žinučių programėlėje palaikykite pirštą ant pokalbio ir paspauskite perbrauktą apskritimą.
  - „iPhone“ telefone pokalbio viršuje paspauskite numerį, tada **Blokuoti adresatą**.
steps:
  - title: Žinutė lyg pažįstamam
    kind: spot
    text: 'Iš nepažįstamo numerio rašo: „Labas, Rasa! Rytoj kava dar galioja?“ Trys ženklai: numeris be vardo (1), atsiprašymas ir kvietimas bendrauti toliau (2), graži nuotrauka (3).'
    image:
      src: media/shared/wrongnumber/wrong-chat.svg
      alt: 'Telefone pokalbis su nežinomu numeriu. 1 – viršuje apibrėžtas numeris vietoje vardo. 2 – apibrėžta antroji jo žinutė su besišypsančiu veiduku. 3 – apibrėžta maža šviesi nuotrauka šalia numerio.'
  - title: Ką darote?
    kind: read
    text: Tikrai suklydęs žmogus teisingą numerį susiras pats. Jums atsakyti nereikia.
    compare:
      - text: Mandagiai atrašyti, kad suklydo
        why: To sukčiai ir laukia. Jūsų numeris veikia – prasidės ilgas, malonus pokalbis, o po jo paprašys pinigų.
        good: false
      - text: Neatsakyti ir užblokuoti numerį
        why: Iš šio numerio jums daugiau neparašys, o jūsų laiko niekas negaišins.
        good: true
      - text: Paspausti atsiųstą nuorodą, kad sužinotumėte, kas rašo
        why: Niekada. Nuoroda gali vesti į sukčių puslapį.
        good: false
  - title: Užblokuokite numerį
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite žinučių programėlę ir palaikykite pirštą ant to pokalbio (1). Viršuje paspauskite perbrauktą apskritimą (2). Pažymėkite langelį **Pranešti apie šlamštą** (3) ir paspauskite **Gerai**.
    image:
      src: media/shared/wrongnumber/block-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžtas pokalbis su nežinomu numeriu. 2 – viršuje apibrėžtas perbrauktas apskritimas. 3 – atsidariusiame lange apibrėžtas pažymėtas langelis, po juo – mėlynas mygtukas.'
      marked: [Pranešti apie šlamštą]
      unmarked: {Gerai: later}
    tip: Perbraukto apskritimo nėra? Paspauskite tris taškus ir ieškokite užrašo „Blokuoti“. Taip blokuojama ir „WhatsApp“ ar „Viber“ programėlėse.
  - title: Užblokuokite numerį
    kind: do
    only: [iphone]
    away: true
    text: |
      Programėlėje **Žinutės** atidarykite tą pokalbį. Viršuje paspauskite numerį (1). Slinkite žemyn ir paspauskite raudoną užrašą **Blokuoti adresatą** (2), tada patvirtinkite.
    image:
      src: media/shared/wrongnumber/block-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pokalbio viršuje apibrėžtas numeris. 2 – atsidariusios kortelės apačioje apibrėžta raudona eilutė.'
      marked: [Blokuoti adresatą]
      unmarked: {Žinutės: earlier}
    tip: Parašė per „WhatsApp“ ar „Viber“? Ten taip pat paspauskite numerį pokalbio viršuje ir ieškokite užrašo „Blokuoti“.
---
Sukčiai rašo iš vis naujų numerių, todėl kitą kartą elkitės taip pat: neatsakykite ir užblokuokite. Jau susirašinėjate su tokiu „pažįstamu“, o jis kalba apie investicijas ar prašo pinigų? Perskaitykite pamoką [Draugas internete prašo pinigų? Sustokite](lesson:196-romance-scam).
