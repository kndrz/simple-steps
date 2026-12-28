---
# Kasdienė pamoka: dokumento ar nuotraukos siuntimas el. laišku („Gmail“). Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25 („Gmail“ pagalba lietuviškai, „Siųskite priedus su „Gmail“ pranešimu“,
# https://support.google.com/mail/answer/6584?hl=lt):
# - „Android“ ir „iPhone“: „Apatiniame dešiniajame kampe palieskite Sukurti“, „Viršuje dešinėje palieskite
#   „Pridėti““, meniu – „Nuotraukos“, „Fotoaparatas“, „Failai“ („iPhone“ dar „„Google“ nuotraukos“, „„Google“ diskas“).
# - Kompiuteryje: „Spustelėkite Sukurti“, „Apačioje spustelėkite „Pridėti““, pasirinkite failus, „Spustelėkite Atidaryti“ („Mac“ „Safari“ mygtukas kitas, todėl tekstas sako „dukart spustelėkite“).
# - Siuntimo mygtukas „Siųsti“ – „Gmail“ pagalba lietuviškai, „Atsakymas į el. laišką“
#   (https://support.google.com/mail/answer/9259856?hl=lt: „Spustelėkite Siųsti“). Telefone tai rodyklė viršuje.
# - Laukelių „Kam“ ir „Tema“ pavadinimai šaltinyje neperskaityti: tekstas juos rašo kabutėse („Kam“, „Tema“), ne paryškintus; „Kam“ jau vartoja svetainės poraštė. Telefone virš „Kam“ yra siuntėjo eilutė (jūsų adresas), todėl ne „pirmoje eilutėje“.
# - Asmeninėje „Gmail“ paskyroje priedai kartu – iki 25 MB; didesnius „Gmail“ prideda kaip „Google“ disko nuorodą.
# - 1 žingsnio žinutė išgalvota; adresas – .example (niekam nepriklauso).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/email/email-*.svg).
id: 51-send-attachment
status: published
order: 276
group: internet
reviewed: 2026-12-25
title: Nusiųskite dokumentą el. paštu
summary: Reikia nusiųsti sąskaitą, prašymą ar nuotrauką? Pridėkite ją prie el. laiško. Pirmą laišką nusiųsite sau.
minutes: 5
recipe: how-to
level: everyday
teaches: [send-attachment]
skills: {send-attachment: Nusiųsti dokumentą ar nuotrauką el. paštu}
uses: [email-address, take-photo]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite „Gmail“ ir paspauskite **Sukurti**.
  - Eilutėje „Kam“ įrašykite gavėjo adresą, eilutėje „Tema“ – ką siunčiate.
  - Paspauskite sąvaržėlę **Pridėti** ir pasirinkite nuotrauką ar failą.
  - Patikrinkite, ar priedas matyti laiške, ir paspauskite **Siųsti**.
steps:
  - title: Kam to reikia
    kind: read
    text: Gavote tokį prašymą? Įvykdysite jį per kelias minutes. Pirmą, bandomąjį, laišką nusiųsite sau, tada – tikrą.
    example:
      got:
        from: Buhalterė Rasa
        text: 'Atsiųskite sąskaitos nuotrauką el. paštu: buhalterija@imone.example. Ačiū!'
  - title: Pradėkite laišką sau
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Atidarykite programėlę „Gmail“ ir paspauskite **Sukurti** (1) apačioje dešinėje.

      Pirmą laišką siųsite sau. Eilutėje „Kam“ įrašykite savo el. pašto adresą, eilutėje „Tema“ – „Bandymas“.
    image:
      src: media/shared/email/email-compose-phone.svg
      alt: 'Telefone el. laiškų sąrašas. 1 – apačioje dešinėje apibrėžtas mygtukas su pieštuku. Dešinėje jis padidintas.'
      marked: [Sukurti]
    tip: Naudojatės kitu el. paštu? Ieškokite pieštuko arba mygtuko „Naujas laiškas“.
  - title: Pradėkite laišką sau
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: Pirmą laišką iš „Gmail“ siųsite sau.
    there: Ten spustelėkite **Sukurti** (1). Eilutėje „Kam“ įrašykite savo el. pašto adresą, eilutėje „Tema“ – „Bandymas“.
    image:
      src: media/shared/email/email-compose-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje. 1 – viršuje kairėje apibrėžtas mygtukas su pieštuku.'
      marked: [Sukurti]
    tip: Naudojatės kitu el. paštu? Ieškokite pieštuko arba mygtuko „Naujas laiškas“.
  - title: Pridėkite nuotrauką
    kind: do
    only: [android, iphone]
    away: true
    text: Paspauskite sąvaržėlę **Pridėti** (1) viršuje, tada **Nuotraukos** (2) ir pasirinkite bet kurią nuotrauką.
    image:
      src: media/shared/email/email-attach-phone.svg
      alt: 'Telefonas su nauju laišku ir apačioje atsidariusiu meniu. Dešinėje padidinta: 1 – viršuje apibrėžta sąvaržėlė, 2 – meniu apibrėžta pirmoji eilutė su paveikslėliu.'
      marked: [Pridėti, Nuotraukos]
    tip: Dokumentas – ne nuotrauka? Vietoj eilutės „Nuotraukos“ pasirinkite „Failai“. Telefonas klausia, ar leisti „Gmail“ matyti nuotraukas? Leiskite.
  - title: Pridėkite nuotrauką
    kind: do
    only: [windows, mac, chromebook]
    text: Laiško apačioje spustelėkite sąvaržėlę **Pridėti** (1). Dukart spustelėkite bet kurią nuotrauką ar failą.
    image:
      src: media/shared/email/email-attach-computer.svg
      alt: 'Naujo laiško langas kompiuteryje. 1 – lango apačioje apibrėžta sąvaržėlė.'
      marked: [Pridėti]
    tip: Nerandate failo? Lango kairėje spustelėkite „Atsisiuntimai“ arba „Paveikslėliai“ („Mac“ – „Downloads“ arba „Photos“). Ten dažniausiai būna atsisiųsti failai ir nuotraukos.
  - title: Išsiųskite ir patikrinkite
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Pažiūrėkite, ar laiške matyti nuotrauka – tai priedas. Tada paspauskite rodyklę **Siųsti** (1) viršuje dešinėje.

      Po minutės laiškas su nuotrauka atsiras tarp jūsų gautų laiškų. Atsirado? Pavyko.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'Telefone naujas laiškas, jame – pridėta nuotrauka. 1 – viršuje dešinėje apibrėžta rodyklė. Dešinėje ji padidinta.'
      marked: [Siųsti]
    tip: Laiško nėra? Palaukite dar minutę ir patikrinkite, ar adresas eilutėje „Kam“ įrašytas be klaidų.
  - title: Išsiųskite ir patikrinkite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Pažiūrėkite, ar laiško apačioje matyti failo pavadinimas – tai priedas. Tada spustelėkite **Siųsti** (1).

      Po minutės laiškas atsiras tarp jūsų gautų laiškų. Atsirado? Pavyko.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'Naujo laiško langas, jame – pridėtas failas. 1 – apačioje kairėje apibrėžtas tamsus mygtukas.'
      marked: [Siųsti]
    tip: Laiško nėra? Palaukite dar minutę ir patikrinkite, ar adresas eilutėje „Kam“ įrašytas be klaidų.
  - title: Dabar – tikras dokumentas
    kind: do
    sensitive: true
    only: [android, iphone]
    away: true
    text: |
      Ką reikia nusiųsti: sąskaitą, prašymą, nuotrauką? Darykite tą patį, tik eilutėje „Kam“ įrašykite gavėjo adresą. Eilutėje „Tema“ parašykite, ką siunčiate, pavyzdžiui, „Sąskaita“.

      Prieš spausdami **Siųsti** (1), patikrinkite, ar priedas matyti laiške.
    image:
      src: media/shared/email/email-send-phone.svg
      alt: 'Telefone naujas laiškas, jame – pridėta nuotrauka. 1 – viršuje dešinėje apibrėžta rodyklė. Dešinėje ji padidinta.'
      marked: [Siųsti]
    tip: Adresą gavote žinute? Nukopijuokite jį ir įklijuokite – nesuklysite nė raide.
  - title: Dabar – tikras dokumentas
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    text: |
      Ką reikia nusiųsti: sąskaitą, prašymą, nuotrauką? Darykite tą patį, tik eilutėje „Kam“ įrašykite gavėjo adresą. Eilutėje „Tema“ parašykite, ką siunčiate, pavyzdžiui, „Sąskaita“.

      Prieš spustelėdami **Siųsti** (1), patikrinkite, ar priedas matyti laiške.
    image:
      src: media/shared/email/email-send-computer.svg
      alt: 'Naujo laiško langas, jame – pridėtas failas. 1 – apačioje kairėje apibrėžtas tamsus mygtukas.'
      marked: [Siųsti]
    tip: Adresą gavote žinute? Nukopijuokite jį ir įklijuokite – nesuklysite nė raide.
---
Kitame el. pašte ieškokite pieštuko (naujas laiškas) ir sąvaržėlės (priedas).
