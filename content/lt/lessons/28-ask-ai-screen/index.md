---
# DI pamoka: įstrigus bet kurioje svetainėje ar programėlėje – ekrano kopija ir klausimas DI. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-23:
# - „Android“: „Press the Power and Volume down buttons at the same time“; nepavyko – palaikyti maitinimo mygtuką
#   kelias sekundes ir paspausti „Screenshot“ (https://support.google.com/android/answer/9075928). Lietuviškas
#   žodis „Ekrano kopija“ – sistemos: frameworks/base, values-lt/strings.xml, global_action_screenshot
#   (android.googlesource.com, main).
# - „iPhone“: šoninis ir garsumo didinimo mygtukai vienu metu, greitai atleisti; su pradžios mygtuku – pradžios ir
#   šoninis (https://support.apple.com/102616, puslapio data 2026-10-15). „iOS 26“ kopiją rodo per visą ekraną:
#   varnelė viršuje, tada „Save to Photos“ („iPhone“ naudotojo vadovas, „Take a screenshot“). Lietuviškai –
#   „Išsaugoti programoje „Nuotraukos““ („iOS 26.7.1“, ScreenshotServicesService, applelocalization.com). Maža
#   kopija ekrano kampe išsisaugo pati.
# - „Windows“: „Windows logo key + Shift + S“ – pažymėta ekrano dalis patenka į iškarpinę, „Windows 10“ ir 11
#   (https://support.microsoft.com/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec).
# - „Mac“: „Shift-Command-3“ išsaugo failą; pridėjus „Control“, kopija patenka į iškarpinę
#   (https://support.apple.com/102646, puslapio data 2026-09-14).
# - „ChatGPT“: paveikslėliai priimami ir nemokamame plane; „On mobile web, you can also attach photos before
#   signing in“; paveikslėlį galima įklijuoti iš iškarpinės
#   (https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq). Kompiuteryje gali paprašyti
#   prisijungti – tai sako 2 žingsnis. Pliuso meniu žodžiai ir slapukų langas – kaip 6 pamokoje (skaityta
#   gyvai 2026-12-19, neprisijungus).
# - Praktika – pats šis puslapis: jo kopijoje matyti mygtukas „Toliau“ (4 žingsnis). „Išbandykite“
#   ekrano nėra: mygtukų spaudimo ir tikro DI atsakymo ekrano kopija neparodo (practice.yaml).
# - 2–5 žingsnių paveikslėliai – „ChatGPT“ piešiniai be žodžių (media/shared/chatgpt/), 1 žingsnio – įrenginių
#   piešiniai (media/shared/basics/screenshot-*.svg). 2 ir 3 žingsniai turi telefono ir kompiuterio versiją.
id: 28-ask-ai-screen
status: published
order: 28
group: ai
reviewed: 2026-12-23
title: Įstrigote ekrane? Parodykite jį DI
summary: Įstrigote svetainėje ar programėlėje? Padarykite ekrano kopiją, parodykite ją DI ir paklauskite, ką spausti toliau. Pasipraktikuosite šiame pačiame puslapyje.
minutes: 8
recipe: how-to
level: confident
ai-stage: ask
teaches: [ask-ai-screen]
uses: [screenshot, ask-ai]
platforms: [android, iphone, windows, mac]
short:
  - Įstrigote svetainėje ar programėlėje? Padarykite ekrano kopiją – ekrano nuotrauką.
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**. Pridėkite kopiją prie klausimo.
  - 'Parašykite, ką norite padaryti, ir pridurkite: „Sakyk po vieną žingsnį: ką man spausti?“'
  - Paspauskite tą vieną mygtuką. Vėl įstrigote? Siųskite naują ekrano kopiją.
  - Ekrano su slaptažodžiu ar kortelės numeriu nesiųskite.
open: https://chatgpt.com
explain:
  diagram: flow
  parts: [you, {show: smartphone, look: amber}, helper]
  alt: 'Iš kairės į dešinę: jūs, geltonas telefonas ir pagalbininkas.'
  lines:
    - Tai tarsi parodyti telefono ekraną žmogui, kuris nusimano.
    - Jis pažiūri ir pasako, ką spausti.
    - Jis mato tik tai, ką parodote. Kartais jis suklysta.
steps:
  - title: Padarykite ekrano kopiją
    kind: do
    only: [android]
    away: none
    text: |
      Pasipraktikuokite čia pat: šis puslapis – ekranas, kuriame įstrigote.

      Vienu metu paspauskite garsumo mažinimo (1) ir maitinimo (2) mygtukus ir atleiskite. Ekranas mirkteli: kopija išsaugota tarp nuotraukų.
    image:
      src: media/shared/basics/screenshot-android.svg
      alt: „Android“ telefono viršus iš priekio. Dešiniajame krašte apibrėžti du mygtukai – ilgo garsumo mygtuko apatinis galas (1) ir po juo trumpas maitinimo mygtukas (2).
    tip: Nieko neįvyko? Kelias sekundes palaikykite nuspaudę maitinimo mygtuką, tada paspauskite **Ekrano kopija**.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [iphone]
    away: none
    text: |
      Pasipraktikuokite čia pat: šis puslapis – ekranas, kuriame įstrigote.

      Vienu metu paspauskite šoninį ir garsumo didinimo mygtukus ir iškart atleiskite. Kopija užėmė visą ekraną? Viršuje paspauskite varnelę, tada **Išsaugoti programoje „Nuotraukos“**.
    image:
      src: media/shared/basics/screenshot-iphone.svg
      alt: „iPhone“ viršus iš priekio. Apibrėžti du mygtukai – garsumo didinimo mygtukas kairiajame krašte ir šoninis mygtukas dešiniajame.
      marked: [šoninį, garsumo didinimo]
      unmarked: {Išsaugoti programoje „Nuotraukos“: later}
    tip: Maža kopija ekrano kampe išsisaugo pati. „iPhone“ su apvaliu pradžios mygtuku? Vienu metu paspauskite pradžios ir šoninį mygtukus.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [windows]
    away: none
    text: |
      Pasipraktikuokite čia pat: šis puslapis – ekranas, kuriame įstrigote.

      Laikydami nuspaustus „Windows“ ir Shift klavišus, paspauskite S (1). Ekranas pritemsta. Laikydami pelės mygtuką, apveskite puslapį (2) ir atleiskite. Kopiją kompiuteris įsimena pats.
    image:
      src: media/shared/basics/screenshot-windows.svg
      alt: 'Klaviatūra ir ekranas. 1 – apibrėžti klavišai S, Shift ir „Windows“ klavišas su keturiais langeliais. 2 – pritemusiame ekrane pele apvestas plotas, jo kampe apibrėžta rodyklė.'
  - title: Padarykite ekrano kopiją
    kind: do
    only: [mac]
    away: none
    text: |
      Pasipraktikuokite čia pat: šis puslapis – ekranas, kuriame įstrigote.

      Laikydami Control, Shift ir Cmd, paspauskite 3. Ekrane niekas nepasikeičia, bet „Mac“ įsimena viso ekrano kopiją. Ją įklijuosite kitame žingsnyje.
    image:
      src: media/shared/basics/screenshot-mac.svg
      alt: „Mac“ klaviatūros dalis. Apibrėžti keturi klavišai – skaičius 3 viršuje ir Shift, Control bei Cmd apačioje.
  - title: Pridėkite kopiją prie klausimo
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Paspauskite pliusą (**+**) (1), tada **Nuotraukos** (2). „iPhone“ telefone – **Nuotraukų biblioteka** (3). Pasirinkite ką tik padarytą kopiją.
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Du telefonai su „ChatGPT“. Kairėje „Android“: 1 – pliusas, 2 – antroji meniu eilutė su paveikslėliu. Dešinėje „iPhone“: 1 – jo pliusas, 3 – pirmoji jo meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos, Nuotraukų biblioteka]
    warning: Nesiųskite ekrano su slaptažodžiu ar kortelės numeriu.
    tip: Telefono naršyklėje paveikslėlį galima pridėti ir be paskyros.
  - title: Pridėkite kopiją prie klausimo
    kind: do
    only: [windows, mac]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Spustelėkite teksto laukelį. Laikydami Ctrl, paspauskite V („Mac“ – Cmd ir V): kopija atsiras laukelyje. Prašo prisijungti? Tinka nemokama paskyra.
    image:
      src: media/shared/chatgpt/paste-picture.svg
      alt: „ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis ir žymeklis. Laukelis apibrėžtas.
    warning: Nesiųskite ekrano su slaptažodžiu ar kortelės numeriu.
    tip: Kaip susikurti nemokamą paskyrą, rodo pamoka „Pradėkite su „ChatGPT““.
  - title: Paklauskite, ką spausti
    kind: do
    only: [android, iphone]
    text: |
      Teksto laukelyje parašykite, ką norite padaryti, ir paprašykite vesti po vieną žingsnį (1):

      **Noriu pereiti prie kito šios pamokos žingsnio. Sakyk po vieną žingsnį: ką man spausti?**

      Paspauskite mygtuką su rodykle (2) ir palaukite atsakymo.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: paveikslėlis teksto laukelyje, po juo klausimas (1) ir apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Tikram reikalui pirmą sakinį pakeiskite savo. Pavyzdžiui: „Noriu nusipirkti traukinio bilietą.“'
  - title: Paklauskite, ką spausti
    kind: do
    only: [windows, mac]
    text: |
      Teksto laukelyje parašykite, ką norite padaryti, ir paprašykite vesti po vieną žingsnį (1):

      **Noriu pereiti prie kito šios pamokos žingsnio. Sakyk po vieną žingsnį: ką man spausti?**

      Paspauskite mygtuką su rodykle (2) ir palaukite atsakymo.
    image:
      src: media/shared/chatgpt/photo-question.svg
      alt: '„ChatGPT“ kompiuterio naršyklėje, viršuje – chatgpt.com. Teksto laukelyje – įklijuotas paveikslėlis, po juo klausimas (1), o dešiniajame krašte – apvalus siuntimo mygtukas su rodykle (2).'
    tip: 'Tikram reikalui pirmą sakinį pakeiskite savo. Pavyzdžiui: „Noriu nusipirkti traukinio bilietą.“'
  - title: Paspauskite tai, ką įvardijo DI
    kind: do
    text: |
      „ChatGPT“ skirtuke perskaitykite atsakymą. Jis turėtų įvardyti vieną mygtuką. Šioje pamokoje tai **Toliau**: grįžkite į šios pamokos skirtuką ir paspauskite šį mygtuką.

      DI įvardijo mygtuką, kurio nematote? Parašykite jam: **Tokio mygtuko nematau.** Tada nusiųskite naują kopiją.
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: „ChatGPT“ telefone, viršuje – chatgpt.com. Viršuje dešinėje – jūsų klausimas, po juo – atsakymas. Dešinėje atsakymas padidintas ir apibrėžtas.
  - title: Vėl įstrigote? Siųskite naują kopiją
    kind: do
    text: |
      Ekranas pasikeitė ir vėl neaišku? Padarykite naują ekrano kopiją, kaip 1 žingsnyje. Pridėkite ją tame pačiame pokalbyje ir parašykite: **Ką spausti dabar?**

      Taip ir eikite – ekranas po ekrano, kol padarysite, ką norėjote.
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų paveikslėlis ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
    tip: DI mato tik tai, kas yra kopijoje. Tai, ko reikia, yra žemiau? Paslinkite puslapį ir padarykite dar vieną kopiją.
---
Tinka bet kuri svetainė ar programėlė: bilietų pardavimas, registracija, telefono nustatymai.

Paveikslėliuose – „ChatGPT“, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.

DI parodo kelią. Ką spausti – sprendžiate jūs.
