---
# Pamoka: mokinys išvardija, ką turi šaldytuve, o DI pasiūlo kelis patiekalus ir receptą žingsniais. Ne mokinio tekstas.
# Kodėl ši pamoka: linksmas, kasdienis DI naudojimas – vakarienė iš to, kas yra namie, be ėjimo į parduotuvę.
#   Kaimynės: 05 (pirmasis klausimas DI), 22 (receptas internete).
# Šaltiniai (atidaryti ir perskaityti 2026-12-27):
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai kurių
#   gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# - DI klysta: „it can produce incorrect or misleading outputs“
#   (https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth). Todėl gaminimo laiką tikrina pats žmogus.
# - Iškepti iki galo: „Cook food thoroughly, especially meat, poultry, eggs and seafood“; „For meat and poultry, make sure
#   that juices are clear, not pink“ (PSO Europa,
#   https://www.who.int/europe/news-room/fact-sheets/item/public-health-advice-on-food-safety-during-summer).
# - Ko nevalgote: DI to nežino, kol nepasakote; pavyzdys – „Be riešutų“ (pageidavimas, ne sveikatos duomenys).
# - 2026-12-28, perėjus pamoką naujoko akimis: PSO puslapis perskaitytas dar kartą (2026-12-27 kopija), abu sakiniai
#   tie patys. 4 žingsnio tekstas pirma pasako, ką paruošti (apžiūrėti šaldytuvą), tada – ko nevalgote; kad DI to
#   nežino, moko 2 klausimas.
# Pokalbis 1 žingsnyje – mūsų sugalvotas, ne DI atsakymas; žingsnis tai pasako. „ChatGPT“ nieko neklausėme.
# Sąrašas: 4 kiaušiniai, 3 bulvės, svogūnas, sūris, grietinė – iš jų išeina omletas, bulvių apkepas ir bulviniai blynai.
# Paveikslėliai – iš 225, 213 ir 203 pamokų (media/shared/chatgpt/): phone-paste.svg, type.svg, lang-reply-*.svg,
#   fix-own-*.svg.
id: 239-cook-with-ai
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI pasiūlo būtent tris patiekalus ir nurodo laiką"
order: 508
group: life
reviewed: 2026-12-27
title: Ką pagaminti iš to, kas yra šaldytuve? Paklauskite DI
summary: Šaldytuve keli produktai, o idėjų nėra? DI pasiūlys, ką pagaminti, ir parašys receptą žingsniais. Į parduotuvę eiti nereikės.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-cook]
uses: [copy-paste, ask-ai]
skills: {ai-cook: 'Paprašyti DI patiekalų iš to, kas yra namie'}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu. Prie kiekvieno parašyk, kiek užtruks.“'
  - Po prašymu išvardykite, ką turite šaldytuve ir spintelėje.
  - Patiko patiekalas? Paprašykite recepto trumpais žingsniais.
  - Ko nevalgote, pasakykite iš karto. Mėsą ir žuvį iškepkite iki galo, net jei DI parašė trumpesnį laiką.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: kas išeina iš kelių produktų'
    kind: read
    text: Šį pokalbį sugalvojome mes – DI gali atsakyti kitaip. Patiko kuris nors patiekalas? Paprašykite jo recepto.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: 'Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu: 4 kiaušiniai, 3 bulvės, svogūnas, sūris, grietinė.'
        - ai: |
            1. **Omletas su svogūnu ir sūriu** – apie 15 min.
            2. **Bulviniai blynai su grietine** – apie 30 min.
            3. **Bulvių apkepas su sūriu** – apie 50 min.
  - title: Išsiųskite mūsų sąrašą
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ pasiūlys patiekalų iš mūsų sugalvoto sąrašo. Pažiūrėkite, ką jis siūlo.
    there: Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.
    prompt: |
      Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu. Nieko nepirksiu, bet druskos, aliejaus ir prieskonių turiu. Prie kiekvieno parašyk, kiek užtruks.
      Turiu: 4 kiaušinius, 3 bulves, svogūną, gabalą sūrio, grietinės.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išsiųskite mūsų sąrašą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ pasiūlys patiekalų iš mūsų sugalvoto sąrašo. Pažiūrėkite, ką jis siūlo.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: |
      Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu. Nieko nepirksiu, bet druskos, aliejaus ir prieskonių turiu. Prie kiekvieno parašyk, kiek užtruks.
      Turiu: 4 kiaušinius, 3 bulves, svogūną, gabalą sūrio, grietinės.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Paprašykite recepto
    kind: do
    only: [android, iphone]
    text: |
      Laukelyje (1) parašykite: „Duok antro patiekalo receptą trumpais žingsniais.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Neturite orkaitės? Taip ir parašykite – DI pasiūlys ką kita. Žingsnių per daug? Parašykite „Trumpiau“.
  - title: Paprašykite recepto
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Laukelyje (1) parašykite: „Duok antro patiekalo receptą trumpais žingsniais.“ Paspauskite rodyklę (2).
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas prašymas, 2 – apvalus mygtukas su rodykle.'
    tip: Neturite orkaitės? Taip ir parašykite – DI pasiūlys ką kita. Žingsnių per daug? Parašykite „Trumpiau“.
  - title: Dabar – jūsų šaldytuvas
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Apžiūrėkite šaldytuvą ir spintelę. Ko nevalgote, irgi parašykite, pvz., „Be riešutų“.
    there: Ten įklijuokite prašymą, po juo parašykite, ką turite, ir paspauskite rodyklę.
    prompt: 'Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu. Nieko nepirksiu, bet druskos, aliejaus ir prieskonių turiu. Prie kiekvieno parašyk, kiek užtruks. Turiu:'
    image:
      src: media/shared/chatgpt/fix-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Mėsą ir žuvį iškepkite iki galo, net jei DI parašė trumpesnį laiką. Iškeptos mėsos sultys turi būti skaidrios, ne rausvos.
  - title: Dabar – jūsų šaldytuvas
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Apžiūrėkite šaldytuvą ir spintelę. Ko nevalgote, irgi parašykite, pvz., „Be riešutų“.
    there: Ten įklijuokite prašymą, po juo parašykite, ką turite, ir paspauskite Enter.
    prompt: 'Pasiūlyk 3 paprastus patiekalus tik iš to, ką turiu. Nieko nepirksiu, bet druskos, aliejaus ir prieskonių turiu. Prie kiekvieno parašyk, kiek užtruks. Turiu:'
    image:
      src: media/shared/chatgpt/fix-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtas jūsų parašytas tekstas.'
    tip: Mėsą ir žuvį iškepkite iki galo, net jei DI parašė trumpesnį laiką. Iškeptos mėsos sultys turi būti skaidrios, ne rausvos.
---
Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question). Norite pagaminti konkretų patiekalą? Kaip rasti jo receptą, rodo pamoka [„Raskite receptą internete“](lesson:22-find-a-recipe).
