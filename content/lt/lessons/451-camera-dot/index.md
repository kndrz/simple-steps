---
# Telefono pamoka: ekrano viršuje užsidegė žalias (ar „iPhone“ – oranžinis) taškelis – kuri programa naudoja kamerą ar
#   mikrofoną ir ar taip turi būti. Ne mokinio tekstas.
# Kodėl ši pamoka: taškelis išgąsdina („mane kažkas stebi?“), nors dažniausiai tai tiesiog atidaryta kamera, vaizdo
#   skambutis ar paieška balsu. Kaimynės: 156 (programėlių leidimai), 04 (sukčiai).
# Faktai (skaityta 2026-12-28):
# - „Android“ pagalba 13532937 (lietuviškai): „Kai programos naudoja vaizdo kamerą arba mikrofoną, viršutiniame
#   dešiniajame ekrano kampe rodomas žalias indikatorius.“ Perbraukus žemyn ir palietus indikatorių matyti, kuri
#   programa ar paslauga juos naudoja; palietus dar kartą – leidimų valdymas. Kai kurie veiksmai – tik nuo „Android 12“.
# - „Samsung“ (lietuviškai, „Ką reiškia žalias taškelis ekrano viršuje“): „Atidarykite pranešimų juostą ir bakstelėkite
#   žalią taškelį.“
# - „Apple“ „iPhone“ naudotojo vadovas iph168c4bbd5 (lietuviškai): žalias indikatorius – kai programa naudoja kamerą
#   (ir kai kamerą su mikrofonu); oranžinis – kai mikrofoną be kameros; „jei programa neseniai naudojo bet kurį iš jų,
#   „Valdymo centras“ viršuje parodomas apie tai informuojantis pranešimas“. Valdymo centras atsidaro perbraukus žemyn
#   nuo viršutinio dešiniojo kampo, „iPhone“ su apvaliu mygtuku po ekranu – aukštyn nuo apatinio krašto (437 pamoka).
# Paveikslėliai – piešiniai be žodžių (media/shared/camdot/).
id: 451-camera-dot
status: published
unverified: "senesniuose „Android“ telefonuose taškelio gali nebūti; ekranai nupiešti pagal pagalbą"
order: 720
group: safe
reviewed: 2026-12-28
title: Ekrano viršuje žalias taškelis? Pažiūrėkite, kas naudoja kamerą
summary: Telefono ekrano viršuje užsidegė žalias ar oranžinis taškelis? Taip telefonas praneša, kad kuri nors programėlė naudoja kamerą ar mikrofoną. Pažiūrėsite, kuri – ir ar taip turi būti.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [camera-dot]
skills: {camera-dot: Atpažinti kameros ir mikrofono taškelį}
platforms: [android, iphone]
short:
  - Žalias taškelis ekrano viršuje reiškia, kad kuri nors programėlė dabar naudoja kamerą ar mikrofoną. „iPhone“ telefone oranžinis taškelis rodo, kad naudojamas tik mikrofonas.
  - Fotografuojate, kalbate vaizdo skambučiu ar ieškote balsu? Tada taip ir turi būti.
  - 'Kuri programėlė? „Android“ telefone perbraukite žemyn nuo ekrano viršaus ir paspauskite žalią ženklą. „iPhone“ telefone atidarykite valdymo centrą: programėlės pavadinimas bus viršuje.'
  - Programėlės neatpažįstate? Atimkite iš jos leidimą naudoti kamerą ir mikrofoną.
steps:
  - title: Kaip tai atrodo
    kind: read
    only: [android]
    text: Viršutiniame dešiniajame ekrano kampe pasirodo žalias ženklas su kamera ar mikrofonu, o po kelių sekundžių lieka tik žalias taškelis (1). Taip telefonas praneša, kad kuri nors programėlė dabar naudoja kamerą ar mikrofoną.
    image:
      src: media/shared/camdot/seen-android.svg
      alt: 'Dvi telefono ekrano viršutinės juostos su laikrodžiu ir ryšio ženklais. 1 – abiejose apibrėžtas žalias ženklas prie ryšio stulpelių: viršutinėje – pailgas su kamera, apatinėje – mažas taškelis.'
  - title: Kaip tai atrodo
    kind: read
    only: [iphone]
    text: Ekrano viršuje, šalia ryšio stulpelių, užsidega taškelis. Žalias (1) reiškia, kad kuri nors programėlė naudoja kamerą. Oranžinis (2) – kad naudoja mikrofoną.
    image:
      src: media/shared/camdot/seen-iphone.svg
      alt: 'Dvi „iPhone“ ekrano viršutinės juostos su laikrodžiu ir ryšio ženklais. 1 – viršutinėje apibrėžtas žalias taškelis. 2 – apatinėje toje pačioje vietoje apibrėžtas oranžinis taškelis.'
  - title: Taškelis dega be priežasties?
    kind: read
    text: Taškelis užsidegė, nors nieko nefotografuojate ir su niekuo nekalbate. Ką daryti?
    compare:
      - text: Ištrinti visas programėles
        why: Nereikia. Užtenka rasti tą vieną ir atimti iš jos leidimą.
        good: false
      - text: Pažiūrėti, kuri programėlė jį įjungė
        why: Tinka. Tada žinosite, ar tai jūsų paleista programėlė, ar ją reikia sustabdyti.
        good: true
  - title: Pažiūrėkite, kuri programėlė
    kind: do
    away: true
    only: [android]
    text: Perbraukite žemyn nuo pat ekrano viršaus ir paspauskite žalią ženklą su kamera ar mikrofonu (1). Atsidarys nedidelis langas – jame matysite, kuri programėlė naudoja kamerą ar mikrofoną (2).
    image:
      src: media/shared/camdot/which-android.svg
      alt: 'Du telefonai. 1 – atitrauktoje viršutinėje juostoje apibrėžtas žalias ženklas su kamera, šalia – rodyklė žemyn. 2 – kitame ekrane apibrėžta nedidelio lango eilutė su kameros ženklu ir programėlės pavadinimu.'
    tip: Paspaudę programėlės eilutę, atidarysite jos leidimus – ten galėsite uždrausti jai naudoti kamerą ar mikrofoną.
  - title: Pažiūrėkite, kuri programėlė
    kind: do
    away: true
    only: [iphone]
    text: Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1) – atsidarys valdymo centras. Jo viršuje bus parašyta, kuri programėlė naudoja ar ką tik naudojo kamerą ar mikrofoną (2).
    image:
      src: media/shared/camdot/which-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – viršutiniame dešiniajame kampe apibrėžta rodyklė žemyn. 2 – valdymo centro viršuje apibrėžtas užrašas su žaliu taškeliu.'
    tip: Po ekranu yra apvalus mygtukas? Tada valdymo centras atsidaro perbraukus aukštyn nuo apatinio ekrano krašto.
---
Programėlės neatpažįstate ar ji neturėtų jūsų matyti ir girdėti? [Atimkite iš jos leidimą](lesson:156-app-permissions).
