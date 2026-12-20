---
id: 12-scam-check
status: published
order: 12
group: safe
title: Ar tai sukčiai? Pasitikrinkite žinutę ar skambutį su DI
summary: Keista SMS, el. laiškas ar skambutis. Prieš ką nors spausdami ar mokėdami per minutę gaukite antrą nuomonę.
minutes: 10
recipe: stay-safe
level: confident
ai-stage: check
teaches: [ai-second-opinion, copy-paste]
uses: [ask-ai, spot-scam]
# Facts checked 2026-12-14 (Lithuania):
# - Hang up, call the bank yourself on its official number, 112 for fraud: Lietuvos bankas and police,
#   https://www.lb.lt/lt/naujienos/pradedama-kampanija-padek-rageli-raginama-nesuteikti-sukciams-progos
# - Report fake messages and websites to NKSC (phone 1843, forms): https://www.nksc.lt/pranesti.html
# - Lost money: police, epolicija.lt or 112: https://policija.lrv.lt/lt/naujienos/pranesk-apie-sukciavima/
# - Smart-ID: nobody ever needs your PINs; do not confirm a request you did not start:
#   https://www.smart-id.com/help/faq/pin-codes/smart-id-asks-for-a-pin-code-without-you-initiating-the-authorisation/
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 3, rule first-visit).
# Pictures of the AI app (steps 3-6) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 2 of a message on a phone (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/12-scam-check.md.
short:
  - Nespauskite nuorodos, neperskambinkite ir neskubėkite. Sukčiai visada skubina.
  - 'Nukopijuokite žinutę į užrašus ir ten ištrinkite savo vardą ir numerius. Tada įklijuokite ją į DI arba aprašykite skambutį ir paklauskite: „Ar tai sukčiai? Kokie įspėjamieji ženklai?“'
  - 'DI gali suklysti: tikrą žinutę palaikyti apgavyste, o apgavystę – tikra. Jei reikalas susijęs su pinigais, patys paskambinkite bankui ar įmonei numeriu iš jų oficialios svetainės.'
  - Kodų, slaptažodžių ir Smart-ID PIN nesakykite niekam – nei skambinančiam žmogui, nei DI. Netikėtų Smart-ID užklausų netvirtinkite.
explain:
  image: media/shared/explain/second-opinion.svg
  alt: Už durų laukia nepažįstamasis su kepure – jis matyti pro durų langelį. Viduje žmogus su klausimu prieš atidarydamas rodo raštelį pagalbininkui.
  lines:
    - Kažkas už durų pasakoja istoriją apie pinigus. Prieš atidarydami parodote raštelį kaimynui.
    - 'Kaimynas tokių matė daug ir parodo ženklus: skubinimą, keistą nuorodą, prašymą mokėti.'
    - Kas iš tikrųjų stovi už durų, nemato ir kaimynas. Kartais jis suklysta.
    - Todėl kai kalba apie pinigus, bankui vis tiek paskambinate patys.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 4: Smart-ID, the Lithuanian e-ID app
  step 8 tip: 'where to report a scam in Lithuania: the cyber security centre 1843, 112, epolicija.lt'
steps:
  - title: Pirmiausia nieko nespauskite
    kind: read
    text: |
      Gavote keistą žinutę, el. laišką ar skambutį? Nuorodos nespauskite, neatsakykite ir neperskambinkite.

      Žinutė niekur nedings. Pasitikrinti užtruks minutę, o sukčiai kaip tik tikisi, kad skubėsite.

      Pavyzdys paveikslėlyje: nepažįstamas siuntėjas (1), skubinimas (2) ir nuoroda (3).
    image:
      src: media/shared/safety/scam-message.svg
      alt: Telefone – žinutė. Skaičiumi 1 pažymėtas nepažįstamas siuntėjas, 2 – eilutė su laikrodžiu, 3 – mėlyna nuoroda su raudonu kryželiu šalia.
  - title: Nukopijuokite žinutės tekstą
    kind: do
    away: true
    text: |
      Palaikykite pirštą ant žinutės teksto, ne ant nuorodos, kol atsiras meniu. Pasirinkite **Kopijuoti** arba du lapelius.

      Tokios žinutės neturite? Nukopijuokite šią išgalvotą: „Rita Jonaite, jūsų siuntinys sulaikytas. Sumokėkite 1,99 € per 24 valandas.“

      Tai buvo skambutis? Jį aprašysite 5 žingsnyje.
    image:
      src: media/shared/phone/copy-message-link.svg
      alt: 'Žinutė nuo nežinomo siuntėjo su mėlyna nuoroda. Pirštas laikomas ant žodžių, ne ant nuorodos. Dešinėje padidinta: atsiradusiame meniu apibrėžta eilutė su dviem lapeliais.'
      marked: [Kopijuoti]
    tip: |
      El. laiške ar išgalvotai žinutei pirštu pažymimas tik vienas žodis: patempkite žymeklius per visą tekstą.

      Kompiuteryje pažymėkite tekstą pele: paspauskite ties pirmuoju žodžiu, laikykite mygtuką ir veskite iki paskutinio žodžio. Tada kartu paspauskite „Ctrl“ ir „C“. „Mac“ kompiuteryje vietoj „Ctrl“ spauskite „Cmd“.
  - title: Pirma ištrinkite savo duomenis
    kind: do
    covers: true
    away: true
    text: |
      Išvalykite kopiją, kol DI jos nematė. Atsidarykite užrašus, naujame užraše palaikykite pirštą ir pasirinkite **Įklijuoti** (1).

      Ištrinkite savo vardą, adresą, asmens kodą, kortelės ir sąskaitos numerius. Tada pažymėkite visą tekstą ir pasirinkite **Kopijuoti** (2).

      Skambutis? Eikite į 5 žingsnį.
    image:
      src: media/shared/phone/note-delete-names.svg
      alt: 'Du telefonai su užrašais. 1: naujame užraše meniu virš piršto apibrėžta „įklijuoti“. 2: žinutė, vardas ir numeris išbraukti ir apibrėžti, viskas pažymėta, apibrėžta „kopijuoti“.'
    tip: |
      Nieko tokio nėra? Kopijuokite, kaip yra. Kad ištrintumėte, paspauskite iškart už žodžio, tada klaviatūros trynimo mygtuką – rodyklę su kryželiu. Kad pažymėtumėte visą tekstą, palaikykite ant jo pirštą ir patempkite žymeklius.

      Kompiuteryje įklijuokite tekstą į užrašų programą su „Ctrl“ ir „V“, trinkite su „Backspace“. Tada paspauskite „Ctrl“ ir „A“, po to „Ctrl“ ir „C“. „Mac“ kompiuteryje vietoj „Ctrl“ spauskite „Cmd“.
  - title: Įklijuokite tekstą į DI programėlę
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Palaikykite pirštą laukelyje ir pasirinkite **Įklijuoti** – kopiją be savo duomenų. Dar nesiųskite.

      Skambutis? Nieko neįklijuokite: eikite į 5 žingsnį.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: |
      Galite atsidaryti ir kitą DI programėlę. Dar nenaudojote DI? Pirmiausia peržiūrėkite [pirmojo klausimo pamoką](lesson:05-first-ai-question). Kompiuteryje paspauskite laukelį, tada „Ctrl“ ir „V“ kartu. „Mac“ kompiuteryje vietoj „Ctrl“ spauskite „Cmd“.
    warning: PIN ir slaptažodžių nerašykite.
  - title: Paklauskite, ar tai sukčiai
    kind: do
    text: |
      Po įklijuotu tekstu parašykite: **Ar tai sukčiai? Kokie įspėjamieji ženklai? Ką man daryti?**

      Kompiuteryje nauja eilutė – „Shift“ ir „Enter“.

      Tai buvo skambutis? Aprašykite jį savais žodžiais: kas skambino, ko prašė, kuo gąsdino.

      Tada paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/chatgpt/phone-send.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com, teksto laukelyje – įklijuotas tekstas ir klausimas. Dešinėje padidinta: apibrėžtas apvalus siuntimo mygtukas su rodykle.'
  - title: Perskaitykite atsakymą
    kind: do
    text: |
      DI išvardys, kas žinutėje įtartina: skubinimas, keista nuoroda, prašymas mokėti ar pasakyti kodą.

      Ko nors nesupratote? Klauskite toliau, pavyzdžiui: **Paaiškink paprasčiau.**
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: „ChatGPT“ telefone, viršuje – chatgpt.com. Viršuje dešinėje – jūsų klausimas, po juo – atsakymas. Dešinėje atsakymas padidintas ir apibrėžtas.
  - title: Dėl pinigų pasitikrinkite patys
    kind: do
    away: none
    text: |
      DI nemato, kas iš tikrųjų atsiuntė žinutę. Jis gali suklysti į abi puses: tikrą žinutę palaikyti apgavyste, o apgavystę – tikra.

      Jei kalbama apie pinigus, patys paskambinkite bankui ar įmonei. Numerį imkite iš kortelės arba oficialios svetainės, ne iš žinutės.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
  - title: Jei tai sukčiai
    kind: read
    text: |
      Į žinutę neatsakykite ir jos netrinkite: ji pravers policijai.

      Jau paspaudėte nuorodą, įvedėte duomenis ar sumokėjote? Skubiai skambinkite bankui (1), praneškite policijai (2) ir pakeiskite slaptažodžius (3). Daugiau – [pamokoje apie sukčius](lesson:04-scams/8).
    image:
      src: media/shared/safety/act-fast.svg
      alt: 'Trys žingsniai: 1 – skambutis bankui, 2 – skambutis policijai, 3 – senas raktas pakeičiamas nauju.'
    tip: Lietuvoje apie netikrą žinutę ar svetainę galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843. Jei praradote pinigų, skambinkite 112 arba praneškite svetainėje epolicija.lt.
---
DI – tai antra nuomonė per minutę. Sprendžiate vis tiek jūs.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.
