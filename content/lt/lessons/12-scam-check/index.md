---
id: 12-scam-check
status: published
order: 12
group: safe
reviewed: 2026-12-23
title: 'Ar tai sukčiai? Paklauskite DI'
summary: Keista žinutė, laiškas ar skambutis? DI per minutę pasako, kas įtartina.
minutes: 5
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
# Pictures of the AI app are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/).
short:
  - Gavote keistą žinutę? Nieko joje nespauskite.
  - 'Žemiau paspauskite **Atidaryti chatgpt.com**. Įklijuokite žinutę arba jos ekrano kopiją ir paklauskite: „Ar tai sukčiai?“'
  - 'Prašo pinigų? Prieš mokėdami patys paskambinkite bankui ar įmonei.'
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
  step 4 tip: 'where to report a scam in Lithuania: the cyber security centre 1843, 112, epolicija.lt'
steps:
  - title: Pažiūrėkite, kaip DI atpažįsta sukčius
    kind: read
    text: Štai ką DI pasakė apie keistą žinutę.
    example:
      app: ChatGPT
      got:
        from: Siuntų tarnyba
        text: 'Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example'
      turns:
        - me: Gavau šią žinutę. Ar tai sukčiai?
        - ai: |
            **Labai panašu į sukčius.**

            - Skubina mokėti šiandien.
            - Prašo mokėti per nuorodą.
            - Adresas nepanašus į tikros siuntų tarnybos.

            Nuorodos nespauskite.
  - title: Dabar paklauskite patys
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pradžioje DI pasakys, ar tai sukčiai, ir kodėl.
    there:
      android: Ten palaikykite pirštą laukelyje, spauskite **Įklijuoti**, tada rodyklę.
      iphone: Ten palaikykite pirštą laukelyje, spauskite **Įklijuoti**, tada rodyklę.
      computer: Ten spustelėkite laukelį, paspauskite Ctrl ir V, tada Enter.
    prompt: |
      Gavau šią žinutę. Ar tai sukčiai?
      „Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Įklijuoti telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, tada „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“).'
  - title: Dabar – jūsų žinutė
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Raskite keistą žinutę ir padarykite jos ekrano kopiją. Kodų ir slaptažodžių nesiųskite.
    prompt: Ar tai sukčiai? Kas čia įtartina ir ką man daryti?
    there:
      android: Ten spauskite **+** ir **Nuotraukos**, pasirinkite kopiją, įklijuokite klausimą, tada rodyklę.
      iphone: Ten spauskite **+**, tada **Nuotraukų biblioteka** ir kopiją. Įklijuokite klausimą, tada rodyklę.
      computer: Ten pirma įklijuokite kopiją (Ctrl ir V). Tada nukopijuokite klausimą, įklijuokite, Enter.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Apačioje apibrėžtas pliusas, virš jo atsivėrusiame meniu – antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: Nemokate padaryti ekrano kopijos? Parodo pamoka „Įstrigote ekrane? Parodykite jį DI“. Įtartinas skambutis? Tiesiog jį aprašykite DI savais žodžiais.
  - title: Prašo pinigų? Paskambinkite patys
    kind: read
    text: |
      DI kartais suklysta. Prieš mokėdami paskambinkite bankui ar įmonei. Numerį raskite ant savo kortelės arba oficialioje svetainėje, ne žinutėje.

      Jau sumokėjote ar pasakėte kodą? Iškart skambinkite bankui.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    tip: Lietuvoje apie netikrą žinutę ar svetainę galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843. Jei praradote pinigų, skambinkite 112 arba praneškite svetainėje epolicija.lt.
---
DI – tai antra nuomonė per minutę. Sprendžiate vis tiek jūs.
