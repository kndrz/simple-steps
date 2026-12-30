---
# Interneto pamoka: „Google“ paieškoje patikrinti interneto greitį ir palyginti jį su sutartimi. Ne mokinio tekstas.
# Kodėl ši pamoka: vaizdo skambutis stringa ar filmas stoja, o žmonės iškart skambina tiekėjui ir nežino, ką
#   pasakyti; pusės minutės testas parodo skaičių ir padeda atskirti, ar kaltas tiekėjas, ar „Wi-Fi“ atstumas.
# Faktai (skaityta 2026-12-28): „Google“ paieškos pagalba „Test your internet speed“
#   (https://support.google.com/websearch/answer/6283840, lietuviško teksto nėra): ieškoti „internet speed test“,
#   paspausti „Run Speed Test“; testas trunka apie 30 sekundžių, už JAV ribų sunaudoja apie 4,4 MB duomenų; rodo
#   atsisiuntimo ir įkėlimo greitį (Mbps) ir delsą (ms); IP adresas perduodamas „Measurement Lab“. Mygtuko ir
#   rezultato sakinio lietuviškų žodžių nematėme (unverified), todėl žingsniai sako „mėlyną mygtuką“ ir „sakinį“.
#   Nuoroda atidaro paiešką „speed test“, kad nereikėtų nieko rašyti.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/speedtest/ (kortelė su mygtuku; rezultatas).
# Šalia: 210 (neveikia internetas), 84 (mobilieji duomenys), 37 („Wi-Fi“).
id: 368-speed-test
status: published
unverified: "Testo mygtuko ir sakinio po rezultatu lietuviškų žodžių niekas nematė"
order: 637
group: internet
reviewed: 2026-12-28
title: Lėtas internetas? Patikrinkite greitį prieš skambindami tiekėjui
summary: Vaizdo skambutis stringa, filmas stoja? Per pusę minutės sužinosite tikrą interneto greitį ir galėsite jį palyginti su sutartimi.
minutes: 3
recipe: how-to
level: everyday
teaches: [speed-test]
skills: {speed-test: Patikrinti interneto greitį}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Google“ paieškoje parašykite „speed test“.
  - Paspauskite mėlyną mygtuką ir palaukite apie 30 sekundžių.
  - Svarbiausias skaičius – atsisiuntimo greitis (Mbps). Palyginkite jį su sutartimi.
  - Lėta tik toli nuo modemo? Kaltas ne tiekėjas, o atstumas iki modemo.
steps:
  - title: Kas kaltas?
    kind: read
    text: Vaizdo skambutis stringa, filmas vis sustoja. Kaip sužinoti, kas kaltas – internetas, telefonas ar modemas?
    compare:
      - text: Iškart skambinti tiekėjui
        why: Tiekėjas paklaus, koks greitis, o jūs to nežinosite.
        good: false
      - text: Pirma patikrinti greitį
        why: Tinka. Per pusę minutės turėsite skaičių, kurį galėsite palyginti su sutartimi.
        good: true
  - title: Paleiskite testą
    kind: do
    open: {url: 'https://www.google.com/search?q=speed+test', name: Google}
    text: |
      „Google“ paieška su greičio testu atsidarys naujame skirtuke.
    there: Ten paspauskite mėlyną mygtuką (1) ir palaukite apie 30 sekundžių.
    image:
      src: media/shared/speedtest/start.svg
      alt: 'Padidinta paieškos rezultatų kortelė su spidometru. 1 – po spidometru apibrėžtas mėlynas mygtukas.'
    tip: Testo nėra? Paieškos laukelyje parašykite „speed test“ ir ieškokite dar kartą.
  - title: Perskaitykite rezultatą
    kind: do
    away: true
    text: Svarbiausias skaičius – atsisiuntimo greitis (1), matuojamas Mbps. Po spidometru parašyta, kam tokio greičio užtenka (2).
    image:
      src: media/shared/speedtest/result.svg
      alt: 'Padidinta kortelė su rezultatu. 1 – apibrėžtas pirmasis didelis skaičius. 2 – apačioje kairėje, po spidometru, apibrėžtas sakinys.'
    tip: Lėta tik per „Wi-Fi“? Atsistokite prie modemo ir patikrinkite dar kartą. Jei ten greitis geras, kaltas atstumas, o ne tiekėjas.
---
Greitis mažas ir prie modemo? Paleiskite modemą iš naujo, kaip rodo pamoka [„Neveikia internetas? Raskite, kur bėda“](lesson:210-internet-down). Nepadėjo? Skambinkite tiekėjui ir pasakykite, kokį greitį parodė testas.
