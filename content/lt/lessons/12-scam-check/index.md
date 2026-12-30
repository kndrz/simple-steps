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
level: start
ai-stage: check
teaches: [ai-second-opinion]
uses: [copy-paste, ask-ai, spot-scam, screenshot]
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
# - 2026-12-24, beginner walk (round 1): a computer saw only phones. Steps 2 and 3 are written per device: phones
#   paste with a finger, computers with Ctrl and V; step 3 has one Android, one iPhone and one computer version, each
#   with its own drawing. On a computer the screenshot is on the clipboard (lesson 31), so the question is typed, not
#   copied: copying it would replace the screenshot. Pasting a picture on a computer may ask to sign in (lesson 28).
# - 2026-12-28, walked as a newcomer who has only asked AI one question: the texts above Copy fit a phone's first
#   screen, line 3 is shorter. Checked again that day: NKSC still gives phone 1843 and forms for a fake message or
#   website, and sends people who lost money to epolicija.lt (https://www.nksc.lt/pranesti.html); the police: end
#   the call, ring the bank on its official number, report fraud on 112
#   (https://vilnius.policija.lrv.lt/en/news/hang-up-information-campaign-urges-people-to-pause-and-deny-scammers-an-opportunity-77g).
# Pictures of the AI app are drawings of ChatGPT in a phone's and a computer's browser (public/media/shared/chatgpt/).
short:
  - Gavote keistą žinutę? Nieko joje nespauskite.
  - 'Žemiau paspauskite **Atidaryti chatgpt.com**. Įklijuokite žinutę arba jos ekrano kopiją ir paklauskite: „Ar tai sukčiai?“'
  - 'Prašo pinigų? Prieš mokėdami patys paskambinkite bankui ar įmonei.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/second-opinion.svg
  alt: Už durų laukia nepažįstamasis su kepure – jis matyti pro durų langelį. Viduje žmogus, prieš atidarydamas duris, klausia kaimyno ir rodo jam raštelį.
  lines:
    - Už durų kažkas prašo pinigų ir pasakoja graudžią istoriją. Prieš atidarydami pasitariate su kaimynu.
    - 'Kaimynas tokių matė daug ir parodo ženklus: skubinimą, keistą nuorodą, prašymą mokėti.'
    - Kas iš tikrųjų stovi už durų, nemato ir kaimynas. Kartais jis suklysta.
    - Todėl, kai kalbama apie pinigus, bankui vis tiek paskambinate patys.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 7 warning: the police number, 112
  step 7 tip: 'where to report a scam in Lithuania: the cyber security centre 1843, epolicija.lt'
steps:
  - title: Pažiūrėkite, kaip DI atpažįsta sukčius
    kind: read
    text: Žmogus įklijavo keistą žinutę ir paklausė DI. Štai ką DI atsakė.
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
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pirmiausia paklauskite apie pavyzdinę žinutę. DI padės pastebėti, kas joje įtartina.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada paspauskite rodyklę.
    prompt: |
      Gavau šią žinutę. Ar tai sukčiai?
      „Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Rodyklė dešinėje atsiranda tik įklijavus tekstą.
  - title: Dabar paklauskite patys
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pirmiausia paklauskite apie pavyzdinę žinutę. DI padės pastebėti, kas joje įtartina.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada rodyklę.
    prompt: |
      Gavau šią žinutę. Ar tai sukčiai?
      „Jūsų siuntinys laukia. Sumokėkite 1,99 € šiandien, kitaip jis bus grąžintas: siuntos-lt.example“
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas tekstas, dešiniajame jo krašte apibrėžtas apvalus mygtukas su rodykle.
  - title: Dabar – jūsų žinutė
    kind: do
    sensitive: true
    only: [android]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Padarykite keistos žinutės ekrano kopiją, be kodų ir slaptažodžių. Tokios nėra? Žingsnį praleiskite.
    prompt: Ar tai sukčiai? Kas čia įtartina ir ką man daryti?
    there: Ten spauskite **+** (1), **Nuotraukos** (2) ir kopiją. Įklijuokite klausimą, spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-android.svg
      alt: '„ChatGPT“ „Android“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu antroji eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Įtartinas skambutis? Tiesiog jį aprašykite DI savais žodžiais.
  - title: Dabar – jūsų žinutė
    kind: do
    sensitive: true
    only: [iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Padarykite keistos žinutės ekrano kopiją, be kodų ir slaptažodžių. Tokios nėra? Žingsnį praleiskite.
    prompt: Ar tai sukčiai? Kas čia įtartina ir ką man daryti?
    there: Ten spauskite **+** (1), **Nuotraukų biblioteka** (2) ir kopiją. Įklijuokite klausimą, spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-plus-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com. Dešinėje padidinta: 1 – pliusas teksto laukelio kairėje, 2 – virš jo atsidariusio meniu pirmoji eilutė su paveikslėliu.'
      marked: [+, Nuotraukų biblioteka]
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Įtartinas skambutis? Tiesiog jį aprašykite DI savais žodžiais.
  - title: Dabar – jūsų žinutė
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Padarykite keisto laiško ekrano kopiją, be kodų ir slaptažodžių. Tokio nėra? Žingsnį praleiskite.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Parašykite **Ar tai sukčiai?** (1), spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: „ChatGPT“ prašo prisijungti? Tinka nemokama paskyra.
  - title: Prašo pinigų? Paskambinkite patys
    kind: read
    text: |
      DI kartais suklysta. Prieš mokėdami paskambinkite bankui ar įmonei. Numerį raskite ant savo kortelės arba oficialioje svetainėje, ne žinutėje.
    warning: Jau sumokėjote ar pasakėte kodą? Iškart skambinkite bankui, paskui – policijai 112.
    image:
      src: media/shared/safety/call-back.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriuo šis numeris renkamas.
    tip: Lietuvoje apie netikrą žinutę ar svetainę galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843. Jei praradote pinigų, apie tai galite pranešti ir svetainėje epolicija.lt.
---
DI – tai antra nuomonė per minutę. Sprendžiate vis tiek jūs.
