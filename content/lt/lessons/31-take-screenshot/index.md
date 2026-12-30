---
# Pirmųjų žingsnių pamoka: ekrano kopija ir kur ją rasti. Ne mokinio tekstas.
# Ją siūlo kitų pamokų žingsniai, kuriems reikia ekrano kopijos (detour:), pvz., 26 pamoka; pabaigoje
# mokinys grįžta į tą patį žingsnį.
# Faktai patikrinti 2026-12-23 (tie patys, kaip 28 pamokoje):
# - „Android“: „Press the Power and Volume down buttons at the same time“; nepavyko – palaikyti maitinimo mygtuką
#   kelias sekundes ir paspausti „Screenshot“ (https://support.google.com/android/answer/9075928). Lietuviškas
#   žodis „Ekrano kopija“ – sistemos: frameworks/base, values-lt/strings.xml, global_action_screenshot.
# - „iPhone“: šoninis ir garsumo didinimo mygtukai vienu metu, greitai atleisti; su pradžios mygtuku – pradžios ir
#   šoninis (https://support.apple.com/102616). „iPad“ (tie patys žingsniai): viršutinis ir bet kuris garsumo mygtukas;
#   su pradžios mygtuku – viršutinis ir pradžios (https://support.apple.com/102500, skaityta 2026-12-25). „iOS 26“ kopiją rodo per visą ekraną: varnelė viršuje, tada
#   „Išsaugoti programoje „Nuotraukos““ („iOS 26.7.1“, applelocalization.com). Maža kopija kampe išsisaugo pati.
# - „Windows“: „Windows logo key + Shift + S“ – pažymėta ekrano dalis patenka į iškarpinę
#   (https://support.microsoft.com/windows/keyboard-shortcuts-in-windows-dcc61a57-8ff0-cffe-9796-cb9706c75eec).
# - „Mac“: „Shift-Command-3“ išsaugo failą; pridėjus „Control“, kopija patenka į iškarpinę
#   (https://support.apple.com/102646). Visur ta pati „Mac“ kombinacija: 28 pamokoje ir „Įstrigote?“ lange.
# - „Chromebook“ (patikrinta 2026-12-24): „Ctrl + Show windows“ – viso ekrano kopija; kopijos ir įrašai
#   „are automatically copied to your clipboard“ ir išsaugomi aplanke „Downloads“
#   (https://support.google.com/chromebook/answer/10474268). Langų rodymo klavišas – stačiakampis su dviem
#   brūkšneliais viršutinėje eilėje. Įklijuojama Ctrl + V, kaip „Windows“ kompiuteryje.
# - „Chromebook“ žingsniai (8, 9) eina pamokos gale: kitų žingsnių numeriai nepasikeitė, todėl STEP_MOVES
#   eilutės ir serverio migracijos nereikia.
# - 2 žingsnis: kopiją mokinys pamato šiame puslapyje (proof: true). Telefone – failo pasirinkimas (atsiveria
#   nuotraukos), kompiuteryje – įklijavimas. Paveikslėlis niekur nesiunčiamas (docs/SECURITY-MODEL.md).
id: 31-take-screenshot
status: published
order: 31
group: device
reviewed: 2026-12-23
title: Padarykite ekrano kopiją
summary: Ekrano kopija – tai ekrano nuotrauka. Ją galite parodyti DI ar artimam žmogui. Padarysite ją per minutę.
minutes: 3
recipe: how-to
level: start
teaches: [screenshot]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Android“ telefone vienu metu paspauskite maitinimo ir garsumo mažinimo mygtukus.
  - „iPhone“ telefone vienu metu paspauskite šoninį ir garsumo didinimo mygtukus.
  - „Windows“ kompiuteryje, laikydami nuspaustus „Windows“ ir Shift klavišus, paspauskite S, tada pele pažymėkite ekrano dalį.
  - „Mac“ kompiuteryje, laikydami nuspaustus Control, Shift ir Cmd, paspauskite 3. „Chromebook“ kompiuteryje, laikydami nuspaustą Ctrl, paspauskite langų rodymo klavišą.
  - Telefone kopija atsiranda tarp nuotraukų. Kompiuteryje, norėdami ją įklijuoti, laikykite nuspaudę Ctrl („Mac“ – Cmd) ir paspauskite V.
explain:
  diagram: flow
  parts: [smartphone, {show: camera, look: amber}, helper]
  alt: 'Iš kairės į dešinę: telefonas, geltonas fotoaparatas ir pagalbininkas.'
  lines:
    - Tai kaip nufotografuoti savo ekraną, tik be fotoaparato.
    - Kopiją galite nusiųsti DI ar artimam žmogui. Jie pamatys viską, kas ekrane, todėl pirma pažiūrėkite patys.
steps:
  - title: Padarykite ekrano kopiją
    kind: do
    only: [android]
    away: none
    text: |
      Išbandykite čia pat: padarykite šio puslapio kopiją.

      Vienu metu paspauskite garsumo mažinimo (1) ir maitinimo (2) mygtukus ir atleiskite. Ekranas mirktelės: kopija jau tarp jūsų nuotraukų.
    image:
      src: media/shared/basics/screenshot-android.svg
      alt: '„Android“ telefono viršus iš priekio. Dešiniajame krašte apibrėžti du mygtukai: 1 – ilgo garsumo mygtuko apatinis galas, 2 – po juo trumpas maitinimo mygtukas.'
    tip: Nieko neįvyko? Kelias sekundes palaikykite nuspaustą maitinimo mygtuką ir paspauskite **Ekrano kopija**.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [iphone]
    away: none
    text: |
      Išbandykite čia pat: padarykite šio puslapio kopiją.

      Vienu metu paspauskite šoninį ir garsumo didinimo mygtukus ir iškart atleiskite. Kopija užėmė visą ekraną? Viršuje paspauskite varnelę, tada **Išsaugoti programoje „Nuotraukos“**.
    image:
      src: media/shared/basics/screenshot-iphone.svg
      alt: „iPhone“ telefono viršus iš priekio. Apibrėžti du mygtukai – garsumo didinimo mygtukas kairiajame krašte ir šoninis mygtukas dešiniajame.
      marked: [šoninį, garsumo didinimo]
      unmarked: {Išsaugoti programoje „Nuotraukos“: later}
    tip: Maža kopija ekrano kampe išsisaugo pati. Jūsų „iPhone“ turi apvalų pradžios mygtuką? Vienu metu paspauskite pradžios ir šoninį mygtukus. „iPad“ planšetėje vienu metu paspauskite viršutinį ir bet kurį garsumo mygtuką, o jei ji turi pradžios mygtuką – viršutinį ir pradžios.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [windows]
    away: none
    text: |
      Išbandykite čia pat: padarykite šio puslapio kopiją.

      Laikydami nuspaustus „Windows“ ir Shift klavišus, paspauskite S (1). Ekranas patamsės. Nuspauskite pelės mygtuką viename puslapio kampe ir neatleisdami patempkite iki priešingo (2). Kopiją kompiuteris įsimena pats.
    image:
      src: media/shared/basics/screenshot-windows.svg
      alt: 'Klaviatūra ir ekranas. 1 – apibrėžti klavišai S, Shift ir „Windows“ klavišas su keturiais langeliais. 2 – pritemusiame ekrane pele apvestas plotas, jo kampe apibrėžta rodyklė.'
    tip: Nieko neįvyko? Paspauskite klavišą Print Screen (PrtSc).
  - title: Padarykite ekrano kopiją
    kind: do
    only: [mac]
    away: none
    text: |
      Išbandykite čia pat: padarykite šio puslapio kopiją.

      Laikydami nuspaustus Control, Shift ir Cmd, paspauskite 3. Ekrane niekas nepasikeičia, bet „Mac“ įsimena viso ekrano kopiją.
    image:
      src: media/shared/basics/screenshot-mac.svg
      alt: „Mac“ klaviatūros dalis. Apibrėžti keturi klavišai – skaičius 3 viršuje ir Shift, Control bei Cmd apačioje.
  - title: Pažiūrėkite savo kopiją
    kind: do
    only: [android, iphone]
    away: none
    proof: true
    text: |
      Paspauskite **Pasirinkti ekrano kopiją**. Telefone atsidarys nuotraukos: paspauskite naujausią, ką tik padarytą kopiją.

      Matote šį puslapį? Pavyko.
    image:
      src: media/shared/basics/proof-pick.svg
      alt: 'Ši pamoka telefone. Apibrėžtas didelis geltonas mygtukas su paveikslėlio ženklu – pasirinkti ekrano kopiją.'
      marked: [Pasirinkti ekrano kopiją]
    tip: '„iPhone“ gali paklausti, iš kur imti: pasirinkite nuotraukų biblioteką. Kopijos nėra? Grįžkite atgal ir padarykite ją dar kartą.'
  - title: Pažiūrėkite savo kopiją
    kind: do
    only: [windows]
    away: none
    proof: true
    text: |
      Laikydami nuspaustą Ctrl, paspauskite V. Kopija atsiras čia pat.

      Matote šį puslapį? Pavyko.
    image:
      src: media/shared/basics/paste-windows.svg
      alt: Klaviatūra. Apibrėžti du klavišai – Ctrl apačioje kairėje ir V.
    tip: Nieko neatsirado? Grįžkite atgal. Laikydami nuspaustus „Windows“ ir Shift klavišus, vėl paspauskite S.
  - title: Pažiūrėkite savo kopiją
    kind: do
    only: [mac]
    away: none
    proof: true
    text: |
      Laikydami nuspaustą Cmd, paspauskite V. Kopija atsiras čia pat.

      Matote šį puslapį? Pavyko.
    image:
      src: media/shared/basics/paste-mac.svg
      alt: „Mac“ klaviatūra. Apibrėžti du klavišai – Cmd apačioje ir V.
    tip: Nieko neatsirado? Grįžkite atgal. Laikydami nuspaustus Control, Shift ir Cmd, vėl paspauskite 3.
  - title: Padarykite ekrano kopiją
    kind: do
    only: [chromebook]
    away: none
    text: |
      Išbandykite čia pat: padarykite šio puslapio kopiją.

      Laikydami nuspaustą Ctrl, paspauskite langų rodymo klavišą viršutinėje eilėje – stačiakampį su dviem brūkšneliais. Apačioje dešinėje trumpam pasirodys maža kopija: kompiuteris ją įsiminė.
    image:
      src: media/shared/basics/screenshot-chromebook.svg
      alt: Kompiuterio klaviatūra. Apibrėžti du klavišai – Ctrl apačioje kairėje ir langų rodymo klavišas viršutinėje eilėje, stačiakampis su dviem brūkšneliais.
    tip: Nieko neįvyko? Laikydami nuspaustą Ctrl, vėl paspauskite langų rodymo klavišą.
  - title: Pažiūrėkite savo kopiją
    kind: do
    only: [chromebook]
    away: none
    proof: true
    text: |
      Laikydami nuspaustą Ctrl, paspauskite V. Kopija atsiras čia pat.

      Matote šį puslapį? Pavyko.
    image:
      src: media/shared/basics/paste-chromebook.svg
      alt: Kompiuterio klaviatūra. Apibrėžti du klavišai – Ctrl apačioje kairėje ir V.
    tip: Nieko neatsirado? Grįžkite atgal. Laikydami nuspaustą Ctrl, vėl paspauskite langų rodymo klavišą.
---
Telefone kopijos lieka tarp kitų nuotraukų. Nereikalingą galite ištrinti. „Chromebook“ kompiuteryje jos lieka aplanke „Atsisiuntimai“.
