---
# Pamoka: laiškas daugeliui gavėjų, jų adresai – laukelyje „Bcc“. Ne mokinio tekstas.
# Kodėl ši pamoka: bendruomenės, tėvų komiteto ar meistro klientų laiškas su visais adresais laukelyje „Kam“
#   parodo kiekvieno adresą visiems ir kviečia atsakyti visiems. „Bcc“ adresus paslepia.
# Faktai („Gmail“ pagalba, „El. laiškų siuntimas ir siuntimo atšaukimas“, skaityta 2026-12-27):
# - Kompiuteryje, lietuviškai: „Viršuje kairėje spustelėkite Sukurti“; „Lauke „Kam“ pridėkite gavėjų“, taip pat
#   laukuose „Cc (kopija)“ ir „Bcc (nematomoji kopija)“; „Pranešimo apačioje spustelėkite Siųsti“
#   (https://support.google.com/mail/answer/2819488?hl=lt).
# - „Android“, angliškai: „In the „To“ field, add recipients. You can also add recipients in the „Cc“ and „Bcc“ fields“
#   (ta pati pagalba). „Sukurti“ telefone – apačioje dešinėje (51 pamoka), „Siųsti“ – rodyklė viršuje (116 pamoka).
# - Rodyklė laukelio „Kam“ gale, kuri parodo „Cc“ ir „Bcc“, pagalboje neaprašyta: žr. unverified.
# - „Atsakyti visiems“ siunčia „siuntėjui ir visiems eilutėse „Kam:“ ir „Cc (kopija)““ (116 pamoka), todėl
#   paslėptų gavėjų jis nepasiekia.
# - „Kam“, „Cc“ ir kitų laukelių pavadinimus tekstas rašo kabutėse, ne paryškintus, kaip 51 ir 116 pamokos.
# Paveikslėliai – piešiniai be žodžių (media/shared/bcc/).
id: 262-email-bcc
status: published
unverified: "rodyklė žemyn laukelio „Kam“ gale „Gmail“ programėlėje tikrame telefone nematyta; pagalba sako tik, kad gavėjus galima įrašyti ir į „Cc“ ir „Bcc“"
order: 531
group: talk
reviewed: 2026-12-27
title: 'Laiškas daugeliui žmonių: adresus rašykite į „Bcc“'
summary: Laukelio „Kam“ adresus mato visi gavėjai. Į „Bcc“ įrašyti adresai lieka paslėpti – kiekvienas mato tik savo.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-bcc]
uses: [email-address]
skills: {email-bcc: Siųsti laišką daugeliui žmonių paslėpus jų adresus}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Rašydami laišką daugeliui žmonių, jų adresus įrašykite ne į laukelį „Kam“, o į „Bcc“.
  - „Gmail“ programėlėje laukelio „Kam“ gale paspauskite rodyklę žemyn – atsiras „Cc“ ir „Bcc“.
  - Kompiuteryje laukelio „Kam“ gale spustelėkite **Bcc**.
  - Kiekvienas gavėjas matys tik savo ir jūsų adresą, o jo atsakymas visiems pasieks tik jus.
open: {url: https://mail.google.com, name: Gmail}
steps:
  - title: Kodėl ne „Kam“
    kind: read
    text: Laukelių „Kam“ ir „Cc“ adresus mato kiekvienas gavėjas. Taip svetimi žmonės sužino vieni kitų adresus, o paspaudus „Atsakyti visiems“, laiškas nueina visiems. Štai tas pats kvietimas 40 kaimynų.
    compare:
      - text: Visi 40 adresų – laukelyje „Kam“
        why: Kiekvienas mato visus adresus. Vieno kaimyno atsakymas visiems nueina 40 žmonių.
        good: false
      - text: Visi 40 adresų – laukelyje „Bcc“
        why: Kiekvienas mato tik savo adresą, o atsakymai ateina tik jums.
        good: true
  - title: Atidarykite laukelį „Bcc“
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite „Gmail“ ir apačioje dešinėje paspauskite **Sukurti** (1). Laukelio „Kam“ gale paspauskite rodyklę žemyn (2) – atsiras laukeliai „Cc“ ir „Bcc“.
    image:
      src: media/shared/bcc/phone-open.svg
      alt: 'Du telefonai. 1 – kairėje, laiškų sąraše, apačioje dešinėje apibrėžtas mygtukas su pieštuku. Dešinėje – naujas laiškas. 2 – eilutės „Kam“ gale apibrėžta rodyklė žemyn.'
      marked: [Sukurti]
    tip: Naudojatės kitu el. paštu? Laukelio „Bcc“ ieškokite šalia laukelio „Kam“.
  - title: Įrašykite adresus ir siųskite
    kind: do
    only: [android, iphone]
    away: true
    text: Gavėjų adresus įrašykite laukelyje „Bcc“ (1). Laukelyje „Kam“ įrašykite savo adresą arba palikite jį tuščią. Parašykite laišką ir viršuje paspauskite **Siųsti** (2).
    image:
      src: media/shared/bcc/phone-bcc.svg
      alt: 'Telefone – naujas laiškas, eilutėje „Kam“ – vienas adresas. 1 – apibrėžta eilutė „Bcc“ su trimis adresais. 2 – viršuje apibrėžta siuntimo rodyklė.'
      marked: [Siųsti]
    tip: Išsiųstame laiške „Gmail“ jums rodo visus adresus. Gavėjai jų nemato.
  - title: Atidarykite laukelį „Bcc“
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: |
      Kompiuteryje, „Gmail“ svetainėje, laukelį „Bcc“ atidarysite vienu spustelėjimu.
    there: Ten spustelėkite **Sukurti** (1), tada laukelio „Kam“ gale – **Bcc** (2).
    image:
      src: media/shared/bcc/computer.svg
      alt: '„Gmail“ kompiuterio ekrane. 1 – kairėje viršuje apibrėžtas mygtukas su pieštuku. Dešinėje apačioje – naujo laiško langas. 2 – eilutės „Kam“ gale apibrėžta antroji trumpa nuoroda.'
      marked: [Sukurti, Bcc]
    tip: Naudojatės kitu el. paštu? Laukelio „Bcc“ ieškokite šalia laukelio „Kam“.
  - title: Įrašykite adresus ir siųskite
    kind: do
    only: [windows, mac, chromebook]
    text: Gavėjų adresus įrašykite laukelyje „Bcc“ (1). Laukelyje „Kam“ įrašykite savo adresą arba palikite jį tuščią. Parašykite laišką ir spustelėkite **Siųsti** (2).
    image:
      src: media/shared/bcc/computer-send.svg
      alt: '„Gmail“ kompiuterio ekrane – naujo laiško langas. 1 – apibrėžta eilutė „Bcc“ su trimis adresais. 2 – apačioje kairėje apibrėžtas mėlynas siuntimo mygtukas.'
      marked: [Siųsti]
    tip: Išsiųstame laiške „Gmail“ jums rodo visus adresus. Gavėjai jų nemato.
---
Taip elkitės ir siųsdami klientams naujas kainas ar kvietimą visai bendruomenei – kiekvieno žmogaus adresas yra jo paties reikalas. Kai gavėjai turi matyti vieni kitus ir kalbėtis tarpusavyje, pavyzdžiui, darbo grupėje, rašykite juos į „Kam“.
