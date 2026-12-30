---
# Interneto pamoka: vaizdo paieška – kur dar yra ta pati nuotrauka. Ne mokinio tekstas. Kaimynės: 97 pamoka (kas tai
# per daiktas, fotoaparatu), 38 pamoka (ar parduotuvė tikra), 12 pamoka (įtartina žinutė). Čia – tik nuotraukos kilmė.
# Faktai (visi puslapiai atidaryti ir perskaityti 2026-12-26):
# - „Google“ paieškos pagalba, „Search with an image on Google“ (lietuviškas adresas rodo tą patį anglišką tekstą):
#   „Android“, „Chrome“ – https://support.google.com/websearch/answer/1325808?hl=lt&co=GENIE.Platform%3DAndroid :
#   „Touch and hold the image. Tap Search image with Google Lens“, atsakymai apačioje; „Chrome“ numatytoji paieška turi būti „Google“.
#   Kompiuteris – …GENIE.Platform%3DDesktop : „Right-click the image. To show results in a sidebar, click Search with Google Lens“.
#   „iPhone“ – …GENIE.Platform%3DiOS : „open the Google app, Chrome app, or the Safari app. In the search bar, tap Google Lens“,
#   „To upload an existing image: Tap Photo picker. Select a photo“; „Chrome“ dar turi „Search image with Google“ palaikius paveikslėlį.
#   Atsakymuose – „Websites with the image or a similar image“.
# - „iPhone“ kelias – per išsaugotą nuotrauką, nes eilutę palaikius paveikslėlį tas puslapis
#   mini tik „Google“ ir „Chrome“ programėlėse, ne „Safari“. Kad „Safari“ nuotraukos
#   išsaugomos į „Nuotraukas“: https://support.apple.com/guide/iphone/iph120bd1b3b/ios („photos and videos you’ve saved from other
#   apps—like Messages, Safari, and Mail“). Meniu eilutės žodžių šis puslapis nesako, todėl tekstas moko ženklo (rodyklė žemyn).
# - Ką sako radinys: https://support.google.com/websearch/answer/14177408?hl=en – kada „Google“ galėjo pirmą kartą pamatyti
#   vaizdą, „can help you assess if the image was taken out of context“. Kad neradus nieko neįrodyta – mūsų išvada: paieška
#   rodo tik tai, ką „Google“ jau matė; puslapis to tiesiai nesako.
# - Lietuviški „Chrome“ žodžiai – iš pačios „Chrome“ vertimų („Chromium“ kodas, android_chrome_strings_lt.xtb: „Ieškoti vaizdo su
#   „Google Lens““; generated_resources_lt.xtb: „Ieškoti vaizdo naudojant „Google Lens““). Tikrame ekrane nematyti, todėl tekstas
#   remiasi tik žodžiais „Google Lens“.
# - „Edge“: https://explore.microsoft.com/en-us/edge/features/visual-search – „right-click on any image and choose icon Visual Search“.
# - Prisijungti nereikia: google.com be paskyros (2026-12-26, kompiuterio langas) rodo fotoaparato ženklą „Ieškoti pagal vaizdą“, o
#   vaizdo paieška be paskyros telefono lange paprašė tik slapukų pasirinkimo, kompiuterio lange – patvirtinti, kad ne robotas.
#   Pačių atsakymų taip nepamatėme. Bandomasis „iPhone“ langas (ne tikras telefonas) gavo supaprastintą google.com be ženklo.
# - Pratimui – „Mona Liza“ Vikipedijoje: tą patį paveikslą rodo daugybė svetainių, tad paieška tikrai ką nors ras.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lens/): lens-hold-* (palaikyti arba dešinysis mygtukas),
# lens-save-iphone, lens-pick-iphone, lens-found-* (atsakymai ir rasta svetainė).
id: 175-real-picture
status: published
order: 415
group: internet
reviewed: 2026-12-26
unverified: "Vaizdo paieškos meniu ir atsakymų tikrame lietuviškame telefone ar kompiuteryje niekas nematė; „iPhone“ fotoaparato ženklas „Safari“ naršyklėje žinomas tik iš „Google“ pagalbos"
title: Ar ši nuotrauka tikra? Raskite, kur ji dar yra
summary: Sukrėtė nuotrauka, vilioja prekė ar parašė naujas draugas? Vaizdo paieška parodys, kur ta nuotrauka jau buvo.
minutes: 4
recipe: how-to
level: everyday
teaches: [picture-search]
uses: [web-search]
skills: {picture-search: "Rasti, kur dar yra nuotrauka"}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Android“ telefone „Chrome“ naršyklėje palaikykite pirštą ant nuotraukos ir pasirinkite eilutę su „Google Lens“.
  - „iPhone“ telefone išsaugokite nuotrauką. „Google“ paieškos laukelyje paspauskite fotoaparato ženklą, tada nuotraukų ženklą ir ją pasirinkite.
  - Kompiuteryje, „Chrome“ naršyklėje, spustelėkite nuotrauką dešiniuoju pelės mygtuku ir pasirinkite eilutę su „Google Lens“.
  - Radote tą pačią nuotrauką sename straipsnyje ar kitu vardu? Ji paimta iš kitur.
  - Paieška nieko nerado? Tai dar nereiškia, kad nuotrauka tikra.
steps:
  - title: Nuotrauką lengva paimti iš kitur
    kind: read
    text: Vaizdo paieška parodo, kur ta pati nuotrauka jau buvo. Prisijungti nereikia. Štai ką ji gali rasti.
    compare:
      - text: „Taip šiandien atrodo mūsų gatvė!“
        why: Ta pati nuotrauka – trejų metų senumo straipsnyje. Vaizdas gal ir tikras, bet ne šiandienos.
        good: false
      - text: Naujo draugo portretas
        why: Ta pati nuotrauka – kito žmogaus puslapyje, kitu vardu.
        good: false
      - text: Renginio nuotrauka
        why: Ji yra ir rengėjo svetainėje, diena ir vieta ta pati. Geras ženklas.
        good: true
  - title: Ieškokite pagal paveikslą
    kind: do
    only: [android]
    open: {url: https://lt.wikipedia.org/wiki/Mona_Liza, label: lt.wikipedia.org, name: Mona Liza}
    text: „Chrome“ naršyklėje paspauskite **Atidaryti lt.wikipedia.org**. Slinkite iki paveikslo „Mona Liza“.
    there: Ten palaikykite pirštą ant paveikslo (1) ir paspauskite eilutę su „Google Lens“ (2).
    image:
      src: media/shared/lens/lens-hold-android.svg
      alt: 'Du „Android“ telefonai. 1 – puslapyje apibrėžtas paveikslas. 2 – atsidariusiame meniu apibrėžta eilutė su spalvotu fotoaparato ženklu.'
    tip: Eilutės nėra? Ji rodoma „Chrome“ naršyklėje, kai joje ieškoma per „Google“.
  - title: Išsaugokite paveikslą
    kind: do
    only: [iphone]
    open: {url: https://lt.wikipedia.org/wiki/Mona_Liza, label: lt.wikipedia.org, name: Mona Liza}
    text: Paspauskite **Atidaryti lt.wikipedia.org**. Slinkite iki paveikslo „Mona Liza“.
    there: Ten palaikykite pirštą ant paveikslo (1) ir paspauskite išsaugojimo eilutę (2).
    image:
      src: media/shared/lens/lens-save-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – puslapyje apibrėžtas paveikslas. 2 – atsidariusiame meniu apibrėžta eilutė su rodykle žemyn.'
    tip: Išsaugojimo eilutė pažymėta rodykle žemyn. Paveikslas atsiras tarp jūsų nuotraukų.
  - title: Ieškokite pagal išsaugotą paveikslą
    kind: do
    only: [iphone]
    open: {url: https://www.google.com, name: Google}
    text: Paspauskite **Atidaryti google.com**.
    there: Paspauskite fotoaparato ženklą (1), tada nuotraukų ženklą ir išsaugotą paveikslą (2).
    image:
      src: media/shared/lens/lens-pick-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – „Google“ paieškos laukelio dešinėje apibrėžtas fotoaparato ženklas. 2 – tarp nuotraukų apibrėžtas išsaugotas paveikslas.'
    tip: Atsidarė fotoaparatas? Nuotraukų ženklas – apačioje. Telefonas klausia, ar leisti pasiekti nuotraukas? Leiskite. Turite naršyklę „Chrome“? Joje užtenka palaikyti pirštą ant paveikslo ir pasirinkti „Google“ vaizdo paiešką.
  - title: Ieškokite pagal paveikslą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://lt.wikipedia.org/wiki/Mona_Liza, label: lt.wikipedia.org, name: Mona Liza}
    text: „Chrome“ naršyklėje paspauskite **Atidaryti lt.wikipedia.org**. Dešinėje – paveikslas „Mona Liza“.
    there: Ten dešiniuoju pelės mygtuku spustelėkite paveikslą (1), tada eilutę su „Google Lens“ (2).
    image:
      src: media/shared/lens/lens-hold-computer.svg
      alt: 'Naršyklės langas. 1 – puslapyje apibrėžtas paveikslas. 2 – šalia atsidariusiame meniu apibrėžta eilutė su spalvotu fotoaparato ženklu.'
    tip: Neturite pelės? Jutiklinį pultą paspauskite dviem pirštais. Naršyklėje „Edge“ ta pati paieška vadinasi „Vizualinė paieška“.
  - title: Pažiūrėkite, kur jis dar yra
    kind: do
    only: [android]
    text: Braukite atsakymus ekrano apačioje aukštyn ir paspauskite tą patį paveikslą kitoje svetainėje (1). Pažiūrėkite, kas ir kada apie jį parašyta (2). Atsidarė langas apie slapukus? Paspauskite **Atmesti viską**.
    image:
      src: media/shared/lens/lens-found-android.svg
      alt: 'Du „Android“ telefonai. 1 – ekrano apačioje, atsakymų sąraše, apibrėžtas tas pats paveikslas. 2 – atidarytoje svetainėje po paveikslu apibrėžta data ir tekstas.'
    tip: Panašūs, bet kiti vaizdai netinka. Ieškokite tos pačios nuotraukos.
  - title: Pažiūrėkite, kur jis dar yra
    kind: do
    only: [iphone]
    text: Peržiūrėkite atsakymus ir paspauskite tą patį paveikslą kitoje svetainėje (1). Pažiūrėkite, kas ir kada apie jį parašyta (2).
    image:
      src: media/shared/lens/lens-found-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – atsakymų sąraše apibrėžtas tas pats paveikslas. 2 – atidarytoje svetainėje po paveikslu apibrėžta data ir tekstas.'
    tip: Panašūs, bet kiti vaizdai netinka. Ieškokite tos pačios nuotraukos.
  - title: Pažiūrėkite, kur jis dar yra
    kind: do
    only: [windows, mac, chromebook]
    text: Atsidarė langas apie slapukus? Paspauskite **Atmesti viską**. Atsakymai – lango dešinėje. Spustelėkite tą patį paveikslą kitoje svetainėje (1). Pažiūrėkite, kas ir kada apie jį parašyta.
    image:
      src: media/shared/lens/lens-found-computer.svg
      alt: 'Naršyklės langas. Kairėje – puslapis su paveikslu. 1 – dešinėje, atsakymų sąraše, apibrėžtas tas pats paveikslas.'
    tip: Panašūs, bet kiti vaizdai netinka. Ieškokite tos pačios nuotraukos.
  - title: Ką reiškia atsakymas
    kind: read
    text: 'Nuotrauka jau buvo anksčiau, kitoje vietoje ar kitu vardu? Pasakojimu prie jos netikėkite. Jei paieška nieko nerado, dar neaišku: nuotrauka gali būti nauja arba sukurta DI. Paieškokite, ką rašo kiti.'
    warning: Niekada nesiųskite pinigų žmogui, kurį pažįstate tik iš nuotraukų.
---
Nuotrauka yra programėlėje, ir palaikius pirštą nieko neatsiranda? Padarykite ekrano kopiją. Naujame naršyklės „Chrome“ skirtuke, paieškos laukelio dešinėje, paspauskite spalvotą fotoaparato ženklą ir pasirinkite tą kopiją.
