---
# Facts checked (not learner text):
# - ChatGPT works without an account; chats are not saved while logged out:
#   https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - "Kopijuoti" and "Įklijuoti" are the words Android and iOS show in Lithuanian when you hold a finger on text.
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at 360 x 640 (Chromium set up as a phone, not a
#   real phone): step 2's prompt, word for word. Step 1 shows the answer whole, emojis dropped. It answered with
#   „tu“ („Miela sese Rasa!“): kept.
# - Read off the same page that day: the greeting came in a card „Rašymas“ with two keys at its top right,
#   „Redaguoti“ (a pencil) and „Kopijuoti“ (two sheets); under the card a row of four small signs, the first from the
#   left „Kopijuoti atsakymą“ (two sheets), then „Geras atsakymas“, „Blogas atsakymas“, „Bendrinti“ (step 4 and its tip).
# - 2026-12-24, trimmed (See, Do, Your own, Test): 5 do steps → 4 steps: read, do, do, do. Step 2 is lesson 12's paste
#   Do block. Step 3 goes on in the same chat (no Open key), step 4 copies and sends.
# Pictures: drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/), shared by every language.
# Translating: translate ChatGPT's greeting in step 1 as it is, or ask step 2's prompt once in your language, signed
#   out, and use that answer. Rasa and Aldona are made-up names: use names common in your language.
id: 07-family-message
status: published
order: 7
group: talk
reviewed: 2026-12-24
title: Žinutė artimiesiems – padės DI
summary: Sveikinimas ar padėka per minutę. DI parašo pirmą variantą, o jūs pridedate savo vardą ir išsiunčiate.
minutes: 5
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft]
uses: [copy-paste, ask-ai]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros nereikia.
  - Parašykite, kam žinutė, kokia proga ir ką tas žmogus mėgsta.
  - Per oficialu? Parašykite **Paprasčiau**.
  - Po atsakymu spauskite du lapelius. Įklijuokite žinutę pokalbyje su tuo žmogumi, pridėkite savo vardą ir išsiųskite.
open: https://chatgpt.com
explain:
  diagram: flow
  parts:
    - helper
    - {show: file-text, look: amber}
    - {show: file-pen-line, look: blue}
    - send
  alt: 'Iš kairės į dešinę: pagalbininkas, jo parašytas geltonas lapas, tas pats lapas mėlynas su jūsų rašikliu ir popierinis lėktuvėlis – išsiųsta.'
  lines:
    - DI – tarsi draugas, kuris moka gražiai rašyti.
    - Pasakote, kam ir ką norite pasakyti. Draugas parašo pirmą variantą.
    - Per daug oficialu? Pasakykite – iškart gausite kitą variantą.
    - Jūs išbraukiate, pridedate savo eilutę, pasirašote. Žinutė išeina jūsų vardu.
steps:
  - title: 'Pažiūrėkite: sveikinimas sesei'
    kind: read
    text: Prieš siųsdama Aldona pabaigoje pridės „Iki šeštadienio!“ ir savo vardą.
    example:
      app: ChatGPT
      turns:
        - me: Parašyk trumpą, šiltą sveikinimą sesei Rasai 50 metų jubiliejaus proga. Ji mėgsta sodą.
        - ai: |
            Miela sese Rasa!

            Su gražiuoju 50-uoju jubiliejumi! Linkiu, kad gyvenimo sodas visada žydėtų spalvingiausiais žiedais, kad netrūktų saulės, džiaugsmo, sveikatos ir meilės. Tegul kiekviena diena atneša gražių akimirkų, o širdyje visuomet pavasaris!

            Apkabinu ir linkiu dar daug gražių, laimingų metų!
  - title: Pabandykite tą patį
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys sveikinimą per kelias sekundes.
    prompt: Parašyk trumpą, šiltą sveikinimą sesei Rasai 50 metų jubiliejaus proga. Ji mėgsta sodą.
    there: Ten palaikykite pirštą laukelyje, spauskite **Įklijuoti**, tada rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas teksto laukelyje. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Įklijuoti telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį, tada „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“).'
  - title: Dabar – jūsų žinutė
    kind: do
    text: |
      Tame pačiame pokalbyje parašykite (1), kam žinutė, kokia proga ir ką tas žmogus mėgsta. Tada spauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/phone-shorter.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po pirmuoju atsakymu 1 žymi laukelyje įrašytą, dar neišsiųstą prašymą, 2 – apvalų mygtuką su rodykle.'
      marked: [rodyklę]
    tip: Per oficialu? Parašykite **Paprasčiau**. Nieko kartoti nereikia – DI prisimena pokalbį.
  - title: Nukopijuokite ir išsiųskite
    kind: do
    away: true
    text: |
      Po atsakymu spauskite du lapelius. Atverkite pokalbį su tuo žmogumi programėlėje, kuria rašote žinutes, pvz., „Messenger“. Įklijuokite, pridėkite vardą ir išsiųskite.
    image:
      src: media/shared/chatgpt/phone-copy.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: po atsakymu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.'
    tip: Du lapeliai yra ir rėmelio „Rašymas“ viršuje – tinka bet kurie. Įklijuoti pokalbyje – palaikykite pirštą laukelyje ir spauskite **Įklijuoti**.
---
Sveikinimas, padėka ar užuojauta. DI parašo pirmą variantą, o jūs pridedate savo žodžių.

Žinutę siunčiate jūs, ne DI. Todėl paskutinis žodis visada jūsų.
