---
# Laiško pamoka: „Gmail“ laišką parašyti dabar, o išsiųsti vėliau – pasirinktu laiku. Ne mokinio tekstas.
# Kodėl ši pamoka: vakare parašytas laiškas klientui ar įstaigai geriau atrodo gautas ryte, o sveikinimą galima parašyti
#   iš anksto. 254 pamoka planuoja tik telefono žinutę.
# Faktai (skaityta 2026-12-28, „Gmail“ pagalba 9214606, hl=lt):
# - Telefone („Android“ ir „iPhone“): parašyti laišką, viršuje dešinėje „Daugiau“ (trys taškai) › „Suplanuoti
#   išsiųsti“ › pasirinkti laiką.
# - Kompiuteryje: „Sukurti“, parašyti laišką, apačioje kairėje šalia „Siųsti“ – rodyklė žemyn › „Suplanuoti išsiųsti“.
# - Suplanuoti laiškai – aplanke „Suplanuota“; atšaukti – atidaryti laišką ir „Atšaukti siuntimą“ (laiškas tampa
#   juodraščiu). Iki 100 suplanuotų laiškų; siunčiama pagal laiko juostą, kurioje planavote.
# - Siūlomų laikų lietuviškų pavadinimų neradome, todėl tekstas jų necituoja.
# Paveikslėliai – piešiniai be žodžių (media/shared/schedsend/).
id: 337-schedule-email
status: published
unverified: "„Gmail“ laikų pasirinkimo lango ir aplanko „Suplanuota“ lietuviškai tikrame ekrane niekas nematė"
order: 606
group: talk
reviewed: 2026-12-28
title: Parašykite laišką dabar – „Gmail“ išsiųs vėliau
summary: Laišką klientui baigėte vėlai vakare? „Gmail“ jį išsiųs pats – rytoj ryte ar kada pasirinksite.
minutes: 3
recipe: how-to
level: everyday
teaches: [schedule-email]
uses: [email-address]
skills: {schedule-email: Suplanuoti el. laiško siuntimą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Parašykite laišką kaip įprasta, bet nesiųskite.
  - Telefone viršuje paspauskite tris taškus, kompiuteryje – rodyklę šalia mygtuko „Siųsti“.
  - Pasirinkite **Suplanuoti išsiųsti** ir laiką.
  - Laiškas lauks aplanke „Suplanuota“ ir išeis pats.
steps:
  - title: Kada tai praverčia?
    kind: read
    text: Laišką parašote, kai turite laiko, o gavėjas jį gauna tada, kai jam patogu.
    compare:
      - text: Vakare parašytas laiškas, kurį klientas gaus 8 valandą ryto
        why: Tinka. Ryte laiškas bus sąrašo viršuje ir nepasimes.
        good: true
      - text: Sveikinimas, kuris turi atkeliauti gimtadienio rytą
        why: Tinka. Parašykite iš anksto – tikrai nepamiršite.
        good: true
      - text: Skubus laiškas, kurio laukiama dabar
        why: Jį siųskite iš karto, nieko neplanuodami.
        good: false
  - title: Atidarykite planavimą
    kind: do
    away: true
    only: [android, iphone]
    text: Parašykite laišką, bet nesiųskite. Viršuje dešinėje paspauskite tris taškus (1), tada **Suplanuoti išsiųsti** (2).
    image:
      src: media/shared/schedsend/menu-phone.svg
      alt: 'Du telefonai su naujo laiško langu. Pirmame 1 – viršuje dešinėje apibrėžti trys taškai. Antrame atsidarė meniu, 2 – apibrėžta pirmoji jo eilutė.'
      marked: [Suplanuoti išsiųsti]
  - title: Pasirinkite laiką
    kind: do
    away: true
    only: [android, iphone]
    text: Paspauskite vieną iš siūlomų laikų (1), pavyzdžiui, rytojaus rytą. Tada laiškas ir išeis.
    image:
      src: media/shared/schedsend/time-phone.svg
      alt: 'Telefone virš laiško – langas su keturiomis eilutėmis: trys siūlomi laikai ir eilutė su kalendoriaus ženklu. 1 – apibrėžta pirmoji eilutė.'
    tip: Reikia kito laiko? Paspauskite eilutę su kalendoriaus ženklu, pasirinkite dieną bei valandą ir patvirtinkite.
  - title: Atidarykite planavimą
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Parašykite laišką, bet nesiųskite. Spustelėkite rodyklę šalia mygtuko „Siųsti“ (1), tada **Suplanuoti išsiųsti** (2).
    image:
      src: media/shared/schedsend/menu-computer.svg
      alt: 'Kompiuterio ekrane – „Gmail“ ir naujo laiško langas. 1 – apačioje apibrėžta rodyklė šalia tamsaus siuntimo mygtuko. 2 – virš jo apibrėžta iškilusi eilutė.'
      marked: [Suplanuoti išsiųsti]
  - title: Pasirinkite laiką
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Spustelėkite vieną iš siūlomų laikų (1), pavyzdžiui, rytojaus rytą. Tada laiškas ir išeis.
    image:
      src: media/shared/schedsend/time-computer.svg
      alt: 'Kompiuterio ekrane virš „Gmail“ – langas su keturiomis eilutėmis: trys siūlomi laikai ir eilutė su kalendoriaus ženklu. 1 – apibrėžta pirmoji eilutė.'
    tip: Reikia kito laiko? Spustelėkite eilutę su kalendoriaus ženklu, pasirinkite dieną bei valandą ir patvirtinkite.
  - title: Laiškas laukia
    kind: do
    away: true
    only: [android, iphone]
    text: Viršuje kairėje paspauskite tris brūkšnelius ir pasirinkite **Suplanuota** (1). Ten laiškas lauks savo laiko (2).
    image:
      src: media/shared/schedsend/scheduled-phone.svg
      alt: 'Du telefonai. Pirmame atidarytas šoninis meniu, 1 – apibrėžta eilutė su popierinio lėktuvėlio ir laikrodžio ženklu. Antrame – vienas laiškas su raudonu laiku dešinėje, apibrėžtas (2).'
      marked: [Suplanuota]
    tip: Persigalvojote? Atidarykite laišką ir paspauskite „Atšaukti siuntimą“. Laiškas taps juodraščiu – galėsite jį taisyti.
  - title: Laiškas laukia
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Kairėje spustelėkite **Suplanuota** (1). Ten laiškas lauks savo laiko (2).
    image:
      src: media/shared/schedsend/scheduled-computer.svg
      alt: 'Kompiuterio ekrane – „Gmail“. 1 – kairėje apibrėžta eilutė su popierinio lėktuvėlio ir laikrodžio ženklu. 2 – dešinėje apibrėžtas vienas laiškas su raudonu laiku.'
      marked: [Suplanuota]
    tip: Tokios eilutės nėra? Kairėje spustelėkite „Daugiau“. Persigalvojote? Atidarykite laišką ir spustelėkite „Atšaukti siuntimą“.
---
Taip suplanuoti galima ir laišką su priedu. Kaip suplanuoti telefono žinutę, rodo pamoka [Parašykite žinutę dabar, išsiųskite vėliau](lesson:254-schedule-text).
