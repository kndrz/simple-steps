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
platforms: [android, iphone, windows, mac, chromebook]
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
  - 'Žemiau paspauskite **Atidaryti chatgpt.com**. Įklijuokite žinutę arba pridėkite jos ekrano kopiją ir paklauskite: „Ar tai sukčiai?“'
  - 'Prašo pinigų? Prieš mokėdami patys paskambinkite bankui ar įmonei.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/second-opinion.svg
  alt: Už durų laukia nepažįstamasis su kepure – jį matyti pro durų langelį. Viduje žmogus su klausimu prieš atidarydamas rodo raštelį pagalbininkui.
  lines:
    - Kažkas už durų pasakoja istoriją apie pinigus. Prieš atidarydami parodote raštelį kaimynui.
    - 'Kaimynas tokių istorijų matė daug ir parodo ženklus: skubinimą, keistą nuorodą, prašymą mokėti.'
    - Kas iš tikrųjų stovi už durų, nemato ir kaimynas. Kartais jis suklysta.
    - Todėl, kai kalbama apie pinigus, bankui vis tiek paskambinate patys.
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
            - Adresas nepanašus į tikros siuntų tarnybos adresą.

            Nuorodos nespauskite.
  - title: Dabar paklauskite patys
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atsakymo pradžioje DI pasakys, ar tai sukčiai, ir kodėl taip mano.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Gavau šią žinutę. Ar tai sukčiai?
      „Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Įklijuoti telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, tada „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“).'
  - title: Dabar paklauskite patys
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Atsakymo pradžioje DI pasakys, ar tai sukčiai, ir kodėl taip mano.
    there: Ten spustelėkite laukelį, paspauskite „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“), tada „Enter“.
    prompt: |
      Gavau šią žinutę. Ar tai sukčiai?
      „Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example“
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ naršyklės lange, viršuje – chatgpt.com. Apibrėžtame teksto laukelyje – kelios įklijuoto teksto eilutės, dešinėje – siuntimo rodyklė.'
    tip: 'Įklijuoti telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, tada „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“).'
  - title: Dabar – jūsų žinutė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Raskite keistą žinutę ir padarykite jos ekrano kopiją. Kodų ir slaptažodžių nesiųskite.
    prompt: Ar tai sukčiai? Kas čia įtartina ir ką man daryti?
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ar **Nuotraukų biblioteka** (3), įklijuokite klausimą.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
    tip: Nemokate padaryti ekrano kopijos? Kaip ją padaryti, rodo pamoka „Padarykite ekrano kopiją“. Įtartinas skambutis? Tiesiog jį aprašykite DI savais žodžiais.
  - title: Dabar – jūsų žinutė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Raskite keistą žinutę ir padarykite jos ekrano kopiją. Kodų ir slaptažodžių nesiųskite.

      Tada laukelyje po kopija parašykite (1): **Ar tai sukčiai? Kas čia įtartina ir ką man daryti?** Paspauskite rodyklę (2).
    there: Ten spustelėkite laukelį, „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“), parašykite klausimą.
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: Kopija – kompiuterio atmintyje, kol nukopijuosite ką nors kita. Kaip ją padaryti, rodo pamoka „Padarykite ekrano kopiją“. Įtartinas skambutis? Tiesiog jį aprašykite DI savais žodžiais.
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
