---
# Kasdienė pamoka: prieš eidami pažiūrėkite vietos darbo laiką žemėlapyje ir, jei abejojate, paskambinkite. Ne mokinio tekstas.
# Kodėl ši pamoka: kelionė iki uždarytos vaistinės ar pašto – sugaištas laikas; žemėlapio programa rodo, ar dabar
# atidaryta, visos savaitės laiką ir skambinimo mygtuką, prisijungti nereikia. 39 pamoka (kelias) ir 101 (skambinti
# iš puslapio) – kaimynės.
# Faktai (2026-12-26):
# - „iPhone“, „Žemėlapiai“: „Bakstelėkite paieškos lauką“, tada įveskite žodį, pvz., „žaidimų aikštelės“, ir
#   pasirinkite „Ieškoti netoliese“ („Apple“ lt vadovas, https://support.apple.com/lt-lt/guide/iphone/iphbaf51b2c0/ios);
#   vietos kortelėje „slinkite žemyn“ – adresas, telefono numeris, svetainė, atsiliepimai
#   (https://support.apple.com/lt-lt/guide/iphone/iph8c9c2528b/ios).
# - „Android“, „Google Žemėlapiai“: paieška viršuje, kaip 39 pamokoje (support.google.com/maps/answer/144339?hl=lt).
#   Darbo laiką vietos kortelėje įrašo savininkas („Google“ verslo profilio pagalba lt, answer/2721884: klientai
#   mato „jūsų darbo valandas“, paieška rodo „dabar dirbančius“).
# - Būsenos žodžių („Atidaryta“, „Uždaryta“) ir skambinimo mygtuko užrašo lietuviškose pagalbos puslapiuose nėra,
#   todėl tekstas sako, kad eilutėje parašyta, ar vieta dirba, ir moko laiko šalia (kada užsidarys ar atsidarys);
#   spalva (žalia, raudona, oranžinė – netrukus užsidarys) – tik pagalba, ne vienintelis ženklas. Ragelio ženklas, o ne
#   žodžiai. Kai kas nors patikrins tikrame telefone ir unverified: dings, žingsnyje verta įvardyti patį žodį.
# - Praktika be skambučio: mokinys tik randa ragelio mygtuką, kad niekam be reikalo neskambintų.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/hours/).
id: 117-opening-hours
status: published
order: 357
group: life
reviewed: 2026-12-26
unverified: "Būsenos eilutė ir skambinimo mygtukas aprašyti pagal spalvą ir ženklą; abiejų programų lietuviškų užrašų tikrame ekrane niekas nematė"
title: Pažiūrėkite darbo laiką prieš eidami
summary: Ar vaistinė dar dirba? Žemėlapis telefone parodys darbo laiką, o vienu mygtuku galėsite ten paskambinti.
minutes: 3
recipe: how-to
level: everyday
teaches: [opening-hours]
uses: [type-text, find-way]
skills: {opening-hours: Pažiūrėti vietos darbo laiką}
platforms: [android, iphone]
short:
  - Atidarykite žemėlapių programėlę ir paieškoje parašykite, ko ieškote, pavyzdžiui, „vaistinė“.
  - Sąraše paspauskite vietą, kuri jums tinka.
  - Žalias žodis po pavadinimu reiškia, kad vieta dabar dirba, raudonas – kad ne. Šalia parašyta, kada užsidarys ar atsidarys.
  - Paspauskite tą eilutę – pamatysite visos savaitės darbo laiką. Abejojate? Paspauskite ragelį ir paskambinkite.
steps:
  - title: Sekmadienį prireikė vaistinės
    kind: read
    text: Šalia namų yra kelios vaistinės. Kuri iš jų dirba sekmadienį?
    compare:
      - text: Eiti ir pažiūrėti
        why: Galite rasti užrakintas duris, ir teks eiti toliau.
        good: false
      - text: Paklausti kaimyno
        why: Jis gali nežinoti arba prisiminti seną darbo laiką.
        good: false
      - text: Pažiūrėti telefono žemėlapyje
        why: Tinka. Matysite, kuri dirba dabar, ir galėsite paskambinti.
        good: true
  - title: Raskite vietą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Google Žemėlapiai“. Viršuje paspauskite paieškos laukelį (1) ir parašykite „vaistinė“. Sąraše paspauskite netoliese esančią vaistinę (2).
    image:
      src: media/shared/hours/hours-search-android.svg
      alt: 'Du telefonai. 1 – žemėlapio viršuje apibrėžtas paieškos laukelis. 2 – rezultatų sąraše apibrėžta pirma vieta su raudonu smeigtuku.'
    tip: Žemėlapis vaistinių nerado? Parašykite kitą vietą, pavyzdžiui, „parduotuvė“.
  - title: Raskite vietą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Žemėlapiai“. Ekrano apačioje paspauskite paieškos laukelį (1) ir parašykite „vaistinė“. Sąraše paspauskite netoliese esančią vaistinę (2).
    image:
      src: media/shared/hours/hours-search-iphone.svg
      alt: 'Du telefonai. 1 – žemėlapio apačioje, ištraukiamoje juostoje, apibrėžtas paieškos laukelis. 2 – juostai pakilus, virš žemėlapio – rezultatų sąrašas, jame apibrėžta pirma vieta su raudonu ženklu.'
    tip: Žemėlapis vaistinių nerado? Parašykite kitą vietą, pavyzdžiui, „parduotuvė“.
  - title: Pažiūrėkite darbo laiką
    kind: do
    away: true
    text: Po vietos pavadinimu parašyta, ar ji dabar dirba (1). Žalias žodis – dirba, raudonas – ne, oranžinis – netrukus užsidarys. Šalia parašyta, kada užsidarys ar atsidarys. Paspauskite tą eilutę – atsiras visos savaitės darbo laikas (2).
    image:
      src: media/shared/hours/hours-card.svg
      alt: 'Du telefonai. 1 – šalia pirmo telefono padidintas vietos kortelės viršus: po pavadinimu apibrėžta eilutė – žalias žodis ir pilkas laikas. 2 – antrame telefone atsidariusiame sąraše apibrėžtos septynios eilutės, šiandienos eilutė ryškesnė.'
    tip: Eilutė neatsidaro? Kortelę patraukite aukštyn ir ieškokite laikrodžio ženklo.
  - title: Raskite skambinimo mygtuką
    kind: do
    away: true
    text: Toje pačioje kortelėje raskite mygtuką su rageliu (1). Dabar spausti nereikia – prireikus juo paskambinsite į tą vietą.
    image:
      src: media/shared/hours/hours-call.svg
      alt: 'Telefonas su vietos kortele. 1 – šalia mėlyno maršruto mygtuko apibrėžtas apskritas mygtukas su rageliu.'
    tip: Ragelio nėra? Kortelėje slinkite žemyn – ten bus telefono numeris.
---
Darbo laiką žemėlapyje įrašo pati vaistinė ar parduotuvė, ir per šventes jis kartais lieka nepakeistas. Švenčių dieną ar prieš tolimą kelionę geriau paskambinkite.
