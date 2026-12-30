---
# DI pamoka: DI vieną kartą parašo atsakymus į dažnus klientų klausimus; žmogus juos patikrina ir laiko užraše.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: kainos, darbo laikas, kaip atvykti ir ką atsivežti – tie patys klausimai kasdien; kiekvieną kartą
#   rašyti telefonu lėta, o atsakymai skiriasi. Paruošti, patikrinti atsakymai užraše nukopijuojami per kelias sekundes.
#   Pamokos 10 (atsakymas klientui) ir 246 (skelbimas apie paslaugas) šalia, 115 (užrašas telefone) – užrašų programėlė;
#   270 – modelis.
# Pavyzdys sugalvotas: autoservisas, tepalų keitimas, darbo laikas, registracija (be vardų, adresų ir telefonų).
id: 502-ai-ready-replies
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokius atsakymus DI parašys"
order: 771
group: work
reviewed: 2026-12-28
title: Klientai vis klausia to paties? DI parašys paruoštus atsakymus
summary: Kiek kainuoja, kada dirbate, ar reikia registruotis – tie patys klausimai kasdien. DI vieną kartą parašys atsakymus, o jūs juos patikrinsite ir išsaugosite užraše.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-ready-replies]
uses: [copy-paste, ask-ai]
skills: {ai-ready-replies: Paruošti atsakymus į dažnus klientų klausimus padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Parašyk trumpus, mandagius atsakymus į dažnus klientų klausimus.“ Po prašymu surašykite klausimus ir keliais žodžiais – savo atsakymus.'
  - Patikrinkite kainas ir laiką. Ko nesiūlote – ištrinkite.
  - Atsakymus išsaugokite užraše. Paklaus klientas – nukopijuokite atsakymą iš ten.
open: https://chatgpt.com
steps:
  - title: Kokį atsakymą verta turėti?
    kind: read
    text: Klientas žinute klausia, kiek kainuoja tepalų keitimas. Kurį atsakymą verta turėti paruoštą?
    compare:
      - text: '„Tepalų keitimas – nuo 40 eurų su tepalais ir filtru. Užsiregistruokite telefonu ar žinute, dirbame I–V nuo 8 iki 17 valandos.“'
        why: Tinka. Klientas sužino kainą ir kaip užsiregistruoti – klausti dar kartą nereikės.
        good: true
      - text: '„Priklauso.“'
        why: Klientas turės klausti dar kartą, o gal ir nueis kitur.
        good: false
      - text: '„Skambinkite.“'
        why: Ne kiekvienas gali skambinti darbo metu, o kainą parašyti greičiau.
        good: false
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ parašys atsakymus į mūsų sugalvotus klausimus.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: |
      Parašyk trumpus, mandagius atsakymus į dažnus klientų klausimus. Kiekvienam – 1–2 sakiniai, nieko nepridėk. Klausimai ir atsakymai: 1. Kiek kainuoja tepalų keitimas? Nuo 40 eurų su tepalais ir filtru. 2. Kada dirbate? I–V nuo 8 iki 17 valandos. 3. Ar reikia registruotis? Taip, telefonu arba žinute.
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
      „ChatGPT“ parašys atsakymus į mūsų sugalvotus klausimus.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Parašyk trumpus, mandagius atsakymus į dažnus klientų klausimus. Kiekvienam – 1–2 sakiniai, nieko nepridėk. Klausimai ir atsakymai: 1. Kiek kainuoja tepalų keitimas? Nuo 40 eurų su tepalais ir filtru. 2. Kada dirbate? I–V nuo 8 iki 17 valandos. 3. Ar reikia registruotis? Taip, telefonu arba žinute.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [android, iphone]
    text: |
      Patikrinkite kainą ir laiką: nuo 40 eurų, I–V nuo 8 iki 17 valandos. DI pridėjo, ko nesiūlote? Laukelyje (1) parašykite: „Ištrink tai, ko neparašiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Skamba per oficialiai? Parašykite „Paprasčiau, kaip kalbėčiau su klientu“.
  - title: Patikrinkite ir pataisykite
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Patikrinkite kainą ir laiką: nuo 40 eurų, I–V nuo 8 iki 17 valandos. DI pridėjo, ko nesiūlote? Laukelyje (1) parašykite: „Ištrink tai, ko neparašiau.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: Skamba per oficialiai? Parašykite „Paprasčiau, kaip kalbėčiau su klientu“.
  - title: Dabar – jūsų klausimai
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Užsirašykite 3–5 klausimus, kuriuos girdite dažniausiai, ir trumpai – savo atsakymus.
    there: Ten įklijuokite prašymą, po juo parašykite klausimus ir atsakymus ir paspauskite rodyklę.
    prompt: 'Parašyk trumpus, mandagius atsakymus į dažnus klientų klausimus. Kiekvienam – 1–2 sakiniai, nieko nepridėk. Klausimai ir atsakymai:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Palaikykite pirštą ant atsakymų, nukopijuokite juos ir įklijuokite į naują užrašą užrašų programėlėje.
  - title: Dabar – jūsų klausimai
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Užsirašykite 3–5 klausimus, kuriuos girdite dažniausiai, ir trumpai – savo atsakymus.
    there: Ten įklijuokite prašymą, po juo parašykite klausimus ir atsakymus ir paspauskite Enter.
    prompt: 'Parašyk trumpus, mandagius atsakymus į dažnus klientų klausimus. Kiekvienam – 1–2 sakiniai, nieko nepridėk. Klausimai ir atsakymai:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Atsakymus nukopijuokite ir išsaugokite dokumente ar laiške sau.
---
Kaip susikurti užrašą telefone, rodo pamoka [„Pirkinių sąrašas telefone“](lesson:115-shopping-list). Paklaus klientas – atidarykite užrašą, nukopijuokite atsakymą ir įklijuokite į žinutę.

Klientas parašė piktą ar neįprastą žinutę? Į ją atsakyti padės pamoka [„Mandagus ir greitas atsakymas klientui“](lesson:10-client-reply).
