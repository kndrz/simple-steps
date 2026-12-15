---
# Country: short line 4 (Smart-ID, the Lithuanian e-ID app). A fork names its own.
id: 12-scam-check
status: published
order: 12
group: safe
title: Ar tai sukčiai? Pasitikrinkite žinutę ar skambutį su DI
summary: Keista SMS, el. laiškas ar skambutis. Prieš ką nors spausdami ar mokėdami per minutę gaukite antrą nuomonę.
minutes: 10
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
# Pictures of the AI app (steps 3-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
# Real screenshots are an option: capture/manual/12-scam-check.md.
short:
  - Nespauskite nuorodos, neperskambinkite ir neskubėkite. Sukčiai visada skubina.
  - 'Nukopijuokite žinutę į DI arba aprašykite skambutį ir paklauskite: „Ar tai sukčiai? Kokie įspėjamieji ženklai?“'
  - DI gali suklysti į abi puses. Jei reikalas susijęs su pinigais, patys paskambinkite bankui ar įmonei numeriu iš jų oficialios svetainės.
  - Kodų, slaptažodžių ir Smart-ID PIN nesakykite niekam – nei skambinančiam žmogui, nei DI. Netikėtų Smart-ID užklausų netvirtinkite.
explain:
  image: media/shared/explain/second-opinion.svg
  alt: Už durų laukia nepažįstamasis su kepure – jis matyti pro durų langelį. Viduje žmogus su klausimu prieš atidarydamas rodo raštelį pagalbininkui.
  lines:
    - Kažkas už durų pasakoja istoriją apie pinigus. Prieš atidarydami parodote raštelį kaimynui.
    - 'Kaimynas tokių matė daug ir parodo ženklus: skubinimą, keistą nuorodą, prašymą mokėti.'
    - Kas iš tikrųjų stovi už durų, nemato ir kaimynas. Kartais jis suklysta.
    - Todėl kai kalba apie pinigus, bankui vis tiek paskambinate patys.
steps:
  - title: Pirmiausia nieko nespauskite
    text: |
      Gavote keistą žinutę, el. laišką ar skambutį? Nuorodos nespauskite, neatsakykite ir neperskambinkite.

      Žinutė niekur nedings. Pasitikrinti užtruks minutę, o sukčiai kaip tik tikisi, kad skubėsite.
    image:
      src: media/shared/safety/scam-message.svg
      alt: Telefone – žinutė. Skaičiumi 1 pažymėtas nepažįstamas siuntėjas, 2 – eilutė su laikrodžiu, 3 – mėlyna nuoroda su raudonu kryželiu šalia.
    confirm: false
  - title: Nukopijuokite žinutės tekstą
    text: |
      Palaikykite pirštą ant žinutės, kol atsiras meniu. Pasirinkite **Kopijuoti** arba dviejų lapelių ženklą.

      Pirštą laikykite ant teksto, ne ant nuorodos.

      Tai buvo skambutis? Tada kopijuoti nėra ko. Ketvirtame žingsnyje jį aprašysite savais žodžiais.
    image:
      src: media/shared/ai/copy-message.svg
      alt: Telefone – žinutė, ant kurios laikomas pirštas. Virš jos atsiradusiame meniu apibrėžtas kopijavimo ženklas – du lapeliai.
  - title: Įklijuokite tekstą į DI programėlę
    text: |
      Atsidarykite DI programėlę, pavyzdžiui, ChatGPT. Dar jos nenaudojote? Pirmiausia peržiūrėkite [pirmojo klausimo pamoką](lesson:05-first-ai-question).

      Palaikykite pirštą teksto laukelyje ir pasirinkite **Įklijuoti**.
    image:
      src: media/shared/ai/paste.svg
      alt: Telefonas, pirštas laikomas teksto laukelyje ekrano apačioje. Virš piršto atsiradusiame mažame meniu apibrėžtas įklijavimo pasirinkimas.
    warning: Prieš siųsdami ištrinkite iš teksto savo asmens kodą, kortelės ir sąskaitos numerius. Slaptažodžių ir PIN kodų DI nerašykite niekada.
  - title: Paklauskite, ar tai sukčiai
    text: |
      Po įklijuotu tekstu parašykite: **Ar tai sukčiai? Kokie įspėjamieji ženklai? Ką man daryti?**

      Skambutį aprašykite savais žodžiais: kas skambino, ko prašė, kuo gąsdino.

      Tada paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/ai/chat-send.svg
      alt: DI programėlė, teksto laukelyje – įklijuotas tekstas ir klausimas. Laukelio dešinėje apibrėžtas apvalus siuntimo mygtukas su rodykle.
  - title: Perskaitykite atsakymą
    text: |
      DI išvardys, kas žinutėje įtartina: skubinimas, keista nuoroda, prašymas mokėti ar pasakyti kodą.

      Ko nors nesupratote? Klauskite toliau, pavyzdžiui: **Paaiškink paprasčiau.**
    image:
      src: media/shared/ai/chat-answer.svg
      alt: Viršuje dešinėje – jūsų klausimas, po juo – DI atsakymas. Atsakymas apibrėžtas.
    confirm: false
  - title: Dėl pinigų pasitikrinkite patys
    text: |
      DI nemato, kas iš tikrųjų atsiuntė žinutę. Jis gali suklysti į abi puses: tikrą žinutę palaikyti apgavyste, o apgavystę – tikra.

      Jei žinutėje kalbama apie pinigus, patys paskambinkite bankui ar įmonei. Numerį imkite iš kortelės arba oficialios svetainės, ne iš žinutės.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
  - title: Jei tai sukčiai
    text: |
      Į žinutę neatsakykite. Siuntėją užblokuokite.

      Jau paspaudėte nuorodą, įvedėte duomenis ar sumokėjote? Tada skubiai darykite tai, kas aprašyta [pamokos apie sukčius paskutiniame žingsnyje](lesson:04-scams/8).
    image:
      src: media/shared/safety/act-fast.svg
      alt: 'Trys žingsniai: 1 – skambutis bankui, 2 – skambutis policijai, 3 – senas raktas pakeičiamas nauju.'
    tip: Lietuvoje apie netikrą žinutę ar svetainę galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843. Jei praradote pinigų, skambinkite 112 arba praneškite svetainėje epolicija.lt.
    confirm: false
---
DI – tai antra nuomonė per minutę. Sprendžiate vis tiek jūs.
