---
id: 12-scam-check
status: published
order: 12
group: safe
reviewed: 2026-12-20
title: Ar tai sukčiai? Pasitikrinkite žinutę ar skambutį su DI
summary: Keista SMS, el. laiškas ar skambutis. Prieš ką nors spausdami ar mokėdami per minutę gaukite antrą nuomonę.
minutes: 10
recipe: stay-safe
level: confident
ai-stage: check
teaches: [ai-second-opinion]
uses: [copy-paste, ask-ai, spot-scam]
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
# Pictures of the AI app (steps 3-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg),
# step 2 of a message on a phone (public/media/shared/phone/).
# Real screenshots are an option: capture/manual/12-scam-check.md.
short:
  - Nespauskite nuorodos, neperskambinkite ir neskubėkite. Sukčiai visada skubina.
  - 'Nukopijuokite žinutę. Žemiau paspauskite **Atidaryti chatgpt.com**. Slapukų langas? **Atmesti nebūtinus**. Įklijuokite ją ten arba aprašykite skambutį ir paklauskite: „Ar tai sukčiai? Kokie įspėjamieji ženklai?“'
  - DI gali suklysti. Jei reikalas susijęs su pinigais, patys paskambinkite bankui ar įmonei numeriu iš jų oficialios svetainės.
  - Kodų, slaptažodžių ir Smart-ID PIN nesakykite niekam – nei skambinančiam žmogui, nei DI.
open: https://chatgpt.com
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
  step 7 tip: 'where to report a scam in Lithuania: the cyber security centre 1843, 112, epolicija.lt'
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
      Skambutis ar žinutės nėra? Spauskite **Padariau, toliau**.

      Žinutė kitame įrenginyje? Atverkite šią pamoką jame. Palaikykite pirštą ant teksto, ne ant nuorodos. El. laiške patempkite žymeklius per reikalingas eilutes. Tada **Kopijuoti**.

      Kompiuteryje: pažymėkite pele, „Ctrl“ ir „C“ („Mac“ – „Cmd“ ir „C“).
    image:
      src: media/shared/phone/copy-message-link.svg
      alt: 'Žinutė nuo nežinomo siuntėjo su mėlyna nuoroda. Pirštas laikomas ant žodžių, ne ant nuorodos. Dešinėje padidinta: atsiradusiame meniu apibrėžta eilutė su dviem lapeliais.'
      marked: [Kopijuoti]
    tip: |
      Kaip pažymėti pele: paspauskite ties pirmuoju žodžiu, laikykite mygtuką ir veskite iki paskutinio žodžio.
  - title: Įklijuokite tekstą į DI programėlę
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Spauskite **Atidaryti chatgpt.com**. Slapukų langas? **Atmesti nebūtinus**.

      Skambutis ar žinutės nėra? Spauskite **Padariau, toliau**.

      Palaikykite laukelį, **Įklijuoti**. Kompiuteryje: spustelėkite, „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“). Dar nesiųskite.

      Įklijuokite tik reikalingas eilutes – be vardų ir sąskaitų numerių.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: |
      Galite atsidaryti ir kitą DI programėlę. Dar nenaudojote DI? Vėliau peržiūrėkite pamoką „Pirmasis klausimas dirbtiniam intelektui“.
  - title: Paklauskite, ar tai sukčiai
    kind: do
    text: |
      Skambutis? Aprašykite: kas skambino, ko prašė. Žinutės nėra? Parašykite: **Gavau žinutę: sumokėkite už siuntinį šiandien.**

      Po įklijuotu tekstu ar aprašymu parašykite: **Ar tai sukčiai? Kokie įspėjamieji ženklai? Ką man daryti?**

      Kompiuteryje nauja eilutė – „Shift“ ir „Enter“. Tada paspauskite rodyklę.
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
    kind: read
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
