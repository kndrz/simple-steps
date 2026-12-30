---
# Saugumo pamoka: SMS „siuntinys sulaikytas – sumokėkite mokestį“ yra sukčių. Ne mokinio tekstas.
# Kodėl ši pamoka: tokios žinutės siunčiamos masiškai, suma maža (1–3 €), todėl žmonės nesusimąsto ir suveda kortelę.
# Faktai (skaityta 2026-12-26):
# - DPD Lietuva: kortelės duomenų žinutėmis neprašo ir mokėjimų nerenka (tv3.lt, „DPD perspėja: gavę tokią žinutę –
#   nepadarykite klaidos“, https://www.tv3.lt/naujiena/verslas/dpd-perspeja-gave-tokia-zinute-nepadarykite-klaidos-n1533058).
# - DHL: mokėjimo el. paštu ar SMS paprastai neprašo, išskyrus muitus ir mokesčius – tada atsiunčia vienkartinį
#   slaptažodį (https://www.dhl.com/lt-lt/home/poraste/informavimas-apie-sukciavima.html).
# - Kur pranešti ir ką daryti suvedus kortelę – kaip 4 pamokoje (bankas, policija 112).
# Žinutės siuntėjas ir adresas sugalvoti (….example). Paveikslėlis – 61 pamokos piešinys (media/shared/parcel/).
id: 195-parcel-fee-scam
status: published
order: 431
group: safe
reviewed: 2026-12-26
title: SMS „sumokėkite už siuntinį“? Pirma patikrinkite
summary: Žinutėje rašoma, kad siuntinys sulaikytas, ir prašoma sumokėti porą eurų. Kaip atpažinti apgaulę ir kur siuntą patikrinti patiems.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [parcel-scam]
skills: {parcel-scam: Atpažinti netikrą žinutę apie siuntinį}
uses: [spot-scam, parcel-locker]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žinutėje prašoma paspausti nuorodą ir sumokėti už siuntinį? Nespauskite – patikrinkite patys. Dažniausiai tai sukčiai.
  - Kurjeriai neprašo žinute sumokėti už pristatymą.
  - Siuntą patikrinkite patys – parduotuvės laiške arba kurjerio programėlėje.
  - 'Jau įrašėte kortelės duomenis? Iškart skambinkite savo bankui, tada – policijai: 112.'
country:
  short 4: 'the number to call the police in Lithuania (112)'
  step 4 tip: 'where to report a scam in Lithuania: epolicija.lt'
  step 3 tip: 'where to forward a scam text in Lithuania: the cyber security centre (1843)'
steps:
  - title: Siuntinys „sulaikytas“
    kind: read
    text: |
      Tokią žinutę gauna tūkstančiai žmonių vienu metu. Suma maža, kad nesusimąstytumėte. Nuoroda veda į netikrą puslapį, kuriame prašoma kortelės duomenų.
    example:
      got:
        from: Kurjeris
        text: 'Jūsų siuntinys sulaikytas. **Sumokėkite 1,99 €** iki šiandien 23:59: **kurjeris-siunta.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Siuntos tikrai laukiate. Ar mokėsite paspaudę nuorodą žinutėje?
    compare:
      - text: Paspausti nuorodą ir sumokėti – juk tik du eurai
        why: Sukčiams reikia ne dviejų eurų, o jūsų kortelės duomenų.
        good: false
      - text: Nespausti ir patikrinti siuntą patiems
        why: Tinka. Tikra siunta matyti ir be žinutės nuorodos.
        good: true
  - title: Patikrinkite siuntą patys
    kind: do
    away: true
    text: Parduotuvės laiške apie užsakymą paspauskite siuntos sekimo mygtuką (1). Ten matysite, kur siunta yra iš tikrųjų. Nieko neužsisakėte ir nieko nespaudėte? Žinutę ištrinkite.
    image:
      src: media/shared/parcel/parcel-track.svg
      alt: 'Du telefonai. 1 – laiške apie užsakymą apibrėžtas mėlynas mygtukas. Paskui puslapis su siuntos keliu: trys žali taškai ir vienas tuščias.'
    tip: Apie sukčių žinutę Lietuvoje praneškite Nacionaliniam kibernetinio saugumo centrui – telefonu 1843 arba svetainėje nksc.lt.
  - title: Jau įrašėte kortelės duomenis?
    kind: read
    text: |
      Iškart skambinkite savo bankui ant kortelės parašytu numeriu ir paprašykite ją užblokuoti. Žinutės netrinkite. Paskui praneškite policijai.
    tip: Lietuvoje policijai galite pranešti ir svetainėje epolicija.lt.
    warning: Skambina „bankas“ ir prašo kodo, kad „atšauktų mokėjimą“? Padėkite ragelį – tai tie patys sukčiai.
---
Tikras kurjeris rašo apie siuntą, kurios laukiate, ir sekimo numerį jau turite parduotuvės laiške. Muitą kartais tenka sumokėti ir iš tikrųjų – tada patikrinkite kurjerio programėlėje ar svetainėje, kurią atidarote patys, o ne paspaudę nuorodą. Daugiau sukčių ženklų – [4 pamokoje](lesson:04-scams).
