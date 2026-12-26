---
# Įrenginio pamoka: pažiūrėti, kuri programėlė sunaudojo daugiausia akumuliatoriaus. Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas senka greičiau nei anksčiau, ir žmogus nežino kodėl. Nustatymuose matyti sąrašas
# programėlių pagal sunaudotą energiją. Ekranas, žemėlapiai ir vaizdo įrašai daug naudoja – tai normalu; nenaudojama
# programėlė sąrašo viršuje – ženklas ją uždaryti (98 pamoka) arba pašalinti (33 pamoka). Šalia – 46 pamoka.
# Facts checked (2026-12-26):
# - „Android“ („Pixel“): „Palieskite Akumuliatorius ir tada Akumuliatoriaus energijos vartojimas.“ „Jei norite peržiūrėti
#   akumuliatoriaus energijos vartojimą pagal programą, palieskite Peržiūrėti pagal programas.“
#   (https://support.google.com/pixelphone/answer/6090599?hl=lt, skaityta 2026-12-26). Bendrame „Android“ puslapyje
#   (https://support.google.com/android/answer/7664692?hl=lt) šio kelio nėra – tik „Akumuliatorius“ ir tausojimas.
#   „Samsung“: „Nustatymai“ › „Įrenginio priežiūra“ › „Akumuliatorius“ (docs/ui-labels.md, Samsung lt 2026-06-15);
#   šiandien neperskaityta, todėl patarimas tik aprašo vietą.
# - „iPhone“ („iOS 26“): „Nustatymai“ › „Akumuliatorius“ › „Rodyti akumuliatoriaus naudojimo duomenis“; puslapyje –
#   skiltis „Kasdienis naudojimas“ ir 8 dienų diagrama („Apple“ lt „iPhone“ vadovas,
#   https://support.apple.com/lt-lt/guide/iphone/iphd453d043a/26/ios/26, skaityta 2026-12-26). Angliškai „View All
#   Battery Usage“, procentai per 8 dienas (https://support.apple.com/102432, skaityta 2026-12-26).
#   https://support.apple.com/101575 – apie akumuliatoriaus būklę, ne apie programėles. applelocalization.com
#   eilutės „Rodyti akumuliatoriaus naudojimo duomenis“ nerado (ieškota 2026-12-26).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/batteryuse/): „Android“ nustatymai su
# akumuliatoriaus eilute ir akumuliatoriaus puslapis su eilute po procentais; „iPhone“ nustatymai su akumuliatoriaus
# eilute ir puslapis su stulpelių diagrama ir mėlyna eilute po ja; programėlių sąrašas su procentais, viršutinė
# eilutė apibrėžta (bendras abiem telefonams); 1 klausimui – tas pats sąrašas be žymės, viršuje žemėlapiai.
id: 206-battery-use
status: published
order: 476
group: device
reviewed: 2026-12-26
unverified: "Eilučių vardai – iš „Google Pixel“ ir „Apple“ pagalbos; tikrame telefone, ypač „Samsung“, jų niekas nepatikrino"
title: Pažiūrėkite, kas naudoja akumuliatorių
summary: Telefonas senka greičiau nei anksčiau? Nustatymuose pamatysite, kuri programėlė sunaudojo daugiausia.
minutes: 3
recipe: how-to
level: everyday
teaches: [battery-use]
skills: {battery-use: "Pažiūrėti, kas naudoja akumuliatorių"}
uses: [switch-apps, free-space]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite **Nustatymai**, tada **Akumuliatorius** ir **Akumuliatoriaus energijos vartojimas**.
  - „iPhone“ telefone atidarykite **Nustatymai**, tada **Akumuliatorius** ir **Rodyti akumuliatoriaus naudojimo duomenis**.
  - Sąrašo viršuje – programėlė, kuri sunaudojo daugiausia.
  - Ekranas, žemėlapiai ar vaizdo įrašai viršuje – normalu. Programėlės nenaudojate? Uždarykite arba pašalinkite ją.
steps:
  - title: Kas sąrašo viršuje – ir ar tai gerai?
    kind: read
    text: |
      Daugiausia energijos naudoja ekranas ir programėlės, kuriomis naudojatės ilgai. Telefonas parodo, kuri sunaudojo daugiausia.
    compare:
      - text: Žemėlapiai po ilgos kelionės
        why: Normalu. Kelią rodant ekranas dega, o telefonas vis tikrina, kur esate.
        good: true
      - text: Vaizdo įrašai, kuriuos žiūrėjote vakare
        why: Normalu. Ekranas degė ilgai.
        good: true
      - text: Žaidimas, kurio seniai neatidarėte
        why: Keista. Matyt, jis veikia fone – uždarykite arba pašalinkite jį.
        good: false
  - title: Atidarykite akumuliatoriaus naudojimą
    kind: do
    only: [android]
    away: true
    text: Atidarykite **Nustatymai** ir paspauskite **Akumuliatorius** (1). Tada paspauskite **Akumuliatoriaus energijos vartojimas** (2).
    image:
      src: media/shared/batteryuse/use-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su akumuliatoriaus ženklu. 2 – akumuliatoriaus puslapyje po procentais apibrėžta eilutė su stulpelių ženklu.'
      marked: [Akumuliatorius, Akumuliatoriaus energijos vartojimas]
      unmarked: {Nustatymai: earlier}
    tip: Matote ne programėles? Paspauskite „Peržiūrėti pagal programas“. „Samsung“ telefone akumuliatorius yra skiltyje apie įrenginio priežiūrą.
  - title: Atidarykite akumuliatorių
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite **Nustatymai** ir paspauskite **Akumuliatorius** (1). Po diagrama paspauskite **Rodyti akumuliatoriaus naudojimo duomenis** (2).
    image:
      src: media/shared/batteryuse/use-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su akumuliatoriaus ženklu. 2 – akumuliatoriaus puslapyje po žalia stulpelių diagrama apibrėžta eilutė su mėlynu užrašu.'
      marked: [Akumuliatorius, Rodyti akumuliatoriaus naudojimo duomenis]
      unmarked: {Nustatymai: earlier}
    tip: Eilutės nematote? Paslinkite žemyn. Senesniame „iPhone“ programėlių sąrašas jau šiame puslapyje, po diagrama.
  - title: Pažiūrėkite, kas viršuje
    kind: do
    away: true
    text: Sąrašo viršuje – programėlė, kuri sunaudojo daugiausia (1). Jos nenaudojate? Uždarykite ją arba pašalinkite.
    image:
      src: media/shared/batteryuse/use-list.svg
      alt: 'Telefonas su programėlių sąrašu: prie kiekvienos – procentai, 38, 21, 14, 9, 5. 1 – apibrėžta viršutinė eilutė su žaidimo pulteliu ir 38 procentais.'
    tip: Skaičius šalia programėlės rodo, kiek procentų energijos ji sunaudojo. Sąrašo nematote? Paslinkite žemyn.
---
Kaip uždaryti programėlę, moko pamoka [„Pereikite į kitą atidarytą programėlę“](lesson:98-switch-apps), kaip pašalinti – [„Atlaisvinkite vietos telefono atmintyje“](lesson:33-free-space). Telefono reikia dar ilgai, o jis senka? Įjunkite [tausojimo režimą](lesson:46-battery-saver).
