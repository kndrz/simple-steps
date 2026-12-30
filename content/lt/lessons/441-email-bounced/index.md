---
# Pamoka: laiškas nepristatytas („Mail Delivery Subsystem“ pranešimas), nes adrese klaida. Ne mokinio tekstas.
# Kodėl ši pamoka: laišką naujam adresui (gydytojui, darbdaviui, mokyklai) išsiuntus su klaida, po minutės ateina
#   angliško pavadinimo siuntėjo pranešimas. Vieni mano, kad sugedo paštas, kiti jo neatidaro ir laukia atsakymo,
#   kuris neateis. Dažniausiai kalta viena raidė, taškas ar tarpas. Šalia – 01 (el. pašto adresas), 147 (šlamštas),
#   116 (persiųsti laišką), 51 (dokumentas el. paštu).
# Faktai (skaityta 2026-12-28):
# - „Gmail“ pagalba „Peradresuotų arba atmestų el. laiškų taisymas“ (https://support.google.com/mail/answer/6596?hl=lt):
#   siuntėjas „Mail Delivery Subsystem“ (mailer-daemon@googlemail.com), tema dažnai „Pristatymo būsenos pranešimas
#   (nepavyko)“; skyrius „Gavėjo el. pašto adresas neegzistuoja“: „El. pašto adrese yra rašybos klaida arba kita klaida
#   prieš simbolį „@“ arba po jo“ (pvz., „gmal.con“), kabutės, taškas gale, tarpai prieš ar po adreso; „Įsitikinkite, kad
#   turite dabartinį asmens el. pašto adresą, nes jo el. pašto adresas galėjo pasikeisti.“
# - Kiti el. pašto tiekėjai pranešimus siunčia kitais vardais, bet jų prasmė ta pati, todėl pamoka moko atpažinti
#   pranešimą ir patikrinti adresą. Pranešimo tema tikrame ekrane nematyta (unverified).
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/bounce/. Šalies faktų nėra.
id: 441-email-bounced
status: published
unverified: "Pranešimo tema paimta iš „Gmail“ pagalbos; lietuviško pranešimo tikrame ekrane niekas nematė"
order: 710
group: internet
reviewed: 2026-12-28
title: Gavote pranešimą, kad laiškas nepristatytas? Patikrinkite adresą
summary: Išsiuntus laišką, atėjo pranešimas iš siuntėjo „Mail Delivery Subsystem“? Laiškas gavėjo nepasiekė. Dažniausiai adrese yra klaida – ją pataisę, išsiųskite laišką dar kartą.
minutes: 2
recipe: how-to
level: everyday
teaches: [email-bounce]
skills: {email-bounce: Suprasti pranešimą apie nepristatytą laišką}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Pranešimas iš siuntėjo „Mail Delivery Subsystem“ reiškia, kad jūsų laiškas gavėjo nepasiekė.
  - Pranešime patikrinkite adresą, kuriuo siuntėte, – ar nėra praleistos raidės, nereikalingo taško ar tarpo.
  - Parašykite laišką dar kartą ir eilutėje „Kam“ įrašykite pataisytą adresą.
  - Adresas teisingas? Paskambinkite žmogui ir paklauskite, ar jo adresas nepasikeitė.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Išsiuntėte laišką, o po minutės gavote kitą – iš siuntėjo „Mail Delivery Subsystem“ (1). Dažnai jo tema – „Pristatymo būsenos pranešimas (nepavyko)“. Tai reiškia, kad jūsų laiškas gavėjo nepasiekė.
    image:
      src: media/shared/bounce/notice.svg
      alt: 'Telefone el. pašto programėlė. 1 – sąrašo viršuje apibrėžtas naujas laiškas su raudonu šauktuku vietoj apskrito ženklo.'
  - title: Ką darote?
    kind: read
    text: |
      Išsiuntėte dokumentus darbdaviui, o atėjo toks pranešimas. Ką darote?
    compare:
      - text: Siunčiu tą patį laišką dar kartą
        why: Ne. Jis vėl grįš – adresas juk tas pats.
        good: false
      - text: Patikrinu adresą
        why: Tinka. Dažniausiai kalta viena praleista ar sukeista raidė.
        good: true
  - title: Raskite klaidą
    kind: do
    away: true
    text: Atidarykite pranešimą – jame parašytas adresas, kuriuo siuntėte (1). Palyginkite jį su tuo, kurį jums davė žmogus, raidė po raidės.
    image:
      src: media/shared/bounce/address.svg
      alt: 'Atidarytas pranešimas su raudonu šauktuku. 1 – apibrėžta eilutė su adresu, padidinta: vienoje vietoje tarp raidžių tarpas, apvestas raudonai.'
    tip: 'Dažnos klaidos: praleista raidė (parašyta „gmal.com“, o turi būti „gmail.com“), taškas ar tarpas adreso gale.'
  - title: Išsiųskite dar kartą
    kind: do
    away: true
    text: Parašykite naują laišką. Eilutėje „Kam“ įrašykite pataisytą adresą (1), parašykite tekstą ir paspauskite **Siųsti** (2).
    image:
      src: media/shared/bounce/send.svg
      alt: 'Telefone naujas laiškas. 1 – viršuje apibrėžta adreso eilutė. 2 – viršuje dešinėje apibrėžtas mygtukas su popieriniu lėktuvėliu.'
      marked: [Siųsti]
    tip: Laiškas ilgas? Persiųskite išsiųstąjį laišką pataisytu adresu. Kaip tai padaryti, rodo pamoka „Atsakykite į laišką ar persiųskite jį“.
  - title: Laiškas vis tiek grįžta?
    kind: read
    text: |
      Adresas be klaidų, o laiškas vis tiek grįžta? Gal žmogus adresą pakeitė. Paskambinkite jam ir paklauskite naujo adreso.
    tip: Gavote tokį pranešimą, nors to laiško nesiuntėte? Nieko jame nespauskite ir jį ištrinkite.
---
Laukiate atsakymo, bet jo nėra? Gal jis pateko į šlamštą – kur pažiūrėti, rodo pamoka [„Laiškas neatėjo? Pažiūrėkite šlamšte“](lesson:147-email-spam).

Kaip persiųsti išsiųstą laišką kitu adresu, rodo pamoka [„Atsakykite į laišką ar persiųskite jį“](lesson:116-reply-forward-email).
