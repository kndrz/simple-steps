---
# Kompiuterio pamoka: kelis failus supakuoti į vieną ZIP ir išsiųsti. Ne mokinio tekstas.
# Kodėl ši pamoka: draudimui – 15 nuotraukų, buhalterei – kelios sąskaitos. Pridėti po vieną ilgai ir lengva
#   kurį nors praleisti; vienas ZIP – vienas priedas. 131 pamoka (atidaryti ZIP) – atvirkštinė, 51 (pridėti failą) ir
#   53 (rasti atsisiųstą failą) – greta.
# Faktai (skaityta 2026-12-27):
# - „Windows“ (https://support.microsoft.com/lt-lt/help/14200): „Rodyti daugiau parinkčių“ > „Siųsti į“ >
#   „suglaudintą (zip) aplanką“; „Windows 10“ meniu „Siųsti į“ rodo iš karto. Naujesniame „Windows 11“ meniu yra ir
#   „Compress to“ (Windows Central), bet „Siųsti į“ kelias tinka abiem versijoms.
# - „Mac“ (Apple, „Compress and uncompress files“, mchlp2528): „Control-click it, then choose Compress“; suspaudus
#   kelis failus, atsiranda „Archive.zip“. „Mac“ lietuviškai nekalba, todėl žodžiai angliški.
# - „Chromebook“ (https://support.google.com/chromebook/answer/1700055?hl=lt): „Paspauskite Ctrl… Pasirinkite
#   kiekvieną failą po vieną“, „Dešiniuoju klavišu spustelėkite pasirinktus failus“, „Pasirinkite Supakuoti“.
# - Meniu eilutės „Suglaudintas (zip) aplankas“ „Windows“ ekrane lietuviškai nematėme – žr. unverified.
# Paveikslėliai – piešiniai be žodžių, kaip 131 pamokos (media/shared/makezip/).
id: 290-make-zip
status: published
unverified: "„Windows“ meniu eilutės „Rodyti daugiau parinkčių“, „Siųsti į“ ir „Suglaudintas (zip) aplankas“ paimtos iš „Microsoft“ pagalbos lietuviškai, tikrame ekrane nematytos"
order: 559
group: device
reviewed: 2026-12-27
title: Daug failų viename – supakuokite juos į ZIP
summary: Reikia išsiųsti 20 nuotraukų ar kelis dokumentus? Supakuokite juos į vieną ZIP failą – laiškui užteks vieno priedo.
minutes: 3
recipe: how-to
level: everyday
teaches: [make-zip]
uses: [send-attachment]
skills: {make-zip: Supakuoti kelis failus į vieną ZIP}
platforms: [windows, mac, chromebook]
short:
  - Pažymėkite failus – laikykite nuspaustą Ctrl („Mac“ – Cmd) ir spustelėkite kiekvieną.
  - „Windows“ kompiuteryje dešiniuoju pelės mygtuku spustelėkite vieną iš jų, tada pasirinkite **Rodyti daugiau parinkčių**, **Siųsti į** ir **Suglaudintas (zip) aplankas**.
  - „Mac“ kompiuteryje spustelėkite laikydami nuspaustą Control ir pasirinkite suglaudinimą (**Compress**). „Chromebook“ kompiuteryje spustelėkite dešiniuoju mygtuku ir pasirinkite **Supakuoti**.
  - Šalia atsiras vienas ZIP failas. Jį pridėkite prie laiško kaip bet kurį kitą failą.
steps:
  - title: Pažymėkite failus
    kind: do
    away: true
    text: Atidarykite aplanką su failais. Laikykite nuspaustą Ctrl („Mac“ – Cmd) ir spustelėkite kiekvieną reikalingą failą (1).
    image:
      src: media/shared/makezip/select.svg
      alt: 'Failų langas su failų sąrašu. 1 – apibrėžti trys pažymėti failai sąrašo viršuje, ant trečio – pelės žymeklis.'
    tip: Reikia visų aplanko failų? Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite A.
  - title: Atidarykite visą meniu
    kind: do
    only: [windows]
    away: true
    text: Dešiniuoju pelės mygtuku spustelėkite vieną pažymėtą failą. Meniu apačioje pasirinkite **Rodyti daugiau parinkčių** (1).
    image:
      src: media/shared/makezip/win-more.svg
      alt: 'Failų langas, pažymėti trys failai. Ant pirmo – žymeklis, šalia – meniu su piktogramų eilute viršuje. 1 – apibrėžta paskutinė meniu eilutė.'
      marked: [Rodyti daugiau parinkčių]
    tip: Jei iš karto atsirado ilgas meniu su eilute **Siųsti į**, šį žingsnį praleiskite – taip būna sistemoje „Windows 10“.
  - title: Supakuokite į ZIP
    kind: do
    only: [windows]
    away: true
    text: Pasirinkite **Siųsti į** (1), tada **Suglaudintas (zip) aplankas** (2). Šalia atsiras ZIP failas.
    image:
      src: media/shared/makezip/win-send.svg
      alt: 'Failų langas su ilgu meniu. 1 – apibrėžta eilutė su rodykle į dešinę. Šalia atsidarė mažesnis meniu: 2 – apibrėžta eilutė su geltonu aplanku.'
      marked: [Siųsti į, Suglaudintas (zip) aplankas]
    tip: Iš karto galite parašyti failo pavadinimą, pavyzdžiui, „Nuotraukos draudimui“, ir paspausti Enter.
  - title: Supakuokite į ZIP
    kind: do
    only: [mac]
    away: true
    text: Laikydami nuspaustą Control, spustelėkite vieną pažymėtą failą. Pasirinkite **Compress** (1). Šalia atsiras ZIP failas.
    image:
      src: media/shared/makezip/mac.svg
      alt: 'Failų langas, pažymėti trys failai. Ant pirmo – žymeklis, šalia – meniu. 1 – apibrėžta septinta meniu eilutė.'
      marked: [Compress]
    tip: Jutikliniame pulte galite spustelėti dviem pirštais – veiks taip pat.
  - title: Supakuokite į ZIP
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ dešiniuoju mygtuku spustelėkite vieną pažymėtą failą. Pasirinkite **Supakuoti** (1). Šalia atsiras ZIP failas.
    image:
      src: media/shared/makezip/chromebook.svg
      alt: 'Failų langas, pažymėti trys failai. Ant pirmo – žymeklis, šalia – meniu. 1 – apibrėžta aštunta meniu eilutė.'
      marked: [Supakuoti]
    tip: Jutiklinį pultą vietoj dešiniojo mygtuko spustelėkite dviem pirštais.
  - title: Pridėkite ZIP prie laiško
    kind: do
    away: true
    text: Naujas ZIP failas (1) atsirado šalia kitų. Pridėkite jį prie laiško kaip bet kurį kitą failą (2).
    image:
      src: media/shared/makezip/attach.svg
      alt: 'Kairėje – failų sąrašas, 1 – apačioje apibrėžtas naujas failas su geltonu aplanku ir užtrauktuku. Dešinėje – naujas laiškas, 2 – apibrėžtas pridėtas tas pats failas.'
    tip: Kaip pridėti failą prie laiško, rodo [51 pamoka](lesson:51-send-attachment).
---
Gavėjas ZIP išskleis ir matys visus failus. Kaip tai padaryti, rodo [131 pamoka](lesson:131-open-zip). Nuotraukos ZIP faile beveik nesumažėja. Laiškas vis tiek per didelis? Išsiųskite failus keliais laiškais.
