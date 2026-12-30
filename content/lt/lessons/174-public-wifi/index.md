---
# Telefono pamoka: nemokamas „Wi-Fi“ kavinėje, ligoninėje ar autobuse ir jo prisijungimo puslapis. Ne mokinio tekstas.
# Kodėl ši pamoka: viešas tinklas atidaro prisijungimo puslapį (sutikti su taisyklėmis, kartais telefono numeris ar SMS kodas);
# žmonės nesupranta, kodėl „internetas neveikia“, arba tokiame puslapyje įveda kortelės duomenis. 37 pamoka (prisijungti
# prie „Wi-Fi“) – greta.
# Faktai (skaityta 2026-12-26):
# - Apple 102554 „Use captive Wi-Fi networks on your iPhone or iPad“: paspaudus tinklą atsiranda prisijungimo langas; gali
#   prašyti vardo ir slaptažodžio, el. pašto ar sutikti su taisyklėmis; neatsirado – ⓘ prie tinklo, tada „Join Network“.
# - „Android“: prie tokio tinklo rodomas pranešimas prisijungti prie tinklo; paspaudus atsidaro puslapis.
# - FTC „Are public Wi-Fi networks safe?“: kadangi beveik visos svetainės ir programėlės duomenis šifruoja, viešas tinklas
#   paprastai saugus; pavojus – sukčių svetainės.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/public-wifi/).
unverified: "„Android“ pranešimo apie prisijungimą prie tinklo žodžių ir lietuviško „iPhone“ mygtuko „Join Network“ niekas nematė tikrame telefone"
id: 174-public-wifi
status: published
order: 414
group: device
reviewed: 2026-12-26
title: Nemokamas „Wi-Fi“ kavinėje ar ligoninėje
summary: Prisijungėte prie nemokamo „Wi-Fi“, o internetas neveikia? Atsidarys tinklo puslapis – sutikite su taisyklėmis. Kortelės ten nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [public-wifi]
uses: [connect-wifi]
skills: {public-wifi: Prisijungti prie viešo „Wi-Fi“}
platforms: [android, iphone]
short:
  - Tinklo pavadinimo paklauskite darbuotojų.
  - „Wi-Fi“ sąraše paspauskite to tinklo pavadinimą.
  - Atsidarys tinklo puslapis – pažymėkite, kad sutinkate, ir paspauskite mygtuką.
  - Nemokamam tinklui kortelės nereikia. Jos prašoma? Uždarykite puslapį.
steps:
  - title: Kurį tinklą rinktis
    kind: read
    text: |
      Sąraše gali būti keli panašūs tinklai. Tinklo pavadinimo paklauskite darbuotojų arba raskite jį ant lentelės. Viešas tinklas dažnai būna be spynelės (1).
    image:
      src: media/shared/public-wifi/public-list.svg
      alt: 'Telefono „Wi-Fi“ sąrašas: keturi tinklai, trys su spynele. 1 – apibrėžtas tinklas be spynelės.'
  - title: Prisijunkite prie tinklo
    kind: do
    away: true
    text: „Wi-Fi“ sąraše paspauskite darbuotojų pasakytą pavadinimą (1).
    image:
      src: media/shared/public-wifi/public-list.svg
      alt: 'Telefono „Wi-Fi“ sąrašas: keturi tinklai, trys su spynele. 1 – apibrėžtas tinklas be spynelės.'
    tip: Tinklas su spynele? Slaptažodžio paklauskite darbuotojų.
  - title: Sutikite su taisyklėmis
    kind: do
    away: true
    sensitive: true
    text: Atsidarys tinklo puslapis. Pažymėkite langelį (1) ir paspauskite mygtuką (2). Neatsidarė? „Android“ telefone braukite žemyn nuo ekrano viršaus ir paspauskite pranešimą apie tinklą. „iPhone“ telefone paspauskite ⓘ prie tinklo ir prisijungimo eilutę.
    image:
      src: media/shared/public-wifi/public-portal.svg
      alt: 'Telefone – tinklo puslapis su „Wi-Fi“ ženklu. 1 – apibrėžtas tuščias langelis. 2 – apibrėžtas mėlynas mygtukas po juo.'
    tip: Prašoma telefono numerio? Įrašykite – kodą atsiųs SMS žinute.
  - title: Puslapyje prašoma kortelės?
    kind: read
    text: |
      Tinklo puslapyje prašoma kortelės duomenų – „patvirtinti“.
    compare:
      - text: Įrašyti kortelės duomenis – juk tik patvirtinimas
        why: Kortelės nereikia. Taip duomenis renka sukčiai.
        good: false
      - text: Uždaryti puslapį ir paklausti darbuotojų
        why: Tinka. Jie pasakys, ar tinklas tikras.
        good: true
---
Prisijungę naudokitės internetu kaip įprastai: beveik visos svetainės ir programėlės duomenis šifruoja, todėl toks tinklas paprastai saugus. Išeidami galite liepti telefonui tinklą pamiršti – tada jis pats prie jo nebeprisijungs.
