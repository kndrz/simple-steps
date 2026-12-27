---
# Saugumo pamoka: reklama, kurioje žinomas žmogus žada pelną. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - Kaip tai veikia: reklamoje – žinomo asmens nuotrauka ir rekomendacijos, dažnai suklastotos, „investavimo
#   galimybė su maža rizika“; susidomėjusį (spustelėjus nuorodą ar užpildžius formą) kalbina ir ragina investuoti
#   vis daugiau. DI sukuria netikrus vaizdo įrašus, nuotraukas ar garsą, imituojančius kieno nors balsą ar veidą
#   (pvz., žinomo asmens): Europos priežiūros institucijų (EBA, EIOPA, ESMA) atmintinė „Internetinės finansinės
#   apgaulės ir sukčiavimas dirbtinio intelekto pasaulyje“ (2025), paskelbta https://www.lb.lt/lt/kaip-galiu-apsisaugoti .
#   Ten pat: nedelsiant kreiptis į banką, pranešti policijai; saugotis „pakartotinio išviliojimo“ – „už mokestį“
#   žadama atgauti pinigus (testo 3 klausimas).
# - „Nedelsdami kreipkitės į savo mokėjimo paslaugų teikėją“, finansų įstaigos kai kuriais atvejais dar gali
#   sustabdyti mokėjimą; sukčiai žada grąžinti pinigus, jei pervesite dar: https://www.lb.lt/lt/pakliuvau-sukciams-ka-daryti
#   (atnaujinta 2026-07-30).
# - Lietuvos bankas skelbia sąrašą „Nelegalias finansines paslaugas siūlančios interneto svetainės“ (2 žingsnio
#   patarimas): https://www.lb.lt/illegalwww
# - 2 žingsnio klausimas užduotas 2026-12-24 chatgpt.com, neprisijungus, lietuviškai, 360 x 640 ekrane (Chromium
#   kaip telefonas, ne tikras telefonas), žodis žodin. „ChatGPT“ atsakė: „Taip – ši reklama turi labai daug
#   sukčiavimo požymių“, išvardijo visas penkias vietas (žinomas veidas ir DI vaizdo įrašai, nerealus pelnas,
#   „Jokios rizikos!“, „Liko 9 vietos“, „Palikite numerį“) ir patarė numerio nepalikti. Prieš tai atsivėrė slapukų
#   langas „Naudojame slapukus“, mygtukai „Atmesti nebūtinus“ / „Priimti visus“ (jį įvardija Atidaryti mygtukas).
# - 2026-12-24 perrašyta („See, Do, Your own, Test“): 5 žingsniai (spot, read, do su „Try it“, read, read) → 3:
#   read, do, read. 1 ir 3 žingsniai – read, ne spot: spot žingsniui reikia paveikslėlio (taisyklė kind), o
#   paveikslėlis ir pavyzdys viename žingsnyje negali būti (taisyklė example).
# - 2026-12-24, po peržiūros prieš sujungimą: savo reklamą mokinys aprašo DI savais žodžiais (vaizdo reklamos žodžių
#   nukopijuoti dažnai neįmanoma); 2 žingsnio piešinys rodo įklijavimą telefone ir kompiuteryje greta
#   (media/shared/chatgpt/paste-devices.svg); Lietuvos banko sąrašas – atskiras patarimo sakinys.
# Reklama, žmonės ir sumos išgalvoti: jokių tikrų vardų ar įmonių. Netikras žinutes ir skambučius moko 4 pamoka.
id: 30-fake-ads
status: published
order: 30
group: safe
reviewed: 2026-12-24
title: 'Netikra reklama: žinomas žmogus žada pelną'
summary: Reklamoje žinomas žmogus žada pelną be rizikos ir prašo palikti numerį. Kaip tokią reklamą atpažinti ir ką daryti.
minutes: 5
recipe: stay-safe
level: everyday
teaches: [spot-fake-ad]
uses: [spot-scam]
short:
  - Reklamoje žinomas žmogus žada didelį pelną be rizikos? Taip dirba sukčiai.
  - Vaizdo įrašas ir balsas nieko neįrodo. Juos gali sukurti DI.
  - 'Abejojate? Žemiau paspauskite **Atidaryti chatgpt.com**, savais žodžiais aprašykite reklamą ir paklauskite: „Ar tai sukčiai?“'
  - Numerio nepalikite. Paskambino „konsultantas“? Padėkite ragelį.
  - Jau pervedėte pinigų? Tuoj pat skambinkite savo bankui.
open: https://chatgpt.com
explain:
  diagram: before-after
  before: [newspaper]
  after: [{show: file-text, look: amber}]
  alt: Pilkas laikraštis, rodyklė ir geltonas lapas.
  lines:
    - Tai kaip lankstinukas pašto dėžutėje su garsaus žmogaus nuotrauka iš laikraščio.
    - Nuotrauką iškirpti ir priklijuoti gali bet kas.
    - Pats žmogus apie tą lankstinuką nieko nežino.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 2 tip: 'the list of the national financial supervisor, the Bank of Lithuania: websites that offer illegal financial services'
steps:
  - title: Pažiūrėkite į šią reklamą
    kind: read
    text: |
      Netikrą reklamą išduoda trys ženklai: žinomas žmogus, pelnas be rizikos, prašymas palikti numerį. Kalba pats, savo balsu? Ir veidą, ir balsą gali sukurti DI.
    example:
      got:
        from: Reklama
        text: '**Žinomas laidų vedėjas**: „Įnešiau 250 €, po mėnesio atsiėmiau 4000 €.“ **Jokios rizikos!** Liko 9 vietos. **Palikite numerį**, konsultantas paskambins.'
    tip: Žinomas žmogus šios reklamos nematė. Jo nuotrauką sukčiai paėmė be leidimo.
  - title: Paklauskite DI
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      DI paaiškins, kas šioje reklamoje įtartina.
    there: Ten įklijuokite tekstą į laukelį ir spauskite rodyklę.
    prompt: |
      Mačiau šią reklamą. Ar tai sukčiai? Kas čia įtartina?
      Žinomas laidų vedėjas: „Įnešiau 250 €, po mėnesio atsiėmiau 4000 €.“ Jokios rizikos! Liko 9 vietos. Palikite numerį, konsultantas paskambins.
    image:
      src: media/shared/chatgpt/paste-devices.svg
      alt: '„ChatGPT“ telefone ir kompiuteryje. Telefone pirštas laikomas ant laukelio, meniu apibrėžtas pirmasis pasirinkimas – įklijuoti. Kompiuteryje pelės žymeklis – laukelyje, apibrėžti klavišai Ctrl ir V.'
      marked: [Įklijuoti, Ctrl, V]
    tip: |
      Telefone palaikykite pirštą ant laukelio: atsiras mažas meniu, jame paspauskite **Įklijuoti**. Kompiuteryje spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.

      Matėte panašią reklamą? Aprašykite ją DI savais žodžiais ir paklauskite: „Ar tai sukčiai?“

      Reklama veda į svetainę? Patikrinkite, ar jos nėra Lietuvos banko nelegalių svetainių sąraše: [lb.lt/illegalwww](https://www.lb.lt/illegalwww).
  - title: Kas būtų, jei paliktumėte numerį
    kind: read
    text: |
      Palikus numerį, paskambina „konsultantas“. Jis ragina pervesti pinigų ar įdiegti programėlę, kad „padėtų“. Padėkite ragelį. Skambina dar? Vėl padėkite.
    example:
      call:
        - them: Čia jūsų investicijų konsultantė. Pradžiai užtenka 250 €, padiktuokite kortelės numerį.
        - me: Ne, ačiū.
    warning: 'Jau pervedėte pinigų? Tuoj pat skambinkite savo bankui (numeris – kortelėje): mokėjimą kartais dar galima sustabdyti.'
---
Taip apgaunami ir atsargūs žmonės: reklama atrodo tikra, o veidas pažįstamas.
