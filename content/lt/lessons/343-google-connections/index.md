---
# Saugumo pamoka: atjungti svetaines ir programėles, prie kurių prisijungėte per „Google“. Ne mokinio tekstas.
# Kodėl ši pamoka: žaidimai, parduotuvės ir programėlės, išbandytos kartą, lieka susietos su „Google“ paskyra;
# prijungtų programų puslapis jas parodo, o atjungti užtenka kelių paspaudimų.
# Faktai (skaityta 2026-12-27): „Google“ paskyros pagalba lietuviškai
# (https://support.google.com/accounts/answer/13533235?hl=lt): „Eikite į „Google“ paskyros prijungtų programų
# puslapį“; „Pasirinkite Prisijungimas naudojant „Google““, tada programą ir „Žr. išsamią informaciją“; „Jei norite
# pašalinti prijungimą, pasirinkite Nebenaudoti prisijungimo naudojant „Google“ funkcijos“, tada „Patvirtinti“.
# Anglų k. puslapis: ištrynus ryšį, „Google stops automatic sign-in to the app. This doesn't delete your data on the
# app.“ Ką gauna svetainė (vardas, el. pašto adresas, profilio nuotrauka) – „Google“ puslapis „How Sign in with Google
# helps you share data safely“. Puslapio adresas myaccount.google.com/connections.
# Šalia: 157 (atjungti seną telefoną), 293 (atkūrimo telefonas ir el. paštas), 158 (įspėjimas apie prisijungimą).
# Paveikslėliai – piešiniai be žodžių (media/shared/gconnections/): prijungtų programų sąrašas; svetainės langas ir
# patvirtinimas.
id: 343-google-connections
status: published
order: 612
group: safe
reviewed: 2026-12-27
title: Prisijungėte per „Google“, bet svetainės nebenaudojate? Atjunkite ją
summary: Žaidimai, parduotuvės ir programėlės, prie kurių kadaise prisijungėte per „Google“, vis dar susietos su jūsų paskyra. Peržiūrėkite sąrašą ir atjunkite nereikalingas.
minutes: 3
recipe: how-to
level: confident
teaches: [google-connections]
skills: {google-connections: Atjungti svetainę nuo „Google“ paskyros}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti myaccount.google.com** ir prisijunkite prie „Google“ paskyros.
  - Paspauskite **Prisijungimas naudojant „Google“** ir svetainę, kurios nebenaudojate.
  - Paspauskite **Žr. išsamią informaciją**, tada **Nebenaudoti prisijungimo naudojant „Google“ funkcijos** ir **Patvirtinti**.
  - Jūsų duomenys toje svetainėje neištrinami – tai daroma pačioje svetainėje.
open: {url: https://myaccount.google.com/connections, label: myaccount.google.com, name: Google}
steps:
  - title: Kas lieka susieta
    kind: read
    text: Prisijungus prie svetainės per „Google“, ji gauna jūsų vardą, el. pašto adresą ir profilio nuotrauką. Ryšys lieka, net jei svetainės seniai nebenaudojate.
    compare:
      - text: Palikti visus ryšius
        why: Svetainės, kurių nebenaudojate, liks susietos su jūsų paskyra.
        good: false
      - text: Atjungti nebenaudojamas svetaines
        why: Tinka. Paskyra liks susieta tik su tuo, ką naudojate.
        good: true
  - title: Atidarykite sąrašą
    kind: do
    open: {url: https://myaccount.google.com/connections, label: myaccount.google.com, name: Google}
    text: Atsidarys „Google“ paskyros prijungtų programų puslapis. Prašoma prisijungti? Prisijunkite.
    there: Ten paspauskite **Prisijungimas naudojant „Google“** (1), tada nereikalingą svetainę (2).
    image:
      src: media/shared/gconnections/list.svg
      alt: 'Paskyros puslapis su sąrašu. 1 – viršuje apibrėžtas antrasis mygtukas. 2 – sąraše apibrėžta antroji eilutė su svetainės ženklu.'
      marked: [Prisijungimas naudojant „Google“]
  - title: Atjunkite
    kind: do
    text: Paspauskite **Žr. išsamią informaciją** (1), tada **Nebenaudoti prisijungimo naudojant „Google“ funkcijos** (2) ir **Patvirtinti** (3).
    image:
      src: media/shared/gconnections/remove.svg
      alt: 'Du puslapiai. Kairėje – svetainės puslapis, 1 – apibrėžta nuoroda, 2 – apačioje apibrėžtas mygtukas. Dešinėje – patvirtinimo langas, 3 – apibrėžtas mėlynas mygtukas.'
      marked: [Žr. išsamią informaciją, Nebenaudoti prisijungimo naudojant „Google“ funkcijos, Patvirtinti]
---
Atjungus svetainę, „Google“ nebeprijungs jūsų prie jos automatiškai, bet jūsų duomenys joje liks. Norite ištrinti ir juos? Tai daroma pačioje svetainėje, jos nustatymuose.

Svetainės vėl prireikė? Prie jos galėsite vėl prisijungti per „Google“. Kaip atjungti seną telefoną nuo „Google“ paskyros, rodo pamoka [Atjunkite seną ar pamestą telefoną nuo „Google“ paskyros](lesson:157-sign-out-device).
