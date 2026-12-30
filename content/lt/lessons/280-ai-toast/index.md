---
# Pamoka: tostas ar trumpa kalba šventei su DI pagalba (DI kuria). Ne mokinio tekstas.
# Kodėl ši pamoka: gimtadienis, jubiliejus, kolegos išlydėtuvės į pensiją – reikia pasakyti kelis žodžius, o jie
#   nesugalvojami. DI iš kelių faktų parašo juodraštį, o jūs jį pasidarote savą. Šalia – 07 (žinutė šeimai), 178
#   (atviruko paveikslėlis), 245 (dovanų idėjos), 203 (DI pataiso klaidas), 13 (kiek pasitikėti DI).
# Faktai: DI gali prisigalvoti smulkmenų, kurių nebuvo (13 pamoka), todėl tekstas ragina sakyti tik tai, kas tikra.
#   Šių prašymų „ChatGPT“ niekas nesiuntė – atsakymas gali būti kitoks nei 1 žingsnio pavyzdys.
# Paveikslėliai: „ChatGPT“ piešiniai, bendri su kitomis pamokomis (media/shared/chatgpt/); pasitikrinimui – taurės
#   (media/shared/toast/).
# Faktai, tikrinti 2026-12-28: „ChatGPT“ be paskyros – 05 pamokos antraštė (klausta gyvai 2026-12-23, neprisijungus).
# 2026-12-28, perėjus pamoką iš eilės: 1 žingsnis nebekartoja pavyzdžio užrašo; 3 žingsnyje – trumpesnis sakinys
#   rašyti; pasitikrinime vietoj asmens kodo – įtikimesnis neteisingas atsakymas (kad pavardės ir adreso nereikia,
#   sako 4 žingsnis).
id: 280-ai-toast
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokio ilgio ir tono tostą DI parašo"
order: 549
group: life
reviewed: 2026-12-27
title: Keli šilti žodžiai šventei? Tostą padės parašyti DI
summary: Gimtadienis, jubiliejus ar kolegos išlydėtuvės, o tinkamų žodžių nerandate? Kelis faktus ir vieną prisiminimą parašykite DI, tada juodraštį pataisykite savais žodžiais.
minutes: 4
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-toast]
uses: [copy-paste, ask-ai]
skills: {ai-toast: Parašyti tostą ar trumpą kalbą šventei padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Padėk parašyti šiltą, maždaug minutės tostą.“'
  - Pridėkite progą, kelis faktus apie žmogų ir vieną bendrą prisiminimą.
  - Per daug iškilminga? Paprašykite paprasčiau ir trumpiau.
  - Perskaitykite garsiai ir išbraukite tai, ko nesakytumėte savais žodžiais.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: tostas mamos jubiliejui'
    kind: read
    text: Kuo daugiau tikrų smulkmenų parašysite, tuo labiau tostas bus apie tą žmogų, o ne apie bet ką.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Padėk parašyti trumpą tostą mamos 60-mečiui. Ji – mokytoja, myli sodą ir kasmet užaugina didžiausius pomidorus gatvėje.
        - ai: |
            Mama, tiek metų mokei svetimus vaikus, o kantrybės vis tiek užtekdavo ir mums. Tavo pomidorai – didžiausi gatvėje. Gal todėl, kad su jais kalbi taip pat švelniai kaip su mumis. Už tave, mama: sveikatos ir dar daug derlingų vasarų!
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys tostą mūsų sugalvotai mamai. Pažiūrėkite, koks jis bus.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: 'Padėk parašyti šiltą, maždaug minutės tostą. Proga: mamos 60-metis. Ji – mokytoja, myli sodą ir kasmet užaugina didžiausius pomidorus gatvėje. Įdėk truputį humoro. Rašyk paprastai, kaip kalbama prie stalo, be iškilmingų žodžių.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys tostą mūsų sugalvotai mamai. Pažiūrėkite, koks jis bus.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Padėk parašyti šiltą, maždaug minutės tostą. Proga: mamos 60-metis. Ji – mokytoja, myli sodą ir kasmet užaugina didžiausius pomidorus gatvėje. Įdėk truputį humoro. Rašyk paprastai, kaip kalbama prie stalo, be iškilmingų žodžių.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite paprasčiau
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite: „Trumpiau ir paprasčiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Pridėkite ir savo prisiminimą, pavyzdžiui: „Įterpk, kaip ji mane mokė važiuoti dviračiu.“'
  - title: Paprašykite paprasčiau
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite: „Trumpiau ir paprasčiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Pridėkite ir savo prisiminimą, pavyzdžiui: „Įterpk, kaip ji mane mokė važiuoti dviračiu.“'
  - title: Dabar – jūsų šventė
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite progą, kelis faktus apie žmogų ir vieną bendrą prisiminimą. Pavardės ir adreso nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie žmogų ir paspauskite rodyklę.
    prompt: 'Padėk parašyti šiltą, maždaug minutės tostą. Įdėk truputį humoro. Rašyk paprastai, kaip kalbama prie stalo. Proga, žmogus ir vienas prisiminimas:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Perskaitykite tostą garsiai. Ko nesakytumėte savais žodžiais – išbraukite arba pakeiskite.
  - title: Dabar – jūsų šventė
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite progą, kelis faktus apie žmogų ir vieną bendrą prisiminimą. Pavardės ir adreso nereikia.
    there: Ten įklijuokite prašymą, po juo parašykite apie žmogų ir paspauskite Enter.
    prompt: 'Padėk parašyti šiltą, maždaug minutės tostą. Įdėk truputį humoro. Rašyk paprastai, kaip kalbama prie stalo. Proga, žmogus ir vienas prisiminimas:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Perskaitykite tostą garsiai. Ko nesakytumėte savais žodžiais – išbraukite arba pakeiskite.
---
DI kartais prisigalvoja istorijų, kurių nebuvo. Sakykite tik tai, kas tikra – tada tostas bus jūsų. Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question).
