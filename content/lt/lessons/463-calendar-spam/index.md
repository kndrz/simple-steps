---
# Telefono pamoka: kalendoriuje atsirado keistų įvykių („Telefonas užkrėstas!“, „Laimėjote prizą!“). Nespausti jų
#   nuorodų ir pašalinti šlamšto kalendorių. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčių svetainė įkalba paspausti „Leisti“ ar „Prenumeruoti“, ir telefono kalendorius prisipildo
#   gąsdinančių įvykių su nuorodomis. Kaimynės: 62 (kalendorius), 04 (sukčiai), 156 (leidimai).
# Faktai (skaityta 2026-12-28):
# - „iPhone“ naudotojo vadovas iph3d1110d4 (lietuviškai): „Kalendoriai“ › informacijos mygtukas prie prenumeruojamo
#   kalendoriaus › „Atsisakyti prenumeratos“; patvirtinti „Atsisakyti prenumeratos“ arba „Atsisakyti ir pranešti apie
#   nepageidaujamą turinį“. Atsisakyti galima tik prenumeruojamų kalendorių. „Apple“ 102444 (angliškai, „iOS 26“):
#   nepažįstamo žmogaus įvykiui – „Report Junk“, tada „Delete and Report Junk“; lietuviškų žodžių neradome, todėl
#   patarimas mygtuko neįvardija.
# - „Google“ kalendoriaus pagalba 12790228 (lietuviškai): meniu viršuje kairėje, „Kalendorių sąraše atžymėkite visus
#   kalendorius, kuriuos sukūrėte ne jūs“; kvietimams – „Nustatymai“ › „Bendrieji“ › „Kvietimų pridėjimas“ ›
#   „Pridėti kvietimus mano kalendoriuje“ › „Tik jei siuntėjas yra žinomas“.
# Paveikslėliai – piešiniai be žodžių (media/shared/calspam/).
id: 463-calendar-spam
status: published
unverified: "ekranai nupiešti pagal pagalbą"
order: 732
group: safe
reviewed: 2026-12-28
title: Kalendoriuje keisti įvykiai? Pašalinkite sukčių kalendorių
summary: Telefono kalendoriuje atsirado įvykių, kurių nekūrėte, – „Telefonas užkrėstas!“ ar „Laimėjote prizą!“? Tai sukčių šlamštas. Nespauskite jų nuorodų ir pašalinkite tą kalendorių.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [calendar-spam]
uses: [spot-scam]
skills: {calendar-spam: Pašalinti sukčių įvykius iš telefono kalendoriaus}
platforms: [android, iphone]
short:
  - Kalendoriuje gąsdinantys įvykiai, kurių nekūrėte? Tai sukčių šlamštas. Nespauskite jų nuorodų.
  - Telefonas neužkrėstas. Dažniausiai kurioje nors svetainėje buvo paspausta „Leisti“ ar „Prenumeruoti“.
  - „iPhone“ telefone atidarykite programėlę „Kalendorius“, paspauskite **Kalendoriai**, tada informacijos mygtuką prie keisto kalendoriaus ir **Atsisakyti prenumeratos**.
  - „Android“ telefone „Google“ kalendoriaus meniu nuimkite varnelę nuo keisto kalendoriaus. Nustatymuose leiskite kvietimus tik iš žinomų siuntėjų.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Kalendoriuje atsirado įvykių, kurių nekūrėte (1). Jie gąsdina ar vilioja – „Telefonas užkrėstas!“, „Laimėjote prizą!“ – ir siūlo paspausti nuorodą.
    image:
      src: media/shared/calspam/seen.svg
      alt: 'Du telefonai su kalendoriaus įvykių sąrašu. 1 – abiejuose apibrėžti du raudoni įvykiai su įspėjimo trikampiu.'
  - title: Ką daryti?
    kind: read
    text: Įvykyje rašoma, kad telefone virusas, o pašalinsite jį paspaudę nuorodą.
    compare:
      - text: Paspausti nuorodą
        why: Ji veda į sukčių svetainę. Ten bus prašoma sumokėti ar įdiegti programėlę.
        good: false
      - text: Nespausti ir pašalinti tą kalendorių
        why: Tinka. Telefonas neužkrėstas – tereikia atsikratyti šlamšto.
        good: true
  - title: Raskite keistą kalendorių
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite programėlę „Kalendorius“. Apačioje paspauskite **Kalendoriai** (1). Prie keisto kalendoriaus paspauskite informacijos mygtuką (2).
    image:
      src: media/shared/calspam/iphone-calendars.svg
      alt: 'Du „iPhone“ ekranai. 1 – kairėje, įvykių sąrašo apačioje, apibrėžtas vidurinis užrašas. 2 – dešinėje, kalendorių sąraše, apibrėžtas mygtukas su raide „i“ prie raudono kalendoriaus.'
      marked: [Kalendoriai]
  - title: Atsisakykite prenumeratos
    kind: do
    away: true
    only: [iphone]
    text: Apačioje paspauskite **Atsisakyti prenumeratos** (1). Patvirtinkite – pasirinkite „Atsisakyti ir pranešti apie nepageidaujamą turinį“. Šlamšto įvykiai dings.
    image:
      src: media/shared/calspam/iphone-unsubscribe.svg
      alt: '„iPhone“ ekranas su kalendoriaus nustatymais. 1 – apačioje apibrėžtas raudonas užrašas.'
      marked: [Atsisakyti prenumeratos]
    tip: Tokio užrašo nėra? Šlamštas atėjo kaip nepažįstamo žmogaus kvietimas. Paspauskite patį įvykį – apačioje bus mygtukas, kuriuo pranešite apie šlamštą.
  - title: Paslėpkite keistą kalendorių
    kind: do
    away: true
    only: [android]
    text: Atidarykite programėlę „Google“ kalendorius. Viršuje kairėje paspauskite meniu ženklą (1). Kalendorių sąraše nuimkite varnelę nuo kalendoriaus, kurio nekūrėte (2).
    image:
      src: media/shared/calspam/android-hide.svg
      alt: 'Du telefonai. 1 – kairėje viršuje apibrėžtas trijų brūkšnių ženklas. 2 – dešinėje, atidarytame meniu, apibrėžtas raudonas kalendorius su varnele.'
  - title: Leiskite kvietimus tik iš pažįstamų
    kind: do
    away: true
    only: [android]
    text: Tame pačiame meniu paspauskite „Nustatymai“, tada „Bendrieji“. Skiltyje „Kvietimų pridėjimas“ paspauskite „Pridėti kvietimus mano kalendoriuje“ ir pasirinkite **Tik jei siuntėjas yra žinomas** (1).
    image:
      src: media/shared/calspam/android-invites.svg
      alt: 'Telefono nustatymų puslapis su trimis pasirinkimais. 1 – apibrėžtas vidurinis, jis pažymėtas.'
      marked: [Tik jei siuntėjas yra žinomas]
    tip: Šlamštas vis tiek atsiranda? Patikrinkite, kurios programėlės gali naudoti kalendorių, ir atimkite leidimą iš nepažįstamų.
---
Kaip atimti leidimą iš programėlės, rasite [pamokoje apie leidimus](lesson:156-app-permissions). Kaip atpažinti kitas sukčių gudrybes – [pamokoje apie sukčius](lesson:04-scams).
