---
# Saugumo pamoka: telefonas prie nuotraukos įrašo vietą, kur ji padaryta. Kaip tai pamatyti ir išjungti („Android“,
#   „iPhone“). Ne mokinio tekstas.
# Kodėl ši pamoka: nuotrauka, nusiųsta el. paštu ar kaip failas, gali parodyti gavėjui, kur ji daryta, pavyzdžiui,
#   namų adresą. 156 pamoka moko leidimų apskritai, ši – vienos dažnos vietos.
# Faktai (skaityta 2026-12-28):
# - „Google“ nuotraukų pagalba 9921876 (lietuviškai): vietą įrašo fotoaparatas; jungiklis fotoaparato nustatymuose –
#   „Išsaugoti vietovę“ („Google“, „Motorola“), „Vietovių žymos“ („Samsung“), „Išsaugoti vietovės informaciją“
#   („Xiaomi“). Nuotraukos be vietos gali nepasirodyti žemėlapyje, paieškoje pagal vietą ir prisiminimuose.
# - Ta pati pagalba 6153599: fotoaparato įrašytos vietos „Google“ nuotraukose pašalinti negalima; atsisiųstoje ar el.
#   paštu nusiųstoje nuotraukoje vieta lieka.
# - „Apple“ „iPhone“ naudotojo vadovas iph3dd5f9be (iOS 27, lietuviškai): „Nustatymai“ › „Privatumas ir saugumas“ ›
#   „Vietos nustatymo paslaugos“, tada programėlė. Eilučių „Kamera“ ir „Niekada“ lietuviškai nepatikrinome.
# - Tas pats vadovas iphf28f17237: bendrinant nuotrauką kartu keliauja duomenys, pavyzdžiui, vieta.
# Paveikslėliai – piešiniai be žodžių (media/shared/photoloc/).
id: 391-photo-location
status: published
unverified: "kameros nustatymų vieta skiriasi pagal telefoną; „iPhone“ eilutės „Kamera“ ir „Niekada“ nupieštos pagal vadovą"
order: 660
group: safe
reviewed: 2026-12-28
title: Kad nuotraukos neišduotų, kur jas darėte
summary: Telefonas prie nuotraukos gali įrašyti vietą, kur ją darėte. Pažiūrėsite, ar taip yra, ir prireikus tai išjungsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [photo-location]
uses: [take-photo]
skills: {photo-location: Išjungti vietos įrašymą nuotraukose}
platforms: [android, iphone]
short:
  - Telefonas prie nuotraukos gali įrašyti vietą, kur ją darėte. Siunčiant nuotrauką el. paštu ar kaip failą, vieta nusiunčiama kartu.
  - Norėdami patikrinti, atidarykite nuotrauką ir perbraukite ją aukštyn. Matote žemėlapį? Vieta įrašyta.
  - „Android“ telefone kameros nustatymuose išjunkite jungiklį „Išsaugoti vietovę“.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“ › „Privatumas ir saugumas“ › „Vietos nustatymo paslaugos“ › „Kamera“ ir pasirinkite „Niekada“.
steps:
  - title: Nuotrauka žino, kur ją darėte
    kind: read
    text: Vietos nuotraukoje nematyti – ji įrašyta pačiame faile. Jums tai patogu, nes nuotraukas rasite žemėlapyje. Bet vietą gali pamatyti ir gavėjas, o namuose daryta nuotrauka parodo jūsų adresą.
    image:
      src: media/shared/photoloc/photo-map.svg
      alt: 'Du telefonai. Kairėje – atidaryta nuotrauka su kėde ir langu. Rodyklė veda į dešinįjį: po ta pačia nuotrauka – žemėlapis su raudona žyma.'
  - title: Patikrinkite nuotrauką
    kind: do
    away: true
    only: [android]
    text: Atidarykite „Google“ programėlę „Nuotraukos“, joje – bet kurią savo nuotrauką. Perbraukite ją aukštyn (1). Matote žemėlapį su žyma (2)? Vadinasi, vieta įrašyta.
    image:
      src: media/shared/photoloc/check-android.svg
      alt: 'Du telefonai. 1 – ant atidarytos nuotraukos apibrėžta rodyklė aukštyn. 2 – po nuotrauka atsiradusiame lange apibrėžtas žemėlapis su raudona žyma.'
    tip: Žemėlapio nėra? Šios nuotraukos vieta neįrašyta.
  - title: Išjunkite vietos įrašymą kameroje
    kind: do
    away: true
    only: [android]
    text: Atidarykite kamerą ir paspauskite nustatymų ženklą – dažniausiai krumpliaratį (1). Išjunkite jungiklį **Išsaugoti vietovę** (2).
    image:
      src: media/shared/photoloc/camera-android.svg
      alt: 'Du telefonai. 1 – kameros ekrano viršuje kairėje apibrėžtas krumpliaratis. 2 – nustatymų sąraše apibrėžta eilutė su žymos ženklu ir įjungtu jungikliu.'
      marked: [Išsaugoti vietovę]
    tip: „Samsung“ telefone jungiklis vadinasi „Vietovių žymos“, „Xiaomi“ – „Išsaugoti vietovės informaciją“.
  - title: Patikrinkite nuotrauką
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nuotraukos“, joje – bet kurią savo nuotrauką. Perbraukite ją aukštyn (1). Matote žemėlapį su žyma (2)? Vadinasi, vieta įrašyta.
    image:
      src: media/shared/photoloc/check-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – ant atidarytos nuotraukos apibrėžta rodyklė aukštyn. 2 – po nuotrauka atsiradusiame lange apibrėžtas žemėlapis su raudona žyma.'
    tip: Žemėlapio nėra? Šios nuotraukos vieta neįrašyta.
  - title: Neleiskite kamerai žinoti vietos
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Nustatymai“ › „Privatumas ir saugumas“ › „Vietos nustatymo paslaugos“. Paspauskite **Kamera** (1), tada **Niekada** (2).
    image:
      src: media/shared/photoloc/settings-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – programėlių sąraše apibrėžta eilutė su fotoaparato ženklu. 2 – kitame ekrane apibrėžta pirmoji eilutė su varnele.'
      marked: [Kamera, Niekada]
---
Išjungus įrašymą, vietos neturės tik naujos nuotraukos – senosios ją išlaikys. Naujų nuotraukų nerasite žemėlapyje ir paieškoje pagal vietą. Kurios dar programėlės žino, kur esate, pažiūrėkite [leidimų pamokoje](lesson:156-app-permissions).
