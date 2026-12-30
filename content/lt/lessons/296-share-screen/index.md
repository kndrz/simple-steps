---
# Pamoka: savo ekrano rodymas per „WhatsApp“ vaizdo skambutį. Ne mokinio tekstas.
# Kodėl ši pamoka: kai kas nors iš toli padeda susitvarkyti telefone, daug lengviau, kai jis mato jūsų ekraną. Tą pačią
#   funkciją naudoja sukčiai, apsimetę banku ar policija: jiems reikia pamatyti jūsų kodus. Šalia – 35 (vaizdo
#   skambutis), 197 (sukčiai, kurie prašo valdyti kompiuterį), 231 (ekrano įrašymas).
# Faktai (skaityta 2026-12-27):
# - „Android“: per vaizdo skambutį apatinėje eilutėje – ekrano rodymo ženklas, telefonas klausia patvirtinimo
#   („Start now“), rodymą baigia „Stop sharing“ (Android Authority, 2023-08-08).
# - „iPhone“: patvirtinama mygtuku „Start Broadcast“; kitas žmogus mato viską, kas ekrane, ir pranešimus
#   (Tom's Guide, 2023-08-23).
# - Sukčiai, apsimetę banku ar policija, per vaizdo skambutį prašo parodyti ekraną ir pamato vienkartinius kodus. Patarimas:
#   padėti ragelį ir paskambinti į banką žinomu numeriu; jei jau rodėte – baigti skambutį, keisti slaptažodžius iš kito
#   įrenginio, skambinti į banką (Which?, 2026-09-10).
# - „Meta“ rodo įspėjimą, kai bandote rodyti ekraną nepažįstamam kontaktui (9to5Mac, 2025-10-21).
# - Lietuviškų „WhatsApp“ ir telefono mygtukų žodžių tikrame telefone nematėme, todėl pamoka juos aprašo, bet nevardija.
# Paveikslėliai – piešiniai be žodžių (media/shared/screenshare/).
id: 296-share-screen
status: published
unverified: "ekrano rodymo eigos „WhatsApp“ programėlėje tikrame telefone niekas nebandė; eiga paimta iš straipsnių anglų kalba, lietuviškų mygtukų žodžiai nematyti"
order: 565
group: talk
reviewed: 2026-12-27
title: Parodykite savo ekraną per vaizdo skambutį
summary: Kas nors iš toli padeda jums tvarkytis su telefonu? Per „WhatsApp“ vaizdo skambutį jis gali matyti jūsų ekraną. Tik niekada jo nerodykite nepažįstamajam.
minutes: 4
recipe: how-to
level: everyday
teaches: [share-screen]
uses: [video-call]
skills: {share-screen: Parodyti savo ekraną per vaizdo skambutį}
platforms: [android, iphone]
short:
  - Ekraną rodykite tik pažįstamam žmogui. Prašo „bankas“ ar „policija“? Tai sukčiai – padėkite ragelį.
  - Per „WhatsApp“ vaizdo skambutį apačioje paspauskite ekrano ženklą su rodykle ir patvirtinkite.
  - Žmogus matys viską, kas jūsų ekrane, net pranešimus.
  - Norėdami baigti, sustabdykite rodymą arba baikite pokalbį.
steps:
  - title: Ką mato kitas žmogus
    kind: read
    text: Kol rodote ekraną, žmogus mato viską – programėles, nuotraukas, pranešimus. Net banko kodą (1), jei jis tuo metu ateis.
    image:
      src: media/shared/screenshare/see.svg
      alt: 'Du telefonai. Kairėje – jūsų ekranas su pranešimu, kuriame kodas. Dešinėje – kito žmogaus vaizdo skambutis: jame matyti jūsų ekranas, 1 – apibrėžtas tas pats pranešimas su kodu.'
    warning: Rodyti ekraną prašo „bankas“, „policija“ ar nepažįstamasis? Tai sukčiai. Padėkite ragelį ir paskambinkite į banką kitoje kortelės pusėje nurodytu numeriu.
  - title: Pradėkite rodyti
    kind: do
    away: true
    text: Paskambinkite žmogui per „WhatsApp“ su vaizdu. Apačioje paspauskite ekrano ženklą su rodykle (1).
    image:
      src: media/shared/screenshare/button.svg
      alt: 'Vaizdo skambutis telefone. Dešinėje padidinta apatinė eilutė: kamera, mikrofonas, 1 – apibrėžtas trečias ženklas, telefonas su rodykle į viršų, toliau dvi rodyklės ratu ir raudonas mygtukas.'
    tip: Ženklų nematote? Paspauskite ekraną – jie vėl atsiras.
  - title: Patvirtinkite
    kind: do
    only: [android]
    away: true
    text: Telefonas paklaus, ar tikrai rodyti ekraną. Paspauskite mygtuką dešinėje apačioje (1). Dabar žmogus mato jūsų ekraną.
    image:
      src: media/shared/screenshare/confirm-android.svg
      alt: 'Du telefonai. Kairėje – nedidelis langas su klausimu, 1 – apibrėžtas mygtukas dešinėje apačioje. Rodyklė į dešinę: telefone pradžios ekranas, apačioje – vaizdo skambučio eilutė.'
    tip: Telefonas klausia, ką rodyti – visą ekraną ar vieną programėlę? Pasirinkite, ką norite parodyti.
  - title: Patvirtinkite
    kind: do
    only: [iphone]
    away: true
    text: Apačioje atsidarys nedidelis langas su „WhatsApp“ pavadinimu. Paspauskite platų mygtuką (1). Dabar žmogus mato jūsų ekraną.
    image:
      src: media/shared/screenshare/confirm-iphone.svg
      alt: 'Du telefonai. Kairėje – apačioje iškilęs nedidelis langas, 1 – apibrėžtas platus mėlynas mygtukas. Rodyklė į dešinę: telefone pradžios ekranas, apačioje – vaizdo skambučio eilutė.'
  - title: Baikite rodyti
    kind: do
    away: true
    text: Grįžkite į „WhatsApp“ pokalbį ir paspauskite mygtuką, kuris sustabdo rodymą (1). Arba baikite pokalbį raudonu mygtuku (2) – rodymas sustos kartu.
    image:
      src: media/shared/screenshare/stop.svg
      alt: 'Vaizdo skambutis telefone, rodomas jūsų ekranas. 1 – virš apatinės eilutės apibrėžtas baltas mygtukas su raudonu brūkšniu, 2 – apibrėžtas raudonas mygtukas su rageliu.'
---
Rodyti ekraną patogu, kai kas nors iš toli padeda: mato, ką spaudžiate, ir pasako, kur spausti toliau. Prieš pradėdami uždarykite tai, ko nenorite rodyti. Pirmą kartą skambinate su vaizdu? Pradėkite nuo [35 pamokos](lesson:35-video-call). Kaip elgtis, kai sukčiai prašo įsidiegti programėlę, kad galėtų valdyti jūsų įrenginį, rodo [197 pamoka](lesson:197-remote-access-scam).
