---
# Įrenginio pamoka: kamera iš užrakinto ekrano – du šoninio mygtuko paspaudimai („Android“) arba braukimas į kairę
# („iPhone“). Ne mokinio tekstas. Kodėl ši pamoka: kol atrakinate telefoną ir ieškote kameros, paukštis nuskrenda.
# Kaimynės: 24 pamoka (tie patys žodžiai apie didelį apvalų mygtuką ir mažą paveikslėlį šalia jo), 49 pamoka (kodu
# užrakintas telefonas), 126 pamoka (penki šoninio mygtuko paspaudimai iškviečia pagalbą, todėl tekste „tik du kartus“).
# Faktai (skaityta 2026-12-26):
# - „Pixel“ (https://support.google.com/pixelphone/answer/7443425?hl=lt, „Fotoaparato arba „Wallet“ atidarymas
#   maitinimo mygtuku“): „Galite atidaryti fotoaparatą iš bet kurio ekrano dukart paspaudę telefono maitinimo
#   mygtuką“; įjungiama „Nustatymai“ › „Sistema“ › „Gestai“ › dvigubas maitinimo mygtuko paspaudimas › „Naudoti
#   paspaudimą du kartus“, fotoaparatas parinktas iš karto. EN (?hl=en): System › Gestures › Double press power
#   button › Use double press; senesniuose „Pixel“ – „Quickly open camera“. Tas pats –
#   https://support.google.com/pixelcamera/answer/6164997?hl=lt („Dukart paspauskite telefono maitinimo mygtuką“).
# - „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/how-to-customize-the-side-button-with-new-features-on-your-galaxy-phone-and-tablet/,
#   atnaujinta 2025-09-01): „dvigubu šoninio mygtuko paspaudimu pagal numatytuosius nustatymus atidaromas
#   fotoaparatas“; „Nustatymai“ › „Išplėstinės funkcijos“ › „Šoninis mygtukas“ › „Paspausti du kartus“.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iphcd5c65ccf/ios, „iOS 27“): „Atidaryti „Kamera“:
#   braukite į kairę“; „Palaikomuose modeliuose galite paliesti ir palaikyti mygtuką „Kamera“, tada pakelti pirštą“
#   (užrakinto ekrano apačioje dešinėje, kairėje – žibintuvėlis).
# - Ką rodo užrakintas telefonas. „Apple“ (WWDC24 „Build a great Lock Screen camera capture experience“,
#   https://developer.apple.com/videos/play/wwdc2024/10204/): „Camera maintains my privacy by only showing photos and
#   videos I've captured while I had the camera presented“, daugiau – tik atrakinus; nuotraukos įrašomos į
#   biblioteką. „Android“ (AOSP „How double-click power launches the camera“,
#   https://android.googlesource.com/platform/frameworks/base/+/HEAD/packages/SystemUI/docs/camera.md): užrakintame
#   telefone paleidžiama apsaugota kamera, „giving that app the cue to not allow access to the photo roll, etc“.
#   Jei telefonas atpažino veidą ar pirštą, jis jau atrakintas ir rodo visas nuotraukas (4 žingsnio tip).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/quickcam/): „Android“ telefonas užgesusiu
# ekranu ir spyna, apibrėžtas šoninis mygtukas su dviem taškais, ir kamera; „iPhone“ užrakintas ekranas, apibrėžti
# šoninis mygtukas ir braukimas į kairę, ir kamera; kamera su paukščiu, apibrėžti apvalus mygtukas ir mažas
# paveikslėlis, ir atidaryta nuotrauka; testui – užrakintas telefonas ir paukštis ant šakos (be žymų).
id: 217-quick-camera
status: published
order: 487
group: device
reviewed: 2026-12-26
unverified: "„Pixel“ ir „Samsung“ nustatymų žodžiai paimti iš lietuviškų pagalbos puslapių (2026-12-26); tikrame telefone jų niekas nematė"
title: Atidarykite kamerą greitai, net užrakintame telefone
summary: Paukštis ant palangės ar pirmas vaiko žingsnis? Kol atrakinsite telefoną, akimirka praeis. Kamerą atidarysite per sekundę.
minutes: 3
recipe: how-to
level: everyday
teaches: [quick-camera]
uses: [take-photo, screen-lock]
skills: {quick-camera: Atidaryti kamerą užrakintame telefone}
platforms: [android, iphone]
short:
  - '„Android“ telefone du kartus greitai paspauskite šoninį mygtuką, kuriuo išjungiate ekraną. Tik du kartus: penki paspaudimai gali iškviesti pagalbą.'
  - „iPhone“ telefono užrakintame ekrane braukite pirštu į kairę.
  - Kamera atsidarys iš karto, telefono atrakinti nereikia.
  - Kol telefonas užrakintas, matyti tik ką tik padarytos nuotraukos. Visa kita lieka užrakinta.
steps:
  - title: Kam to reikia
    kind: read
    text: Kol atrakinate telefoną ir ieškote kameros, akimirka praeina. Kamerą galima atidaryti iš karto – net užrakintame ekrane.
    compare:
      - text: Atrakinti telefoną, rasti kamerą ir ją atidaryti
        why: Užtrunka kelias sekundes – paukštis jau bus nuskridęs.
        good: false
      - text: Atidaryti kamerą tiesiai iš užrakinto ekrano
        why: Užtenka vieno judesio, o telefonas lieka užrakintas.
        good: true
  - title: Atidarykite kamerą
    kind: do
    only: [android]
    away: true
    text: Užrakinkite telefoną. Po sekundės greitai paspauskite šoninį mygtuką du kartus (1) – atsidarys kamera. Penki paspaudimai kviečia pagalbą.
    image:
      src: media/shared/quickcam/open-android.svg
      alt: 'Du „Android“ telefonai. Kairėje užgesęs ekranas su spyna, 1 – apibrėžtas šoninis mygtukas, šalia du taškai. Dešinėje – atsidariusi kamera.'
    tip: 'Kamera neatsidarė? „Pixel“ telefone atidarykite programėlę „Nustatymai“, tada „Sistema“ › „Gestai“ ir įjunkite jungiklį „Naudoti paspaudimą du kartus“. „Samsung“ telefone atidarykite programėlę „Nustatymai“, tada „Išplėstinės funkcijos“ › „Šoninis mygtukas“ ir įjunkite jungiklį „Paspausti du kartus“.'
  - title: Atidarykite kamerą
    kind: do
    only: [iphone]
    away: true
    text: Užrakinkite telefoną ir vėl paspauskite šoninį mygtuką (1) – nušvis užrakintas ekranas. Braukite į kairę (2) – atsidarys kamera.
    image:
      src: media/shared/quickcam/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje užrakintas ekranas: 1 – apibrėžtas šoninis mygtukas, 2 – apibrėžtas braukimas pirštu į kairę. Dešinėje – atsidariusi kamera.'
    tip: Taip pat galite palaikyti pirštą ant kameros ženklo užrakinto ekrano apačioje dešinėje, tada pirštą pakelti.
  - title: Nufotografuokite
    kind: do
    away: true
    text: Vėl atidarykite kamerą. Paspauskite apvalų mygtuką (1), tada paveikslėlį šalia (2). Matysite tik ką tik padarytas nuotraukas.
    image:
      src: media/shared/quickcam/shoot-look.svg
      alt: 'Du telefonai. Kairėje kamera, ekrane paukštis ant šakos: 1 – apibrėžtas didelis apvalus mygtukas, 2 – mažas paveikslėlis šalia jo. Dešinėje – atidaryta ką tik padaryta nuotrauka.'
    tip: Matote visas nuotraukas? Telefonas atpažino jūsų veidą ar pirštą ir atsirakino pats. Norite nuotrauką nusiųsti? Atrakinkite telefoną – ji bus tarp kitų nuotraukų.
---
Užrakintą telefoną su atidaryta kamera galite paduoti kitam žmogui, kad jus nufotografuotų: jūsų nuotraukų ir žinučių jis nepamatys.
