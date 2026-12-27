---
# Kompiuterio pamoka: pervadinti failą. Ne mokinio tekstas.
# Kodėl ši pamoka: nuskaityti dokumentai ir atsisiuntimai vadinasi „IMG_2034“ ar „dokumentas(3)“, o įstaigos prašo
# failo su pavarde. Vienas klavišas failą pervadina, prisijungti nereikia.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - „Windows“: pažymėti failą ir paspausti F2 (Microsoft „Keyboard shortcuts in Windows“, 12445); kai kuriuose
#   nešiojamuosiuose F2 veikia tik laikant Fn. Pakeitus raides po taško, „Windows“ klausia, ar tikrai keisti.
# - „Mac“: pažymėti failą ir paspausti Return (Apple „Rename files, folders and disks on Mac“, mchlp1144).
# - „Chromebook“: programoje „Failai“ pažymėti failą ir paspausti Ctrl + Enter (Google answer/1700055, „Rename a file“).
# - Visur pažymima tik pavadinimo dalis iki taško, todėl įrašius naują vardą raidės po taško lieka.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/rename/).
id: 164-rename-file
status: published
order: 404
group: device
reviewed: 2026-12-26
title: Pervadinkite failą
summary: Failas vadinasi „IMG_2034“, o įstaiga prašo jį pavadinti jūsų pavarde? Pervadinkite – užtruks kelias sekundes.
minutes: 2
recipe: how-to
level: everyday
teaches: [rename-file]
uses: [find-download]
skills: {rename-file: Pervadinti failą}
platforms: [windows, mac, chromebook]
short:
  - Spustelėkite failą vieną kartą.
  - „Windows“ kompiuteryje paspauskite F2 (nešiojamajame – laikydami nuspaustą Fn), „Mac“ – Return. „Chromebook“ kompiuteryje, laikydami nuspaustą Ctrl, paspauskite Enter.
  - Įrašykite naują pavadinimą ir paspauskite Enter („Mac“ – Return).
  - Jei pavadinimo gale matote tašką ir raides (.pdf, .jpg), jas palikite.
steps:
  - title: Failas keistu pavadinimu
    kind: read
    text: |
      Nuskaitėte pažymą, o failas vadinasi „IMG_2034“. Įstaiga prašo pavadinti jį jūsų pavarde. Pervadinti galima – turinys nepasikeis.
    compare:
      - text: „dokumentas(3)“
        why: Po mėnesio nežinosite, kas jame.
        good: false
      - text: „Jonaitis pažyma 2026“
        why: Tinka. Iš karto aišku, kieno ir kas.
        good: true
      - text: „aaa“
        why: Failo tokiu pavadinimu niekas neras.
        good: false
  - title: Pervadinkite failą
    kind: do
    only: [windows]
    away: true
    text: Raskite failą keistu pavadinimu ir spustelėkite jį vieną kartą. Paspauskite F2 (nešiojamajame gali reikėti laikyti nuspaustą Fn). Įrašykite naują pavadinimą (1) ir paspauskite Enter. Jei pavadinimo gale matote tašką ir raides (.pdf), jas palikite.
    image:
      src: media/shared/rename/rename-windows.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Klavišu nepavyksta? Spustelėkite failą dešiniuoju pelės mygtuku ir meniu viršuje pasirinkite pervadinimo ženklą. Kompiuteris klausia, ar tikrai keisti raides po taško? Spauskite „Ne“.
  - title: Pervadinkite failą
    kind: do
    only: [mac]
    away: true
    text: Raskite failą keistu pavadinimu ir spustelėkite jį vieną kartą. Paspauskite Return. Įrašykite naują pavadinimą (1) ir vėl paspauskite Return. Jei pavadinimo gale matote tašką ir raides (.pdf), jas palikite.
    image:
      src: media/shared/rename/rename-mac.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Spustelėjote dukart, ir failas atsidarė? Uždarykite jį ir spustelėkite tik kartą. „Mac“ klausia, ar keisti raides po taško? Spauskite mygtuką, kuris palieka .pdf (**Keep .pdf**).
  - title: Pervadinkite failą
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ vieną kartą spustelėkite failą keistu pavadinimu. Laikydami nuspaustą Ctrl, paspauskite Enter. Įrašykite naują pavadinimą (1) ir paspauskite Enter. Jei pavadinimo gale matote tašką ir raides (.pdf), jas palikite.
    image:
      src: media/shared/rename/rename-chromebook.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Programos nerandate? Paspauskite paieškos klavišą ir įrašykite „failai“.
  - title: Patikrinkite
    kind: do
    away: true
    text: Po failu dabar matote naują pavadinimą (1). Atidarykite failą – jis toks pat, koks buvo.
    image:
      src: media/shared/rename/rename-done.svg
      alt: 'Failų langas. Po vienu failu – ryškus, tamsus naujas pavadinimas. 1 – jis apibrėžtas.'
    tip: Liko senas pavadinimas? Gal paspaudėte Esc – pervadinkite dar kartą.
---
Raidės po taško (.pdf, .jpg) rodo kompiuteriui, kuria programa failą atidaryti. Jas ištrynėte, ir failas nebeatsidaro? Pervadinkite dar kartą ir grąžinkite jas.
