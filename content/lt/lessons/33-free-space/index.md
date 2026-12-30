---
# Kasdienė pamoka: vietos telefone atlaisvinimas. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Open your device's Settings app. Tap Storage. Select a category.“ ir „If you uninstall an app and
#   need it later, you can download it again. You don't have to buy the app again if you paid for it.“
#   (https://support.google.com/android/answer/7431795, skaityta hl=en ir hl=lt). Žodžiai – pačios sistemos:
#   packages/apps/Settings, values-lt/strings.xml (android.googlesource.com, main): settings_label „Nustatymai“,
#   storage_settings „Saugykla“, storage_videos „Vaizdo įrašai“, storage_trash „Šiukšliadėžė“,
#   storage_free_up_space_title „Atlaisvinti vietos“, apps_dashboard_title „Programos“, uninstall_text
#   „Pašalinti“. Kelią iki šių eilučių gamintojai sudėlioja skirtingai, todėl 2 žingsnis moko ieškoti. Šiukšliadėžės
#   mygtukus gamintojai vadina skirtingai, todėl patarimas juos mini paprastais žodžiais.
# - „Samsung“: Nustatymai › Įrenginio priežiūra › Saugykla
#   (https://www.samsung.com/lt/support/mobile-devices/why-is-my-phone-slowing-down-and-how-can-i-speed-it-up/,
#   skaityta 2026-12-24). Paieška „Saugykla“ randa ir šią eilutę. Programos: Nustatymai › Programos, „Pašalinti“,
#   tada „Gerai“; numatytųjų programų pašalinti negalima
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-tvarkyti-programas-jusu-galaxy-ismaniajame-telefone/,
#   puslapio data 2021-12-16).
# - „Android“: ištrinti failai, nuotraukos ir vaizdo įrašai 30 dienų lieka šiukšliadėžėje, tada ištrinami visam
#   laikui: https://support.google.com/files/answer/10607740 ir https://support.google.com/photos/answer/6128858
#   („Android 11“ ir naujesnėse; skaityta hl=en ir hl=lt). „Samsung“: „Deleted items will remain in the Bin for
#   30 days. After that point, they will automatically be permanently deleted.“
#   (https://www.samsung.com/uk/support/apps-services/the-updated-recycle-bin-feature-in-my-files-on-galaxy-devices-with-one-ui-6/,
#   puslapio data 2026-11-12). Kitų gamintojų failų programos gali trinti iš karto, todėl žingsnis prašo rinktis
#   įrašą, kurio nebereikia, o „Android“ tekstas sako „paprastai“.
# - „iPhone“: „Open Settings. Tap General. Tap [device] Storage“; programos puslapyje „Offload the app“ arba
#   „Delete the app“; „remove some content, such as videos and apps“ (https://support.apple.com/108429). Ištrintos
#   nuotraukos ir vaizdo įrašai 30 dienų lieka albume „Recently Deleted“; nuotraukose apačioje – „Collections“
#   (https://support.apple.com/104967, puslapio data 2026-12-21). Lietuviški žodžiai – „iOS 26.7.1“
#   (applelocalization.com): „Nustatymai“, „Bendrieji“, „„iPhone“ saugykla“ (GeneralSettingsUI), „Trinti programą“,
#   „Iškelti programą“ (StorageSettings.bundle), „Nuotraukos“, „Kolekcijos“, „Medijos tipai“, „Vaizdo įrašai“,
#   „Neseniai ištrinta“ (PhotosUICore), „Trinti vaizdo įrašą“ (PhotoLibraryServices).
# - Šiukšliadėžė saugyklos puslapyje (5 žingsnis, „Android“): storage_trash „Šiukšliadėžė“,
#   storage_trash_dialog_title „Išvalyti šiukšliadėžę?“, storage_trash_dialog_confirm „Išvalyti šiukšliadėžę“
#   (tas pats values-lt/strings.xml). „Samsung“: „Settings > Device care > Storage management > Recycle bin“
#   (tas pats „Samsung“ puslapis apie šiukšliadėžę); lietuviškai – „Šiukšlinė“
#   (https://www.samsung.com/lt/support/apps-services/atnaujinta-mano-failu-siukslines-funkcija-galaxy-irenginiuose-kuriuose-idiegta-one-ui-6,
#   „One UI 6“, 2024-01-22; docs/ui-labels.md), todėl patarimas jį įvardija. Kai kuriuose telefonuose eilutė atveria ne langą, o ištrintų failų
#   sąrašą: ir tai sako patarimas.
# - „iPhone“ (5 žingsnis): albumas „Recently Deleted“ yra „Collections“ apačioje („Scroll down, then tap the
#   Recently Deleted album under Utilities“), atrakinamas „Face ID“ arba „Touch ID“; iš jo ištrinti įrašai
#   nebegrįžta (https://support.apple.com/104967). Kelias per nustatymus – iš sistemos eilučių („iOS 26.7.1“,
#   applelocalization.com, PhotosUIPrivate): „Albumas „Neseniai ištrinta““, mygtukas „Išvalyti“, patvirtinimas
#   „Trinti iš šio „iPhone““. „Apple“ pagalbos puslapio apie šį kelią nėra, todėl kelias per programėlę
#   „Nuotraukos“ įrašytas patarime.
# - Tikrame telefone šių žingsnių dar niekas nebandė: žodžiai – iš sistemų eilučių, eiga – iš gamintojų puslapių.
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/basics/).
id: 33-free-space
status: published
order: 190
group: device
reviewed: 2026-12-24
title: Atlaisvinkite vietos telefono atmintyje
summary: Telefonas praneša, kad nebėra vietos? Pažiūrėkite, kas jos užima daugiausia, ir ištrinkite tai, kas didžiausia ir nebereikalinga.
minutes: 5
recipe: how-to
level: everyday
teaches: [free-space]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai** ir paieškoje parašykite **Saugykla**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, tada **„iPhone“ saugykla**.
  - Pirmiausia ištrinkite ilgus, nebereikalingus vaizdo įrašus.
  - Tada pašalinkite programėles ir žaidimus, kurių seniai neatidarėte.
  - Vietos reikia iš karto? Ištuštinkite šiukšliadėžę. Po to nieko iš jos nebesusigrąžinsite.
explain:
  diagram: before-after
  before: [{show: package, many: true}, package]
  after: [package]
  alt: Dėžių krūva ir dar viena dėžė, rodyklė ir viena likusi dėžė.
  lines:
    - Telefono saugykla – kaip sandėliukas. Kai jis pilnas, naujam daiktui vietos nėra.
    - Vaizdo įrašai ir programėlės – didelės dėžės. Išnešate kelias, ir vietos vėl yra.
    - Viena nuotrauka – mažas daiktas. Ištrynę dešimt, vietos beveik neatlaisvinsite.
steps:
  - title: Ką trinti pirmiausia?
    kind: read
    text: Telefone nebėra vietos. Vieni dalykai jos užima daug, kiti – visai nedaug. Ką verta ištrinti?
    compare:
      - text: Dešimties minučių vaizdo įrašas, kurio nebežiūrite.
        why: Ilgi vaizdo įrašai užima labai daug vietos. Nuo jų ir pradėkite.
        good: true
      - text: Žaidimas, kurio neatidarėte nuo vasaros.
        why: Žaidimai ir programėlės būna dideli. Prireikus atsisiųsite iš naujo.
        good: true
      - text: Dešimt nuotraukų.
        why: Nuotraukos mažos. Ištrynę dešimt, skirtumo nepamatysite.
        good: false
  - title: Pažiūrėkite, kas užima vietą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai**. Viršuje spauskite paieškos laukelį su didinamuoju stiklu (1), parašykite **Saugykla** ir spauskite rastą eilutę **Saugykla** (2).

      Matysite, kiek vietos užima vaizdo įrašai, nuotraukos ir programėlės.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodį, apibrėžta pirmoji rasta eilutė.'
      marked: [Saugykla]
      unmarked: {Nustatymai: earlier}
    tip: Nustatymus rasite pradžios ekrane arba visų programėlių sąraše – tai krumpliaratis. Paieška nieko nerado? „Samsung“ telefone eilutė **Saugykla** yra skiltyje **Įrenginio priežiūra**.
  - title: Pažiūrėkite, kas užima vietą
    kind: do
    only: [iphone]
    away: true
    text: |
      Atidarykite programėlę **Nustatymai**. Spauskite **Bendrieji** (1), tada **„iPhone“ saugykla** (2).

      Matysite, kiek vietos užima kiekviena programėlė. Jūsų vaizdo įrašai ir nuotraukos – eilutėje „Nuotraukos“.
    image:
      src: media/shared/basics/storage-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su krumpliaračiu. 2 – atsidariusiame puslapyje apibrėžta trečioji eilutė.'
      marked: [Bendrieji, „iPhone“ saugykla]
      unmarked: {Nustatymai: earlier}
    tip: Sąrašas pasirodo ne iš karto – telefonas kelias sekundes skaičiuoja.
  - title: Ištrinkite ilgus vaizdo įrašus
    kind: do
    only: [android]
    away: true
    text: Saugyklos puslapyje spauskite **Vaizdo įrašai** (1). Palaikykite pirštą ant ilgo, nebereikalingo įrašo (2). Spauskite šiukšliadėžę (3) ir patvirtinkite.
    image:
      src: media/shared/basics/storage-videos-android.svg
      alt: 'Du „Android“ telefonai. Kairėje 1 – saugyklos sąraše apibrėžta eilutė su kino juosta ir ilgiausiu brūkšniu. Dešinėje vaizdo įrašai: 2 – pirštas ant 14:35 trukmės įrašo, 3 – šiukšliadėžė viršuje.'
      marked: [Vaizdo įrašai]
    tip: Ištrynėte per klaidą? Šiukšliadėžėje įrašas dar lieka, jį galite susigrąžinti. Saugyklos puslapio nebematote? Vėl atidarykite programėlę **Nustatymai** ir paieškoje parašykite **Saugykla**.
  - title: Ištrinkite ilgus vaizdo įrašus
    kind: do
    only: [iphone]
    away: true
    text: Programėlėje **Nuotraukos** spauskite **Kolekcijos** (1), tada **Vaizdo įrašai** (2). Atidarykite ilgą, nebereikalingą įrašą, spauskite šiukšliadėžę (3) ir patvirtinkite.
    image:
      src: media/shared/basics/storage-videos-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje nuotraukų programėlė: 1 – apačioje apibrėžtas vidurinis ženklas, 2 – apibrėžta eilutė su kino juosta. Dešinėje atidarytas 14:35 trukmės įrašas: 3 – šiukšliadėžė apačioje.'
      marked: [Kolekcijos, Vaizdo įrašai]
      unmarked: {Nuotraukos: earlier}
    tip: Eilutės **Vaizdo įrašai** nematote? Skiltyje **Kolekcijos** slinkite žemyn iki dalies **Medijos tipai**. Ištrynėte per klaidą? Įrašą dar galite susigrąžinti iš albumo „Neseniai ištrinta“.
  - title: Pašalinkite nenaudojamą programėlę
    kind: do
    only: [android]
    away: true
    text: |
      Vėl atidarykite programėlę **Nustatymai** ir spauskite **Programos** (1). Sąraše paspauskite programėlę ar žaidimą, kurio seniai neatidarėte. Spauskite **Pašalinti** (2) ir patvirtinkite.
    image:
      src: media/shared/basics/apps-remove-android.svg
      alt: 'Du „Android“ telefonai. Kairėje 1 – nustatymuose apibrėžta eilutė su keturiais kvadratėliais. Dešinėje programėlės puslapis: 2 – apibrėžtas vidurinis mygtukas su šiukšliadėže.'
      marked: [Programos, Pašalinti]
      unmarked: {Nustatymai: earlier}
    tip: Mygtuko **Pašalinti** nėra? Tai paties telefono programėlė, palikite ją. Kitas programėles galėsite atsisiųsti vėl, bet dings tai, kas laikoma tik programėlėje, pavyzdžiui, žaidimo pasiekimai.
    warning: Banko ir „Smart-ID“ programėlių nešalinkite. Be jų neprisijungsite prie banko.
    sensitive: false
  - title: Pašalinkite nenaudojamą programėlę
    kind: do
    only: [iphone]
    away: true
    text: |
      Vėl atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji** ir **„iPhone“ saugykla**. Sąraše spauskite programėlę ar žaidimą, kurio seniai neatidarėte (1). Tada spauskite **Trinti programą** (2) ir patvirtinkite.
    image:
      src: media/shared/basics/apps-remove-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje 1 – saugyklos sąraše apibrėžta antroji programėlė. Dešinėje jos puslapis: 2 – apibrėžta apatinė iš dviejų eilučių po programėlės dydžiu.'
      marked: [Trinti programą]
      unmarked: {Nustatymai: earlier, Bendrieji: earlier, „iPhone“ saugykla: earlier}
    tip: Ištrintą programėlę vėl atsisiųsite iš „App Store“. Bet dings tai, kas laikoma tik joje, pavyzdžiui, žaidimo pasiekimai.
    warning: Banko ir „Smart-ID“ programėlių nešalinkite. Be jų neprisijungsite prie banko.
    sensitive: false
  - title: Ištuštinkite šiukšliadėžę
    kind: do
    only: [android]
    away: true
    text: Vietos reikia iš karto? Vėl atidarykite programėlę **Nustatymai** ir puslapį **Saugykla**. Spauskite **Šiukšliadėžė** (1), tada **Išvalyti šiukšliadėžę** (2). Po to nieko iš jos nebesusigrąžinsite.
    image:
      src: media/shared/basics/storage-trash-android.svg
      alt: 'Du „Android“ telefonai. Kairėje 1 – saugyklos sąraše apibrėžta apatinė eilutė su šiukšliadėže. Dešinėje virš pritemusio puslapio atsidaręs langas: 2 – apibrėžtas dešinysis jo mygtukas.'
      marked: [Šiukšliadėžė, Išvalyti šiukšliadėžę]
      unmarked: {Nustatymai: earlier, Saugykla: earlier}
    tip: 'Vietos jau užtenka? Šiukšliadėžės netuštinkite: įrašai paprastai dings patys po 30 dienų. Atsidarė ištrintų failų sąrašas? Pažymėkite visus ir ištrinkite. „Samsung“ telefone ši eilutė vadinasi „Šiukšlinė“.'
  - title: Ištuštinkite šiukšliadėžę
    kind: do
    only: [iphone]
    away: true
    text: Vietos reikia iš karto? Atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, **„iPhone“ saugykla** ir **Nuotraukos** (1). Prie užrašo „Neseniai ištrinta“ spauskite **Išvalyti** (2) ir patvirtinkite. Po to nieko iš ten nebesusigrąžinsite.
    image:
      src: media/shared/basics/storage-trash-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje 1 – saugyklos sąraše apibrėžta pirmoji programėlė, su paveikslėlio ženklu. Dešinėje jos puslapis: 2 – apibrėžtas mažas mygtukas kortelės dešinėje.'
      marked: [Nuotraukos, Išvalyti]
      unmarked: {Nustatymai: earlier, Bendrieji: earlier, „iPhone“ saugykla: earlier}
    tip: 'Vietos jau užtenka? Šiukšliadėžės netuštinkite: įrašai dings patys po 30 dienų. Eilutės nėra? Albumą **Neseniai ištrinta** rasite programėlės „Nuotraukos“ skilties **Kolekcijos** apačioje.'
---
Mokamos saugyklos ir „valymo“ programėlių tam nereikia: užtenka paties telefono nustatymų.

Kai vietos vėl pritrūks, darykite tą patį: pirmiausia vaizdo įrašai, tada programėlės.
