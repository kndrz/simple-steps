---
# DI pamoka: DI sudaro daržo sėjos ir sodinimo kalendorių pagal mėnesius. Ne mokinio tekstas.
# Kodėl ši pamoka: daržas – mėgstamas užsiėmimas, bet kada ką sėti namie, o kada sodinti lauke, sunku prisiminti;
# DI per minutę sudaro sąrašą pagal jūsų augalus ir sąlygas. Sudaryta kaip 269 ir 274 pamokos, su tais pačiais
# „ChatGPT“ piešiniais (media/shared/chatgpt/).
# Pavyzdys sugalvotas: jame tik bendrai žinomi dalykai (pomidorai sėjami namie kovą, į lauką – po šalnų).
# DI nežino šių metų orų ir sėklų veislės, todėl pamoka moko tikrinti prognozę (86 pamoka) ir sėklų pakelį.
id: 284-ai-garden
status: published
unverified: "šio prašymo „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, kokį kalendorių DI sudarys"
order: 553
group: life
reviewed: 2026-12-27
title: Kada ką sėti ir sodinti? DI sudarys daržo kalendorių
summary: Nežinote, kada sėti pomidorus ir kada juos sodinti lauke? DI sudarys kalendorių jūsų daržui pagal mėnesius.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-garden]
uses: [copy-paste, ask-ai]
skills: {ai-garden: Sudaryti daržo kalendorių padedant DI}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite, ką auginsite ir ar turite šiltnamį, ir paprašykite: „Sudaryk sėjos ir sodinimo kalendorių pagal mėnesius.“'
  - Paklauskite, ko nežinote, pavyzdžiui, kada sodinti česnakus.
  - Prieš sodindami lauke pažiūrėkite orų prognozę ir sėklų pakelį.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: trys daržovės'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. Prie kiekvieno mėnesio parašyta, ką daryti namie ir ką lauke.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Daržas lauke, šalnos būna iki gegužės pabaigos. Auginsiu pomidorus, agurkus ir svogūnus. Sudaryk kalendorių pagal mėnesius.
        - ai: |
            - Kovas: pomidorų sėklas pasėkite namie ant palangės.
            - Balandžio pabaiga: svogūnų sodinukus sodinkite lauke.
            - Gegužės pabaiga: agurkus sėkite lauke, kai sušils žemė.
            - Birželio pradžia: pomidorų daigus perkelkite į lauką.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ sudarys daržo kalendorių pagal mėnesius.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: 'Mano daržas lauke, šiltnamio neturiu, šalnos būna iki gegužės pabaigos. Auginsiu pomidorus, agurkus, morkas, svogūnus ir krapus. Sudaryk sėjos ir sodinimo kalendorių pagal mėnesius: ką sėti namie, ką lauke ir kada persodinti. Rašyk trumpai, sąrašu.'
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
      „ChatGPT“ sudarys daržo kalendorių pagal mėnesius.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: 'Mano daržas lauke, šiltnamio neturiu, šalnos būna iki gegužės pabaigos. Auginsiu pomidorus, agurkus, morkas, svogūnus ir krapus. Sudaryk sėjos ir sodinimo kalendorių pagal mėnesius: ką sėti namie, ką lauke ir kada persodinti. Rašyk trumpai, sąrašu.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paklauskite, ko nežinote
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kada sodinti česnakus ir kaip juos laikyti žiemą?“ Paspauskite rodyklę (2) – DI atsakys ir papildys kalendorių.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Turite šiltnamį? Parašykite: „Pomidorus auginsiu šiltnamyje – pataisyk kalendorių.“'
  - title: Paklauskite, ko nežinote
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite, pavyzdžiui: „Kada sodinti česnakus ir kaip juos laikyti žiemą?“ Paspauskite rodyklę (2) – DI atsakys ir papildys kalendorių.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: 'Turite šiltnamį? Parašykite: „Pomidorus auginsiu šiltnamyje – pataisyk kalendorių.“'
  - title: Dabar – jūsų daržas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, ką auginsite ir ar turite šiltnamį.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo daržą ir paspauskite rodyklę.
    prompt: 'Sudaryk mano daržo sėjos ir sodinimo kalendorių pagal mėnesius: ką sėti namie, ką lauke ir kada persodinti. Rašyk trumpai, sąrašu, be įžangos. Ką auginsiu ir kur:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Kalendorių nusikopijuokite į telefono užrašus – pavasarį nereikės jo ieškoti.
  - title: Dabar – jūsų daržas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Po prašymu parašykite, ką auginsite ir ar turite šiltnamį.
    there: Ten įklijuokite prašymą, po juo parašykite apie savo daržą ir paspauskite Enter.
    prompt: 'Sudaryk mano daržo sėjos ir sodinimo kalendorių pagal mėnesius: ką sėti namie, ką lauke ir kada persodinti. Rašyk trumpai, sąrašu, be įžangos. Ką auginsiu ir kur:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: Kalendorių galite atsispausdinti ir pasikabinti prie durų.
---
DI nežino, kokie orai bus šiais metais. Prieš sodindami lauke pažiūrėkite orų prognozę: ar nežadama šalnų. Kaip tai padaryti, rodo pamoka [„Sužinokite rytojaus orus“](lesson:86-weather).

Sėklų pakelyje parašytas laikas tinka būtent tai veislei, todėl jis svarbesnis už DI patarimą.
