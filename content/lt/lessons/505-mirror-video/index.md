---
# Pokalbių pamoka: vaizdo skambutyje mažas jūsų vaizdas rodomas kaip veidrodyje, todėl užrašas ant lapo jums atrodo
#   atvirkščias; kiti jį mato teisingai. Ne mokinio tekstas.
# Kodėl ši pamoka: per vaizdo skambutį rodydami dokumentą, receptą ar etiketę, žmonės mato raides atvirkščias ir
#   mano, kad taip mato ir kiti, todėl blaškosi arba nerodo lapo. Recipe understand: paaiškinimas, trys skaitymo žingsniai ir
#   vienas veiksmas. Šalia: 35 (vaizdo skambutis), 119 (susitikimas per nuorodą), 185 (skambutis visai šeimai).
# Faktai (skaityta 2026-12-28): „Microsoft Teams“ tinklaraštis „Turn off mirror my video in Microsoft Teams meetings“
#   (https://techcommunity.microsoft.com/t5/microsoft-teams-blog/turn-off-mirror-my-video-in-microsoft-teams-meetings-to-match/ba-p/3114332):
#   „By default, your video will look mirrored to you“, „Your video does not appear mirrored for other people in the
#   meeting“. „Webex“ pagalba „Turn off mirror view in your self-view video“ (https://help.webex.com/en-us/article/nf4dwou):
#   „Mirror view applies only to your self-view video. Your video isn’t broadcast to other meeting participants in
#   mirror view.“ „Google Meet“, „WhatsApp“, „Viber“ ir „Messenger“ pagalbos puslapiai to nemini, todėl pamoka sako
#   „dauguma programų“.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/mirror/ (yours, theirs, hold-computer, hold-phone) ir
#   paaiškinimo piešinys explain/mirror.svg; vienintelis užrašas juose – skaičiai 123.
id: 505-mirror-video
status: published
unverified: "„Google Meet“, „WhatsApp“, „Viber“ ir „Messenger“ pagalboje apie veidrodinį vaizdą neparašyta: patikrinta tik „Microsoft Teams“ ir „Webex“ pagalboje"
order: 774
group: talk
reviewed: 2026-12-28
title: Vaizdo skambutyje užrašas atrodo atvirkščias? Taip matote tik jūs
summary: Mažas jūsų vaizdas skambutyje rodomas kaip veidrodyje, todėl raidės ant lapo jums atrodo atvirkščios. Kiti jas mato teisingai, tad laikykite lapą taip, kaip skaitote.
minutes: 2
recipe: understand
level: everyday
teaches: [mirror-view]
uses: [video-call]
skills: {mirror-view: Parodyti lapą per vaizdo skambutį}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Mažas jūsų vaizdas skambutyje rodomas kaip veidrodyje.
  - Todėl užrašas ant lapo jums atrodo atvirkščias. Kiti jį mato teisingai.
  - Laikykite lapą taip, kaip skaitote, arti kameros.
  - Daug teksto? Nufotografuokite lapą ir nusiųskite nuotrauką žinute.
explain:
  image: media/shared/explain/mirror.svg
  alt: Kairėje – rankose laikomas lapas su skaičiais 123. Dešinėje – veidrodis, jame tas pats lapas, bet skaičiai atrodo atvirkščiai.
  lines:
    - Mažas jūsų vaizdas skambutyje – kaip veidrodis.
    - Veidrodyje užrašas atrodo atvirkščias, nors ant lapo jis teisingas.
    - Kiti žmonės skambutyje jus mato ne per veidrodį.
    - Todėl jiems užrašas atrodo teisingai.
steps:
  - title: Ką matote jūs
    kind: read
    text: Savo mažame vaizde (1) matote save kaip veidrodyje, todėl skaičiai ant lapo atrodo atvirkščiai.
    image:
      src: media/shared/mirror/yours.svg
      alt: 'Nešiojamasis kompiuteris, ekrane – vaizdo skambutis. 1 – apibrėžtas mažas jūsų vaizdas apačioje dešinėje. Dešinėje padidinta: jūs laikote lapą, skaičiai 123 atrodo atvirkščiai.'
  - title: Ką mato kiti
    kind: read
    text: Kitų ekrane tas pats lapas atrodo teisingai (1). Taip rodo dauguma vaizdo skambučių programų.
    image:
      src: media/shared/mirror/theirs.svg
      alt: 'Kito žmogaus telefonas per vaizdo skambutį. Visame ekrane – jūs su lapu rankose. 1 – apibrėžtas lapas, skaičiai 123 jame įskaitomi teisingai.'
  - title: Ką darote?
    kind: read
    text: Per vaizdo skambutį rodote receptą, o savo mažame vaizde matote raides atvirkščias. Ką darote?
    compare:
      - text: Lapo nerodau – kiti vis tiek neįskaitys
        why: Ne. Kiti raides mato teisingai, atvirkščios jos tik jūsų mažame vaizde.
        good: false
      - text: Laikau lapą taip, kaip jį skaitau
        why: Tinka. Kiti raides mato teisingai.
        good: true
  - title: Parodykite lapą
    kind: do
    away: none
    only: [windows, mac, chromebook]
    text: |
      Laikykite lapą taip, kaip jį skaitote, ir taip arti kameros, kad jis užpildytų mažą jūsų vaizdą (1). Tada paklauskite: „Ar įskaitote?“
    image:
      src: media/shared/mirror/hold-computer.svg
      alt: 'Nešiojamasis kompiuteris, ekrane – vaizdo skambutis. 1 – apibrėžtas mažas jūsų vaizdas. Dešinėje padidinta: lapas arti kameros užpildo beveik visą vaizdą, skaičiai 123 atrodo atvirkščiai.'
    tip: Kamera dažniausiai yra ekrano viršuje, per vidurį.
  - title: Parodykite lapą
    kind: do
    away: none
    only: [android, iphone]
    text: |
      Laikykite lapą taip, kaip jį skaitote, ir taip arti kameros, kad jis užpildytų mažą jūsų vaizdą (1). Tada paklauskite: „Ar įskaitote?“
    image:
      src: media/shared/mirror/hold-phone.svg
      alt: 'Telefonas per vaizdo skambutį, visame ekrane – kitas žmogus. 1 – apibrėžtas mažas jūsų vaizdas viršuje dešinėje. Dešinėje padidinta: jūs laikote lapą, skaičiai 123 atrodo atvirkščiai.'
    tip: Telefoną atremkite į ką nors – tada abi rankos bus laisvos lapui.
---
Kaip paskambinti su vaizdu, rodo pamoka [„Paskambinkite su vaizdu“](lesson:35-video-call).
