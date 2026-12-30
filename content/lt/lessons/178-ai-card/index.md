---
# Pamoka: paveikslėlis gimtadienio atvirukui su DI. Ne mokinio tekstas.
# Kodėl ši pamoka: pirmas džiaugsmingas DI darbas – vienas sakinys, ir turite paveikslėlį, kurį galima nusiųsti.
# Kuri programėlė (kūrėjų puslapiai, atidaryti 2026-12-26):
# - „ChatGPT“ (pasirinkta): „All ChatGPT plans include image creation in supported countries and territories“; „If you're
#   signed out when you send your prompt, ChatGPT may ask you to log in or create a free account“; „Image generation may
#   take a few minutes“; „To save an image to your device, open it and select Download on the web or Save (the down arrow)
#   on mobile“ (https://help.openai.com/en/articles/11084440-images-in-chatgpt).
#   Riba: „Tools such as image creation have separate limits“, „ChatGPT shows that you've reached your image creation
#   limit and when you can try again“ (https://help.openai.com/en/articles/9275245-chatgpt-free-tier-faq); nemokamame
#   plane – „Limited image creation“ (https://chatgpt.com/pricing/). Skaičiaus „OpenAI“ neskelbia, todėl nesakome.
#   Patikrinta dar kartą 2026-12-28: https://chatgpt.com/pricing/ nemokamam planui tebesako „Limited image creation“,
#   skaičiaus nėra. Ar paveikslėlį sukuria neprisijungus, nė vienas atidarytas puslapis nesako: pamoka lieka prie „gali
#   paprašyti prisijungti“.
# - „Gemini“: „you must be signed in to Gemini Apps“ (https://support.google.com/gemini/answer/14286560): be paskyros
#   niekaip. Nemokamai – „Standard limits“, skaičiaus nėra (https://support.google.com/gemini/answer/16275805).
# - „Copilot“: paveikslėlius kurti leidžia prisijungus su asmenine paskyra; nemokamos versijos ribos puslapis nemini
#   (https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365).
#   copilot.com neprisijungusiam rodo tik prisijungimo puslapį (19 pamoka).
#   „ChatGPT“ prašo mažiausiai: paskyros gali ir neprireikti, o jei prireiks – nemokamos (16 pamoka).
# Išsaugojimas (atidaryta 2026-12-26, https://support.google.com/chrome/answer/95759?hl=lt, kiekvienam įrenginiui):
# - „Android“: „Palieskite ir palaikykite tai, ką norite atsisiųsti, tada palieskite Atsisiųsti nuorodą arba Atsisiųsti
#   vaizdą“; „iPhone“ su „Chrome“: „palieskite Išsaugoti vaizdą“; kompiuteris: „spustelėkite failą dešiniuoju pelės
#   klavišu ir pasirinkite Išsaugoti vaizdą kaip“, failas – aplanke „Atsisiuntimai“.
# - „Mac“ su „Safari“: „Control-click the image“, „Choose Save Image to “Downloads,” Save Image As, or Add Image to
#   Photos“ (https://support.apple.com/guide/safari/save-part-or-all-of-a-webpage-ibrw1089/mac).
# - „iPhone“ su „Safari“: „Apple“ puslapio apie vaizdo išsaugojimą neradome, todėl sakome tik eilutės pradžią.
# Žodžiai paveikslėlyje: „OpenAI“ rašo, kad „results remain imperfect“, ir tarp ribotumų rodo pavyzdį „Multilingual
#   (Limitation)“ (https://openai.com/index/new-chatgpt-images-is-here/). Todėl sveikinimą rašo pats mokinys.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms: media/shared/chatgpt/image-save-*.svg (paveikslėlis pokalbyje
#   ir meniu su išsaugojimo eilute), media/shared/phone/card-send.svg (paveikslėlis ir sveikinimas žinutėje). Gėlės juose
#   nupieštos mūsų, tai ne DI darbas. „ChatGPT“ nieko neklausėme, todėl jo atsakymo pamoka nerodo.
id: 178-ai-card
status: published
unverified: "niekas neprisijungė ir paveikslėlio neprašė: žingsniai – iš „OpenAI“, „Google“ ir „Apple“ pagalbos puslapių; tikrame ekrane nematyta, ar „ChatGPT“ paprašys paskyros, ar prisijungus tekstas liks laukelyje, kur meniu yra išsaugojimo eilutė ir kaip ji vadinasi „Safari“ telefone"
order: 418
group: talk
reviewed: 2026-12-26
title: Paveikslėlį gimtadienio atvirukui sukurs DI
summary: Parašote vieną sakinį, ir DI sukuria paveikslėlį. Pridedate savo sveikinimą ir išsiunčiate.
minutes: 5
recipe: how-to
level: confident
ai-stage: create
teaches: [ai-picture]
uses: [copy-paste, ask-ai]
skills: {ai-picture: Paprašyti DI sukurti paveikslėlį}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. „ChatGPT“ gali paprašyti prisijungti – užteks nemokamos paskyros.
  - Parašykite, kokiai progai paveikslėlis ir ką jame nupiešti. Pabaigoje pridėkite „be jokių žodžių“.
  - Telefone palaikykite pirštą ant paveikslėlio, kompiuteryje spustelėkite jį dešiniuoju pelės mygtuku. Išsaugokite.
  - Nusiųskite jį su savo sveikinimu.
  - Nemokamų paveikslėlių skaičius ribotas. Pasiekėte ribą? Bandykite vėliau. Mokėti nereikia.
open: https://chatgpt.com
steps:
  - title: Pažiūrėkite, koks prašymas tinka
    kind: read
    text: „ChatGPT“ gali paprašyti prisijungti. Užteks nemokamos paskyros – kaip ją susikurti, rodo [16 pamoka](lesson:16-chatgpt). Žodžius paveikslėlyje DI kartais parašo su klaidomis, todėl sveikinimą rašysite patys.
    compare:
      - text: Nupiešk atviruką.
        why: DI nežino nei progos, nei ką piešti, todėl spėlios.
        good: false
      - text: 'Sukurk paveikslėlį gimtadienio atvirukui: lauko gėlių puokštė baltame ąsotyje, akvarelė, be jokių žodžių.'
        why: Aišku, kokia proga, ką piešti ir kokiu stiliumi.
        good: true
      - text: Padaryk atviruką iš kaimyno Jono nuotraukos.
        why: Kito žmogaus nuotraukos DI nesiųskite. Gražiai atrodys ir gėlės ar tortas.
        good: false
  - title: Paprašykite paveikslėlio
    kind: do
    only: [android, iphone]
    sensitive: true
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Teko prisijungti prie „ChatGPT“? Prašymą įklijuokite dar kartą.
    there: Palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada – rodyklę.
    prompt: 'Sukurk paveikslėlį gimtadienio atvirukui: lauko gėlių puokštė baltame ąsotyje, akvarelė, be jokių žodžių.'
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Paveikslėlio gali tekti palaukti kelias minutes. „ChatGPT“ praneša, kad pasiekėte ribą? Nemokamų paveikslėlių skaičius ribotas. Bandykite vėliau – dažnai būna parašyta, kada. Mokėti nereikia.
  - title: Paprašykite paveikslėlio
    kind: do
    only: [windows, mac, chromebook]
    sensitive: true
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: Teko prisijungti prie „ChatGPT“? Prašymą įklijuokite dar kartą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada – Enter.
    prompt: 'Sukurk paveikslėlį gimtadienio atvirukui: lauko gėlių puokštė baltame ąsotyje, akvarelė, be jokių žodžių.'
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios užrašų eilutės, laukelis apibrėžtas.'
    tip: Paveikslėlio gali tekti palaukti kelias minutes. „ChatGPT“ praneša, kad pasiekėte ribą? Nemokamų paveikslėlių skaičius ribotas. Bandykite vėliau – dažnai būna parašyta, kada. Mokėti nereikia.
  - title: Išsaugokite paveikslėlį
    kind: do
    only: [android]
    text: Palaikykite pirštą ant paveikslėlio (1), kol atsiras meniu. Jame paspauskite **Atsisiųsti vaizdą** (2).
    image:
      src: media/shared/chatgpt/image-save-android.svg
      alt: '„ChatGPT“ „Android“ telefone, pokalbyje – nupieštos gėlės. Dešinėje padidinta: 1 – pirštas ant paveikslėlio, 2 – meniu apibrėžta eilutė su rodykle žemyn.'
      marked: [Atsisiųsti vaizdą]
    tip: Meniu neatsirado? Paspauskite paveikslėlį, kad jis atsidarytų, ir ieškokite rodyklės žemyn. Norite kitokio paveikslėlio? Tame pačiame pokalbyje parašykite, ką pakeisti.
  - title: Išsaugokite paveikslėlį
    kind: do
    only: [iphone]
    text: Palaikykite pirštą ant paveikslėlio (1), kol atsiras meniu. Jame paspauskite eilutę, kuri prasideda žodžiu „Išsaugoti“ (2).
    image:
      src: media/shared/chatgpt/image-save-iphone.svg
      alt: '„ChatGPT“ „iPhone“ telefone, apačioje – chatgpt.com, pokalbyje – nupieštos gėlės. Dešinėje padidinta: 1 – pirštas ant paveikslėlio, 2 – meniu apibrėžta eilutė su rodykle žemyn.'
    tip: Meniu neatsirado? Paspauskite paveikslėlį, kad jis atsidarytų, ir ieškokite rodyklės žemyn. Norite kitokio paveikslėlio? Tame pačiame pokalbyje parašykite, ką pakeisti.
  - title: Išsaugokite paveikslėlį
    kind: do
    only: [windows, chromebook]
    text: Spustelėkite paveikslėlį dešiniuoju pelės mygtuku (1). Meniu pasirinkite **Išsaugoti vaizdą kaip** (2), o atsidariusiame lange – **Įrašyti** („Chromebook“ – **Išsaugoti**).
    image:
      src: media/shared/chatgpt/image-save-computer.svg
      alt: '„ChatGPT“ puslapis kompiuteryje, pokalbyje – nupieštos gėlės. 1 – pelės žymeklis ant paveikslėlio, 2 – šalia atsiradusiame meniu apibrėžta eilutė.'
      marked: [Išsaugoti vaizdą kaip]
      unmarked: {Įrašyti: later, Išsaugoti: later}
    tip: Neturite pelės? Jutiklinį pultą paspauskite dviem pirštais. Norite kitokio paveikslėlio? Tame pačiame pokalbyje parašykite, ką pakeisti.
  - title: Išsaugokite paveikslėlį
    kind: do
    only: [mac]
    text: Laikydami nuspaustą klavišą Control (1), spustelėkite paveikslėlį (2). Meniu pasirinkite vaizdo išsaugojimo eilutę (**Save Image As**) (3), tada paspauskite išsaugojimo mygtuką (**Save**).
    image:
      src: media/shared/chatgpt/image-save-mac.svg
      alt: '„ChatGPT“ puslapis „Mac“ kompiuteryje, pokalbyje – nupieštos gėlės. 1 – klavišas su kampeliu, 2 – pelės žymeklis ant paveikslėlio, 3 – šalia atsiradusiame meniu apibrėžta eilutė.'
      marked: [Save Image As]
      unmarked: {Save: later}
    tip: Norite kitokio paveikslėlio? Tame pačiame pokalbyje parašykite, ką pakeisti.
  - title: Nusiųskite su savo sveikinimu
    kind: do
    only: [android, iphone]
    away: true
    text: Žinučių programėlėje atidarykite pokalbį su žmogumi, kurį sveikinate. Paspauskite paveikslėlio ženklą (1) ir pasirinkite naująjį paveikslėlį. Parašykite savo sveikinimą (2) ir išsiųskite (3).
    image:
      src: media/shared/phone/card-send.svg
      alt: 'Du telefonai su tuo pačiu pokalbiu. 1 – laukelio gale apibrėžtas paveikslėlio ženklas. 2 – po pridėtu gėlių paveikslėliu apibrėžtas parašytas tekstas. 3 – siuntimo rodyklė.'
    tip: Paveikslėlio ženklo nėra? Paspauskite pliusą ar sąvaržėlę. Naujojo paveikslėlio nematyti? Ieškokite tarp atsisiuntimų. Paveikslėlis išsiųstas iš karto? Sveikinimą parašykite kita žinute.
  - title: Nusiųskite su savo sveikinimu
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: El. pašte pradėkite laišką žmogui, kurį sveikinate, ir parašykite savo sveikinimą. Spustelėkite sąvaržėlę (1), pasirinkite išsaugotą paveikslėlį ir išsiųskite.
    image:
      src: media/shared/email/email-attach-computer.svg
      alt: 'Naujo laiško langas kompiuteryje. 1 – lango apačioje apibrėžta sąvaržėlė.'
    tip: Nerandate paveikslėlio? Lango kairėje spustelėkite „Atsisiuntimai“ („Mac“ – „Downloads“).
---
Gėlės, tortas, katinas su kepure – tinka viskas, ką galite apsakyti vienu sakiniu.

Gėles šios pamokos paveikslėliuose nupiešėme patys. DI jums sukurs kitokias.
