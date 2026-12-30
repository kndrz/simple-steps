---
# Įrenginio pamoka: paslėpti asmenines nuotraukas („Google“ nuotraukų užrakintas aplankas, „iPhone“ paslėptų albumas). Ne mokinio tekstas.
# Kodėl ši pamoka: telefoną dažnai duodame kitam pažiūrėti nuotraukų, o tarp jų būna dokumentų ar tyrimų nuotraukų.
# Faktai („Android“, „Google“ nuotraukų pagalba lietuviškai, https://support.google.com/photos/answer/10694388?hl=lt,
# skaityta 2026-12-27): „Kolekcijos“ › „Užrakinta“ › „Nustatyti užrakintą aplanką“, tada atrakinti įrenginį; be ekrano
# užrakto aplanko naudoti negalima. Perkelti: „Nuotraukos“ › pasirinkti nuotrauką › „Pridėti prie“ › „Perkelti į
# užrakintą aplanką“ › „Perkelti“. Atidaryti: „Kolekcijos“ › „Užrakinta“, atrakinti ekrano užraktu. Jei atsarginė
# kopija neįjungta, elementai lieka tik šiame įrenginyje; ištrynus programėlę, jos duomenis ar atkūrus telefoną jie
# dingsta. Ekrano kopijų daryti negalima. Pasirinkimo juosta apačioje – kaip 54 pamokoje.
# „iPhone“ („Apple“ vadovas lietuviškai, https://support.apple.com/lt-lt/guide/iphone/iphb4defbde9/ios, ir
# https://support.apple.com/en-gb/104987, skaityta 2026-12-27): „Tap and hold the photo… Tap Hide, then confirm“;
# lietuviškai „Slėpti“, grąžinti – „Daugiau“ › „Nebeslėpti“. Paslėptų albumas – „Kolekcijos“ apačioje, tarp papildomų
# albumų; „Peržiūrėti albumą“, atrakinama „Face ID“, „Touch ID“ ar kodu (taip nustatyta nuo „iOS 16“). Albumo
# pavadinimo lietuviškai neperskaitėme, todėl pamoka moko jo ženklo – perbrauktos akies.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/hidephoto/*.svg).
id: 271-hide-photos
status: published
unverified: "Eiga paimta iš „Google“ ir „Apple“ pagalbos puslapių; tikrame telefone šių ekranų niekas nematė"
order: 540
group: device
reviewed: 2026-12-27
title: Paslėpkite nuotraukas nuo pašalinių akių
summary: Telefone yra nuotraukų, kurių nenorėtumėte rodyti kitiems? Paslėpkite jas – atidaryti galėsite tik jūs.
minutes: 4
recipe: how-to
level: everyday
teaches: [hide-photo]
skills: {hide-photo: Paslėpti nuotrauką}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite „Google“ programėlę „Nuotraukos“. Apačioje paspauskite **Kolekcijos**, tada **Užrakinta** ir nustatykite aplanką.
  - Tada palaikykite pirštą ant nuotraukos ir paspauskite **Pridėti prie**, paskui **Perkelti į užrakintą aplanką**.
  - „iPhone“ telefone programėlėje **Nuotraukos** palaikykite pirštą ant nuotraukos ir paspauskite **Slėpti**.
  - Paslėptų nuotraukų tarp kitų nebematyti. Atidaryti jas galima tik atrakinus telefoną.
steps:
  - title: Ką verta paslėpti
    kind: read
    text: Paslėpta nuotrauka lieka telefone, bet tarp kitų jos nebėra. Atidaryti ją galėsite tik jūs.
    compare:
      - text: Nufotografuotas pasas ar tyrimų rezultatai
        why: Paslėpkite – kas nors, žiūrėdamas jūsų atostogų nuotraukas, jų neužtiks.
        good: true
      - text: Gimtadienio dovana, kurią jau nupirkote
        why: Paslėpkite – staigmena liks staigmena.
        good: true
      - text: Nuotraukos iš šeimos šventės
        why: Jų slėpti nereikia – tokias nuotraukas mielai rodote kitiems.
        good: false
  - title: Įjunkite užrakintą aplanką
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite „Google“ programėlę „Nuotraukos“. Apačioje paspauskite **Kolekcijos**, tada **Užrakinta** (1) ir **Nustatyti užrakintą aplanką** (2). Atrakinkite telefoną kaip visada.
    image:
      src: media/shared/hidephoto/locked-setup-android.svg
      alt: 'Du „Android“ telefonai. 1 – kolekcijų viršuje apibrėžtas mygtukas su spyna. 2 – atsidariusio puslapio apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Užrakinta, Nustatyti užrakintą aplanką]
      unmarked: {Kolekcijos: earlier}
    tip: Telefonas neturi ekrano užrakto? Pirma jį nustatykite – be jo aplanko įjungti negalima.
  - title: Paslėpkite nuotrauką
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Nuotraukos**. Palaikykite pirštą ant nuotraukos, kurią norite paslėpti (1). Atsidariusiame sąraše paspauskite **Slėpti** (2) ir patvirtinkite.
    image:
      src: media/shared/hidephoto/hide-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nuotraukų tinklelyje apibrėžta viena nuotrauka. 2 – virš jos iškilusiame sąraše apibrėžta eilutė su perbraukta akimi.'
      marked: [Slėpti]
      unmarked: {Nuotraukos: earlier}
    tip: Norite paslėpti kelias iš karto? Viršuje paspauskite **Pasirinkti**, pažymėkite jas, tada paspauskite tris taškus ir **Slėpti**.
  - title: Perkelkite nuotrauką
    kind: do
    only: [android]
    away: true
    text: |
      Apačioje paspauskite **Nuotraukos**. Palaikykite pirštą ant nuotraukos, kurią norite paslėpti (1). Paspauskite **Pridėti prie** (2), tada **Perkelti į užrakintą aplanką** (3) ir **Perkelti**.
    image:
      src: media/shared/hidephoto/move-android.svg
      alt: 'Du „Android“ telefonai. 1 – nuotraukų tinklelyje apibrėžta viena nuotrauka su varnele. 2 – apatinėje juostoje apibrėžtas pliusas. 3 – iš apačios iškilusiame sąraše apibrėžta eilutė su spyna.'
      marked: [Pridėti prie, Perkelti į užrakintą aplanką]
      unmarked: {Nuotraukos: earlier, Perkelti: later}
    tip: Nematote mygtuko **Pridėti prie**? Ieškokite pliuso ženklo arba paspauskite tris taškus.
  - title: Kur dabar ta nuotrauka?
    kind: do
    only: [iphone]
    away: true
    text: |
      Tarp kitų jos nebėra. Apačioje paspauskite **Kolekcijos** ir slinkite žemyn iki albumo su perbraukta akimi (1). Paspauskite jį, tada **Peržiūrėti albumą** (2) ir atrakinkite telefoną.
    image:
      src: media/shared/hidephoto/find-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – kolekcijų sąraše apibrėžta eilutė su perbraukta akimi. 2 – užrakinto albumo viduryje apibrėžtas mėlynas užrašas.'
      marked: [Peržiūrėti albumą]
      unmarked: {Kolekcijos: earlier}
    tip: Apačioje nėra mygtuko **Kolekcijos**? Paslinkite nuotraukas aukštyn iki galo – ten rasite albumą su perbraukta akimi.
  - title: Kur dabar ta nuotrauka?
    kind: do
    only: [android]
    away: true
    text: |
      Tarp kitų jos nebėra. Paspauskite **Kolekcijos**, tada **Užrakinta** (1) ir atrakinkite telefoną. Nuotrauka – čia (2).
    warning: Jei užrakinto aplanko atsarginė kopija neįjungta, šios nuotraukos yra tik šiame telefone.
    image:
      src: media/shared/hidephoto/find-android.svg
      alt: 'Du „Android“ telefonai. 1 – kolekcijų viršuje apibrėžtas mygtukas su spyna. 2 – atsidariusiame tamsiame aplanke apibrėžta nuotrauka.'
      marked: [Užrakinta]
      unmarked: {Kolekcijos: earlier}
---
Norite nuotrauką grąžinti? „iPhone“ telefone atidarykite ją albume su perbraukta akimi, paspauskite tris taškus ir **Nebeslėpti**. „Android“ telefone užrakintame aplanke palaikykite pirštą ant nuotraukos ir paspauskite **Perkelti**.

Paslėptas nuotraukas saugo telefono užraktas, todėl jo kodo niekam nesakykite. Užrakto dar neturite? [Užrakinkite telefoną PIN kodu](lesson:49-screen-lock).
