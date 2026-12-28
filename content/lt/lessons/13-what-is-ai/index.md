---
# Facts checked (not learner text):
# - AI "can produce incorrect or misleading outputs", often called a hallucination:
#   https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
# - What you write goes to the company; on personal plans chats are used to improve the AI by default, and
#   "Human reviewers ... review some of the data" (step 3's line on passwords, PINs and ID numbers):
#   https://help.openai.com/en/articles/7730893-data-controls-faq, https://support.google.com/gemini/answer/13594961
# - chatgpt.com in a phone's browser, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie
#   window first, „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (the Open key names it).
# - Step 1: „Kiek laiko virti cepelinus?“ asked live 2026-12-24 on chatgpt.com, signed out, in Lithuanian, at
#   360 x 640 (Chromium set up as a phone, not a real phone). ChatGPT answered right: „apie 25–35 minutes nuo tada,
#   kai vanduo vėl užverda ir cepelinai iškyla į paviršių“. So the wrong answer of step 1 is made up and stands under
#   „DI programėlė“, never under a product's name (builder rule 6).
# - The right time, read 2026-12-24 in two recipes (not a search summary): LRT's recipe for World Cepelinai Day,
#   "boil … for 30–40 minutes" (https://www.lrt.lt/en/news-in-english/19/1337712/world-cepelinai-day-how-make-the-potato-royalty-dish-at-home),
#   and a food expert's tips on alkas.lt, „virkite maždaug pusvalandį“, longer for big ones
#   (https://alkas.lt/2021/11/02/keletas-gudrybiu-gaminant-cepelinus). Hence „apie pusvalandį“ in step 1.
# - Step 2: its prompt asked live the same day with „Miestelis: Dusetos“. ChatGPT searched the web and listed five
#   things with links (the horse race on Lake Sartai, the lake, the art gallery, the church, the sculpture park):
#   nothing plainly wrong. So step 2 asks the learner to check, it does not promise a mistake; its text names a topic
#   the learner knows even better.
# - 2026-12-24, rewritten (See, Do, Your own, Test): 9 steps → 3: read, do, read. The theory ("it picks the next
#   word") is gone; what AI is good and bad at is step 3's two cards; the privacy steps are one line in step 3.
# - 2026-12-24, after the pre-merge walk: step 1 no longer says "tai" before the answer is seen; step 2's way on when
#   all five are right is in its text, not the tip; step 3 leads into its cards and gives the reason for the privacy
#   line (what you write goes to the company and is kept there: the sources above).
# - 2026-12-28, walked as a newcomer who comes here straight after lesson 05 (copy, paste and the arrow are
#   done there once): step 2's text now says what to do (ask, then check) before the question to copy; step 3
#   and short line 4 name the card number too and say who keeps what you write (the app's maker). chatgpt.com
#   itself could not be opened from the machine this was written on, so nothing was read live that day.
# Pictures: step 2 is lesson 12's paste Do block, split by device: ChatGPT's paste menu on a phone
#   (public/media/shared/chatgpt/phone-paste.svg), Ctrl and V on a computer (paste-computer.svg).
id: 13-what-is-ai
status: published
order: 13
group: ai
title: Kiek galima tikėti DI
summary: DI atsako užtikrintai, net kai klysta. Kada jam galima tikėti, o ką geriau pasitikrinti.
minutes: 5
recipe: understand
level: confident
ai-stage: understand
teaches: [ai-limits, ai-private-data]
uses: [ask-ai]
platforms: [android, iphone, windows, mac, chromebook]
reviewed: 2026-12-24
short:
  - DI atsako užtikrintai, net kai klysta.
  - 'Sveikinimas, vakarienės idėja ar skelbimo juodraštis: klaida nieko nekainuoja.'
  - 'Vaistai, pinigai, datos, telefono numeriai: pasitikrinkite kitur.'
  - Slaptažodžių, PIN kodų, asmens kodo ir kortelės numerio DI nerašykite.
explain:
  image: media/shared/explain/well-read-stranger.svg
  alt: Žmogus ir pagalbininkas prie stalo. Šalia pagalbininko – krūva knygų. Iš trijų jo eilučių dvi pažymėtos žalia varnele, viena – raudonu kryžiuku. Prie gretimo stalo kažkas užsirašinėja.
  lines:
    - DI – tarsi nepažįstamasis prie jūsų stalo, perskaitęs beveik viską.
    - 'Gera kompanija, kai reikia žodžių: paaiškinti, parašyti, išversti, sugalvoti.'
    - „Nežinau“ jis sako retai. Klaidingas atsakymas skamba taip pat užtikrintai.
    - Prie gretimo stalo kažkas užsirašinėja, ką sakote.
steps:
  - title: DI atsako užtikrintai – net kai klysta
    kind: read
    text: 'DI atsakė užtikrintai, bet klaidingai: cepelinai verdami apie pusvalandį.'
    example:
      app: DI programėlė
      turns:
        - me: Kiek laiko virti cepelinus?
        - ai: Virkite apie 10 minučių. Kai cepelinai iškyla į paviršių, jie jau paruošti.
  - title: Pagaukite DI klystant
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Apie savo miestelį žinote daugiau nei DI. Paklauskite ir patikrinkite, ar jis neklysta.
    prompt: 'Kuo garsus mano miestelis? Išvardyk penkis dalykus. Miestelis:'
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, prirašykite miestelį ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Visi teisingi? Paklauskite apie savo darbą ar pomėgį.'
  - title: Pagaukite DI klystant
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Apie savo miestelį žinote daugiau nei DI. Paklauskite ir patikrinkite, ar jis neklysta.
    prompt: 'Kuo garsus mano miestelis? Išvardyk penkis dalykus. Miestelis:'
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – ⌘ Cmd), paspauskite V, prirašykite miestelį ir spauskite rodyklę.
    image:
      src: media/shared/chatgpt/paste-computer.svg
      alt: '„ChatGPT“ kompiuteryje, adreso eilutėje – chatgpt.com. Pelės žymeklis – teksto laukelyje, apačioje klaviatūroje apibrėžti klavišai Ctrl ir V.'
      marked: [Ctrl, V]
    tip: '„Mac“ kompiuteryje laikykite nuspaudę Cmd ir paspauskite V. Visi teisingi? Paklauskite apie savo darbą ar pomėgį.'
  - title: Kada tikėti, kada tikrinti
    kind: read
    text: 'Ne kiekviena klaida kainuoja vienodai. Ir dar: viską, ką parašote DI, gauna ir saugo jį sukūrusi įmonė. Todėl slaptažodžių, PIN kodų, asmens kodo ir kortelės numerio nerašykite.'
    compare:
      - text: Sveikinimas, vakarienės idėja, skelbimo juodraštis
        why: Klaida nieko nekainuoja.
        good: true
      - text: Vaistai, pinigai, datos, telefono numeriai
        why: 'Klaida kainuoja. Pasitikrinkite kitur: vaistinėje, banke, oficialioje svetainėje.'
        good: false
---
DI per kelias sekundes atsako beveik į bet kokį klausimą. Dažniausiai teisingai, bet ne visada.

Klaidingas atsakymas skamba taip pat užtikrintai kaip teisingas. Todėl svarbius dalykus pasitikrinkite.
