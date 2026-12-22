---
# Bandomoji pamoka žingsniams pagal įrenginį (žr. en versiją ir scripts/devices-e2e.mjs).
id: 900-device-test
status: published
order: 900
group: device
title: Didesnis tekstas telefone (bandomoji pamoka)
summary: Pamoka, kurios žingsniai „Android“ ir „iPhone“ telefonuose šiek tiek skiriasi.
minutes: 5
level: everyday
teaches: [this-website]
platforms: [android, iphone]
short:
  - Atidarykite telefono nustatymus.
  - Raskite ekrano nustatymus ir pasirinkite teksto dydį.
  - Padidinkite tiek, kiek jums patogu. Bet kada galėsite pakeisti atgal.
steps:
  - title: Atidarykite nustatymus
    kind: do
    text: |
      Pradžios ekrane paspauskite **Nustatymai**.
    image:
      src: media/shared/how-to-use/screen.svg
      alt: Telefono ekranas, jame pažymėta viena piktograma.
      marked: ['Nustatymai']
  - title: Raskite ekrano nustatymus
    kind: do
    text: |
      Paspauskite **Ekranas**.
    image:
      src: media/shared/how-to-use/bigger.svg
      alt: Nustatymų sąrašas, jame pažymėta viena eilutė.
      marked: ['Ekranas']
  - title: Pasirinkite teksto dydį
    kind: do
    text: |
      Paspauskite **Teksto dydis**.
    image:
      src: media/shared/how-to-use/tick.svg
      alt: Nustatymas, šalia jo – varnelė.
      marked: ['Teksto dydis']
  - title: Patraukite slankiklį
    kind: do
    only: [iphone]
    text: |
      Patraukite slankiklį į dešinę. Tekstas didėja, kol traukiate.
    image:
      src: media/shared/browser/extension.svg
      alt: Slankiklis, pažymėta jo rankenėlė.
  - title: Paspauskite pliuso ženklą
    kind: do
    only: [android]
    text: |
      Spauskite pliuso ženklą, kol tekstas bus pakankamai didelis.
    image:
      src: media/shared/browser/agent-stop.svg
      alt: Ekrane pažymėtas pliuso ženklas.
  - title: Patikrinkite puslapį
    kind: read
    text: |
      Atidarykite bet kurį puslapį ir perskaitykite kelias eilutes. Per didelis ar per mažas? Grįžkite vienu žingsniu atgal ir pakeiskite.
    image:
      src: media/shared/how-to-use/next-back.svg
      alt: Puslapio mygtukai Atgal ir Toliau.
---
