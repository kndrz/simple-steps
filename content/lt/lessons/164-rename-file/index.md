---
# Kompiuterio pamoka: pervadinti failą. Ne mokinio tekstas.
# Kodėl ši pamoka: nuskaityti dokumentai ir atsisiuntimai vadinasi „IMG_2034“ ar „dokumentas(3)“, o įstaigos prašo
# failo su pavarde. Vienas klavišas failą pervadina, prisijungti nereikia.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - „Windows“: pažymėti failą ir paspausti F2 (Microsoft „Keyboard shortcuts in Windows“, 12445); kai kuriuose
#   nešiojamuosiuose F2 veikia tik laikant Fn. Pakeitus raides po taško, „Windows“ klausia, ar tikrai keisti.
# - „Mac“: pažymėti failą ir paspausti Return (Apple „Rename files, folders and disks on Mac“, mchlp1144).
# - „Chromebook“: programoje „Failai“ pažymėti failą ir paspausti Ctrl + Enter (Google answer/183101).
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
skills: {rename-file: Pervadinti failą}
platforms: [windows, mac, chromebook]
short:
  - Spustelėkite failą vieną kartą.
  - „Windows“ – paspauskite „F2“; „Mac“ – „Return“; „Chromebook“ – kartu „Ctrl“ ir „Enter“.
  - Įrašykite naują pavadinimą ir paspauskite „Enter“ („Mac“ – „Return“).
  - Raides po taško (.pdf, .jpg) palikite.
steps:
  - title: Failas su keistu vardu
    kind: read
    text: |
      Nuskaitėte pažymą, o failas vadinasi „IMG_2034“. Įstaiga prašo pavadinti jį savo pavarde. Pervadinti galima – turinys nepasikeis.
    compare:
      - text: „dokumentas(3)“
        why: Po mėnesio nežinosite, kas jame.
        good: false
      - text: „Jonaitis pažyma 2026“
        why: Tinka. Iš karto aišku, kieno ir kas.
        good: true
      - text: „aaa“
        why: Tokio vardo niekas neras.
        good: false
  - title: Pervadinkite failą
    kind: do
    only: [windows]
    away: true
    text: Atidarykite aplanką su failu ir spustelėkite failą vieną kartą. Paspauskite „F2“. Įrašykite naują pavadinimą (1) ir paspauskite „Enter“. Raides po taško palikite.
    image:
      src: media/shared/rename/rename-windows.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Nieko neįvyko? Kai kuriuose nešiojamuosiuose laikykite „Fn“ ir paspauskite „F2“. Kompiuteris klausia, ar tikrai keisti raides po taško? Spauskite „Ne“.
  - title: Pervadinkite failą
    kind: do
    only: [mac]
    away: true
    text: Atidarykite aplanką su failu ir spustelėkite failą vieną kartą. Paspauskite „Return“. Įrašykite naują pavadinimą (1) ir vėl paspauskite „Return“. Raides po taško palikite.
    image:
      src: media/shared/rename/rename-mac.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Spustelėjote dukart ir failas atsidarė? Uždarykite jį ir spustelėkite tik kartą.
  - title: Pervadinkite failą
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ spustelėkite failą vieną kartą. Kartu paspauskite „Ctrl“ ir „Enter“. Įrašykite naują pavadinimą (1) ir paspauskite „Enter“. Raides po taško palikite.
    image:
      src: media/shared/rename/rename-chromebook.svg
      alt: 'Failų langas. Vienas failas pažymėtas, po juo – laukelis su pažymėtu pavadinimu. 1 – apibrėžtas tas laukelis.'
    tip: Programos nerandate? Paspauskite paieškos klavišą ir įrašykite „failai“.
  - title: Dabar – jūsų failas
    kind: do
    away: true
    text: Raskite failą keistu vardu – nuskaitytą dokumentą ar nuotrauką. Pervadinkite jį (1) taip, kad po metų žinotumėte, kas jame.
    image:
      src: media/shared/rename/rename-done.svg
      alt: 'Failų langas. Po vienu failu – ryškus, tamsus naujas pavadinimas. 1 – jis apibrėžtas.'
    tip: Tokio failo nėra? Pervadinkite bet kurį savo failą, o paskui, jei norite, grąžinkite seną vardą.
---
Raidės po taško (.pdf, .jpg) sako kompiuteriui, kuo failą atidaryti. Jas ištrynėte ir failas nebeatsidaro? Pervadinkite dar kartą ir grąžinkite jas.
