---
# Interneto pamoka: ištrinti naršymo istoriją telefone ar kompiuteryje, kai jau paieškojote (dovanos, ligos) bendrame
# įrenginyje. Ne mokinio tekstas. 89 pamoka (inkognito langas) padeda prieš naršant, ši – po.
# Faktai (skaityta 2026-12-26):
# - „Chrome“ kompiuteryje: „Viršuje dešinėje pasirinkite „Daugiau“ › „Ištrinti naršymo duomenis“; laikotarpis,
#   pvz., „Pastaroji valanda“ ar „Visas laikas“; „Slapukai ir kiti svetainių duomenys“; „Ištrinti duomenis“
#   („Chrome“ pagalba lietuviškai, https://support.google.com/chrome/answer/2392709?hl=lt&co=GENIE.Platform%3DDesktop).
#   Neištrinami: „Slaptažodžiai ir prieigos raktai“, „Paieškos istorija ir kita „Google“ veikla“ (ji „Google“
#   paskyroje), atsisiųsti failai lieka kompiuteryje (ta pati pagalba). „Ctrl“ + „Shift“ + „Delete“ („Mac“ –
#   „Command“ + „Shift“ + „Delete“) – „Chrome“ sparčiųjų klavišų sąrašas (answer/157179).
# - „Chrome“ „Android“: „Adreso juostos dešinėje palieskite „Daugiau“ › „Ištrinti naršymo duomenis“, „pasirinkite
#   trukmę ir palieskite „Ištrinti duomenis“ (numatyta – penkiolika minučių; ta pati pagalba, Android).
# - „iPhone“: „Nustatymai“ › „Programos“ › „Safari“ › „Clear History and Website Data“ › laikotarpis › „Clear
#   History“ (Apple 105082, angliškai). Mygtukas lietuviškai – „Išvalyti istoriją“ („Apple“ „iPhone“ vadovas
#   lietuviškai, https://support.apple.com/lt-lt/guide/iphone/iphacc5f0202/ios); „Safari“ nustatymų eilutės
#   lietuviško pavadinimo šaltinio neradome, todėl tekstas rodo vietą (mėlyna eilutė apačioje).
# - Kartu išsitrina ir svetainių duomenys: svetainės atjungia, o ši svetainė pamiršta įrenginyje laikomą pažangą,
#   jei jos neišsaugojote (2 pamoka). Todėl warning.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/history/).
id: 130-delete-history
status: published
order: 370
group: internet
reviewed: 2026-12-26
unverified: "„Chrome“ žodžiai ir „iPhone“ mygtukas „Išvalyti istoriją“ sutikrinti su lietuviška pagalba (2026-12-26); „iPhone“ „Safari“ nustatymų eilutė aprašyta pagal vietą, lietuviškai tikrame ekrane niekas nematė"
title: Ištrinkite naršymo istoriją
summary: Ieškojote dovanos bendrame kompiuteryje? Ištrinkite naršymo istoriją – kiti nematys, ko ieškojote.
minutes: 3
recipe: how-to
level: everyday
teaches: [delete-history]
uses: [private-window]
skills: {delete-history: Ištrinti naršymo istoriją}
platforms: [windows, mac, chromebook, android, iphone]
short:
  - Kompiuterio ar „Android“ telefono „Chrome“ naršyklėje paspauskite tris taškus, tada **Ištrinti naršymo duomenis**.
  - Pasirinkite laikotarpį, pavyzdžiui, „Pastaroji valanda“, ir paspauskite **Ištrinti duomenis**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Programos**, tada „Safari“, o apačioje – istorijos išvalymą.
  - Slaptažodžiai, žymės ir atsisiųsti failai lieka.
steps:
  - title: Dovana – staigmena
    kind: read
    text: Bendrame kompiuteryje ieškojote dovanos artimam žmogui. Kaip padaryti, kad jis jos nepamatytų iš anksto?
    compare:
      - text: Tiesiog uždaryti naršyklę
        why: Istorija lieka. Ji pasirodys, vos kas nors pradės rašyti adresą.
        good: false
      - text: Pašalinti visą naršyklę
        why: Per daug. Dingtų ir žymės, ir slaptažodžiai.
        good: false
      - text: Ištrinti naršymo istoriją
        why: Tinka. Ištrinsite tik tai, ko ieškojote.
        good: true
  - title: Atidarykite istorijos trynimo langą
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: „Chrome“ naršyklės viršuje dešinėje paspauskite tris taškus (1), tada **Ištrinti naršymo duomenis** (2).
    image:
      src: media/shared/history/history-menu-computer.svg
      alt: 'Naršyklės langas. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta eilutė su šiukšlinės ženklu.'
      marked: [Ištrinti naršymo duomenis]
    tip: Greičiau – laikydami nuspaustus Ctrl ir Shift („Mac“ – Cmd ir Shift), paspauskite Delete. Naudojatės kita naršykle? Jos meniu ieškokite žodžio „istorija“. „Mac“ kompiuterio naršyklėje „Safari“ paspauskite **[History]**, tada **[Clear History…]**.
  - title: Ištrinkite
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: Viršuje pasirinkite laikotarpį (1), pavyzdžiui, „Pastaroji valanda“. Tada paspauskite **Ištrinti duomenis** (2).
    image:
      src: media/shared/history/history-dialog-computer.svg
      alt: 'Naršyklėje atsidaręs langas. 1 – viršuje apibrėžtas laukelis su rodykle žemyn. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Ištrinti duomenis]
    warning: Kartu ištrinami ir svetainių duomenys. Prie svetainių teks prisijungti iš naujo, o ši svetainė pamirš jūsų pažangą, jei jos neišsaugojote.
  - title: Atidarykite istorijos trynimo langą
    kind: do
    only: [android]
    away: browser
    text: Naršyklės „Chrome“ viršuje dešinėje paspauskite tris taškus (1), tada **Ištrinti naršymo duomenis** (2).
    image:
      src: media/shared/history/history-menu-android.svg
      alt: 'Du „Android“ telefonai su svetaine. 1 – viršuje dešinėje trys taškai, šalia padidinti ir apibrėžti. 2 – atsidariusiame meniu apibrėžta eilutė su šiukšlinės ženklu.'
      marked: [Ištrinti naršymo duomenis]
    tip: Eilutės nematote? Meniu slinkite žemyn.
  - title: Ištrinkite
    kind: do
    only: [android]
    away: browser
    text: Apačioje atsidariusiame lange pasirinkite laikotarpį (1) ir paspauskite **Ištrinti duomenis** (2).
    image:
      src: media/shared/history/history-sheet-android.svg
      alt: 'Telefonas. Apačioje atsidaręs langas. 1 – viršuje apibrėžtas laukelis. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Ištrinti duomenis]
    warning: Kartu užsidarys ir atidaryti skirtukai – ir ši pamoka. Prie svetainių teks prisijungti iš naujo, o ši svetainė pamirš jūsų pažangą, jei jos neišsaugojote.
  - title: Atidarykite „Safari“ nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Programos** (1), tada **Safari** (2).
    image:
      src: media/shared/history/history-iphone-apps.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su keturių kvadratėlių ženklu. 2 – programų sąraše apibrėžta eilutė su kompaso ženklu.'
      marked: [Programos, Safari]
      unmarked: {Nustatymai: earlier}
    tip: 'Eilutės **Programos** nėra? Senesniame „iPhone“ **Safari** yra pačiame nustatymų sąraše.'
  - title: Raskite istorijos išvalymą
    kind: do
    only: [iphone]
    away: true
    text: Slinkite žemyn ir paspauskite mėlyną eilutę – istorijos ir svetainių duomenų išvalymą (1).
    image:
      src: media/shared/history/history-iphone-safari.svg
      alt: 'Telefonas su „Safari“ nustatymais. 1 – apačioje apibrėžta mėlyna eilutė.'
  - title: Išvalykite
    kind: do
    only: [iphone]
    away: true
    text: Pasirinkite laikotarpį (1). Tada paspauskite raudoną užrašą **Išvalyti istoriją** (2).
    image:
      src: media/shared/history/history-iphone-clear.svg
      alt: 'Telefonas su iššokusiu langu. 1 – viršuje apibrėžta eilutė su varnele. 2 – apačioje apibrėžtas raudonas užrašas.'
      marked: [Išvalyti istoriją]
    warning: Kartu ištrinami ir svetainių duomenys. Prie svetainių teks prisijungti iš naujo, o ši svetainė pamirš jūsų pažangą, jei jos neišsaugojote.
---
Slaptažodžiai, žymės ir atsisiųsti failai lieka. Jei esate prisijungę prie „Google“ paskyros, paieškas ji gali saugoti atskirai – jas tvarkysite paskyroje. Kitą kartą, kai nenorėsite palikti pėdsakų, iškart naršykite [inkognito lange](lesson:89-private-window).
