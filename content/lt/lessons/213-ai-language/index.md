---
# Pamoka: mokinys kalbasi su DI užsienio kalba – iš pradžių raštu, tada balsu. Ne mokinio tekstas.
# Kodėl ši pamoka: prieš kelionę ar naują darbą daug kas gėdijasi kalbėti. DI palaukia ir paaiškina klaidą.
#   79 pamokoje telefonas verčia už žmogų, čia žmogus kalba pats.
# Šaltiniai (kūrėjų puslapiai, atidaryti ir perskaityti 2026-12-26):
# - Kalbos treniruotė: „ChatGPT“ balso puslapis tarp naudojimo būdų mini „practice languages“, pavyzdys – „Help me practice
#   ordering an iced latte in Japanese“; balso ženklas – laukelio apačioje dešinėje (https://chatgpt.com/features/voice/).
# - Po vieną klausimą: „OpenAI“ švietimo naujienlaiškyje dėstytojos prašymas studentams: „Be my conversation partner on the
#   topic of internships. Ask one question at a time …“
#   (https://edunewsletter.openai.com/p/transforming-language-learning-with). Mūsų prašymas – mūsų.
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai
#   kurių gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - Balsas nemokamai, bet ribotai: „Free“ – „Limited access to Live 1.2 Quip. Limits may change.“; naršyklėje – „Select
#   Start Voice in the message box“, „If prompted, allow your browser to access your microphone“
#   (https://help.openai.com/en/articles/8400625-voice-mode-faq). Ar balsui reikia paskyros, puslapis nesako. Neprisijungus
#   mygtukas „Pradėti pokalbį balsu“ telefono pločio puslapyje matytas 2026-12-24 (žr. 16 pamoką), bet nespaustas.
#   Patikrinta dar kartą 2026-12-28: nemokamame plane – „Limited voice chats“ (https://chatgpt.com/pricing/); balso
#   ženklas – „tap the voice icon in the bottom right“ (https://chatgpt.com/features/voice/); pokalbis balsu vyksta tame
#   pačiame pokalbyje, telefone ir naršyklėje: „tapping or clicking on the 'waveform' icon next to ChatGPT's text field“
#   (https://www.engadget.com/ai/now-you-can-use-chatgpt-voice-without-leaving-your-chat-195000538.html, 2025-11-25).
#   Ar balsas veikia neprisijungus, nė vienas atidarytas puslapis nesako: pamoka lieka prie „gali reikėti paskyros“.
# - DI klysta: „Sometimes, it might sound confident—even when it's wrong“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth); juo negalima remtis kaip vieninteliu šaltiniu
#   ar vietoj specialisto (https://openai.com/policies/eu-terms-of-use/).
# - Be tikrų duomenų: „Please don't share any sensitive information in your conversations“
#   (https://help.openai.com/en/articles/6783457-what-is-chatgpt).
# Pokalbis 1 žingsnyje – mūsų sugalvotas, ne DI atsakymas; žingsnis ir pokalbio antraštė tai pasako. „ChatGPT“ nieko neklausėme.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms, media/shared/chatgpt/: lang-reply-*.svg (pokalbis trumpomis
#   eilutėmis, laukelyje – atsakymas), lang-own-*.svg (prašymas pilkas, po juo apibrėžta sava eilutė), lang-voice-*.svg
#   (tuščias laukelis, apibrėžtas ženklas su bangelėmis). 2 žingsnio piešiniai – iš 5 pamokos.
id: 213-ai-language
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI rašo tik po vieną sakinį ir klaidas aiškina lietuviškai. Nebandyta kalbėti balsu: ar tai veikia be paskyros, ar pokalbis balsu tęsia parašytąjį ir kaip atrodo jo ekranas"
order: 483
group: talk
reviewed: 2026-12-26
title: Mokykitės kalbėti angliškai su DI
summary: DI vaidina padavėją, o jūs angliškai užsisakote kavos. Suklydote? DI palauks ir paaiškins lietuviškai.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-language]
uses: [copy-paste, ask-ai]
skills: {ai-language: Mokytis kalbėti užsienio kalba su DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Tu – padavėjas, aš – klientas. Rašyk angliškai po vieną trumpą sakinį ir lauk atsakymo. Klaidas paaiškink lietuviškai.“'
  - Atsakykite trumpai. Nežinote žodžio? Parašykite jį lietuviškai.
  - Tikro vardo ir kitų savo duomenų nerašykite – sugalvokite netikrus.
  - DI gali suklysti. Žodžius apie vaistus ir sutartis patikrinkite žodyne arba paklauskite žmogaus.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: kava angliškai'
    kind: read
    text: DI vaidina padavėją, žmogus – klientą. Klaida paaiškinama lietuviškai, ir pokalbis tęsiasi.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Būk padavėjas, kalbėkime angliškai. Klaidas paaiškink lietuviškai.
        - ai: Hello! What would you like?
        - me: A coffee, please. How much it costs?
        - ai: |
            Klausiant reikia žodžio „does“: „How much does it cost?“

            It costs three euros. Would you like milk?
  - title: Pradėkite pokalbį kavinėje
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ bus padavėjas, jūs – klientas. Jis pasisveikins angliškai.
    there: Ten palaikykite pirštą ant laukelio, spauskite **Įklijuoti**, tada paspauskite rodyklę.
    prompt: Padėk man mokytis anglų kalbos, aš tik pradedu. Tu – padavėjas kavinėje, aš – klientas. Rašyk angliškai po vieną trumpą, lengvą sakinį ir palauk mano atsakymo. Jei suklysiu, trumpai paaiškink klaidą lietuviškai ir tęsk pokalbį. Pradėk.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Pradėkite pokalbį kavinėje
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ bus padavėjas, jūs – klientas. Jis pasisveikins angliškai.
    there: Ten spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), spauskite V, tada Enter.
    prompt: Padėk man mokytis anglų kalbos, aš tik pradedu. Tu – padavėjas kavinėje, aš – klientas. Rašyk angliškai po vieną trumpą, lengvą sakinį ir palauk mano atsakymo. Jei suklysiu, trumpai paaiškink klaidą lietuviškai ir tęsk pokalbį. Pradėk.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Atsakykite angliškai
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje parašykite trumpą atsakymą (1), pavyzdžiui, „Coffee with milk, please“. Spauskite rodyklę (2).

      Nežinote žodžio? Parašykite jį lietuviškai. DI gali suklysti: žodžius apie vaistus ir sutartis patikrinkite žodyne.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per sunku? Parašykite „Lengviau“. DI rašo daug iš karto? Parašykite „Tik po vieną sakinį“. Baigti galite bet kada.
  - title: Atsakykite angliškai
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje parašykite trumpą atsakymą (1), pavyzdžiui, „Coffee with milk, please“. Spauskite rodyklę (2).

      Nežinote žodžio? Parašykite jį lietuviškai. DI gali suklysti: žodžius apie vaistus ir sutartis patikrinkite žodyne.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Per sunku? Parašykite „Lengviau“. DI rašo daug iš karto? Parašykite „Tik po vieną sakinį“. Baigti galite bet kada.
  - title: Dabar – jūsų situacija
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kur prireiks kalbos – viešbutyje, darbe ar stotyje? Pokalbyje su „ChatGPT“ nerašykite tikro vardo ir numerių – sugalvokite netikrus.
    there: Ten įklijuokite prašymą, po juo parašykite savo situaciją ir spauskite rodyklę.
    prompt: 'Padėk man mokytis anglų kalbos, aš tik pradedu. Suvaidinkime pokalbį. Rašyk angliškai po vieną trumpą, lengvą sakinį ir palauk mano atsakymo. Jei suklysiu, trumpai paaiškink klaidą lietuviškai ir tęsk pokalbį. Mano situacija:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Viešbutyje prašau kito kambario, tu – administratorius.“ Mokotės kitos kalbos? Prašyme pakeiskite žodžius „anglų“ ir „angliškai“.'
  - title: Dabar – jūsų situacija
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Kur prireiks kalbos – viešbutyje, darbe ar stotyje? Pokalbyje su „ChatGPT“ nerašykite tikro vardo ir numerių – sugalvokite netikrus.
    there: Ten įklijuokite prašymą, po juo parašykite savo situaciją ir paspauskite Enter.
    prompt: 'Padėk man mokytis anglų kalbos, aš tik pradedu. Suvaidinkime pokalbį. Rašyk angliškai po vieną trumpą, lengvą sakinį ir palauk mano atsakymo. Jei suklysiu, trumpai paaiškink klaidą lietuviškai ir tęsk pokalbį. Mano situacija:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „Viešbutyje prašau kito kambario, tu – administratorius.“ Mokotės kitos kalbos? Prašyme pakeiskite žodžius „anglų“ ir „angliškai“.'
  - title: Pabandykite balsu
    kind: do
    only: [android, iphone]
    text: |
      Tame pačiame pokalbyje paspauskite bangeles laukelio dešinėje. Leiskite naudoti mikrofoną, tada kalbėkite angliškai.

      Nemokamai kalbėti galima ribotą laiką, gali reikėti nemokamos paskyros. Baigę uždarykite „ChatGPT“.
    image:
      src: media/shared/chatgpt/lang-voice-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: teksto laukelis tuščias, jo dešinėje apibrėžtas apvalus mygtukas su bangelėmis. Šalia jo – mikrofonas, jis neapibrėžtas.'
    tip: Bangelių nėra? Ištrinkite viską, kas parašyta laukelyje. Balsas neveikia ar nenorite prisijungti? Toliau rašykite, o DI sakinius skaitykite garsiai.
  - title: Pabandykite balsu
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Tame pačiame pokalbyje paspauskite bangeles laukelio dešinėje. Leiskite naudoti mikrofoną, tada kalbėkite angliškai.

      Nemokamai kalbėti galima ribotą laiką, gali reikėti nemokamos paskyros. Baigę uždarykite „ChatGPT“.
    image:
      src: media/shared/chatgpt/lang-voice-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelis tuščias, jo dešinėje apibrėžtas apvalus mygtukas su bangelėmis. Šalia jo – mikrofonas, jis neapibrėžtas.'
    tip: Bangelių nėra? Ištrinkite viską, kas parašyta laukelyje. Kompiuteris neturi mikrofono ar nenorite prisijungti? Toliau rašykite, o DI sakinius skaitykite garsiai.
---
Kalbėti drąsiau, kai pokalbį jau esate išbandę. Su DI galite klysti ir pradėti iš naujo.

DI kartais pataiso ne taip arba neteisingai paaiškina. Kasdieniam pokalbiui to užtenka, o svarbius žodžius patikrinkite žodyne arba paklauskite žmogaus.
