---
# Nauja tema: telefonas užrakintas PIN kodu, todėl pamesto telefono niekas neatvers. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“: „Atidarykite telefono programą „Nustatymai“, palieskite „Sauga“, „Ekrano užraktas“, pasirinkite
#   „PIN kodas“ ir vadovaukitės ekrane pateikiamomis instrukcijomis“; PIN – bent 4 skaitmenys, rekomenduojama 6
#   (https://support.google.com/android/answer/9079129?hl=lt, angliškai – Security, Screen lock, PIN). Gamintojų
#   meniu skiriasi, todėl pamoka moko ieškoti nustatymuose (kaip 27 ir 37 pamokos): „ekrano užraktas“.
#   Jau nustačius užraktą telefonas pirma paprašo dabartinio kodo (tas pats puslapis).
# - „iPhone“: „Nustatymai“ › „„Face ID“ ir prieigos kodas“ („„Touch ID“ ir prieigos kodas“ telefone su mygtuku) ›
#   „Įjungti prieigos kodą“ (https://support.apple.com/lt-lt/guide/iphone/iph14a867ae/ios; angliškai – Face ID &
#   Passcode, Turn Passcode On). Tas pats puslapis: pamiršus kodą telefoną tenka ištrinti per kompiuterį, todėl
#   pamoka pataria kodą užsirašyti ir laikyti namuose.
# - Kodas įvedamas du kartus; „Pixel“ po kiekvieno karto prašo mygtuko apačioje (Toliau, Patvirtinti), tada klausia
#   apie pranešimus užrakinimo ekrane. Gamintojų mygtukų vardai skiriasi, todėl tekstas sako „mygtuką apačioje“.
#   „iPhone“ po kodo dažnai paprašo „Apple“ paskyros slaptažodžio.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lock/).
id: 49-screen-lock
status: published
order: 118
group: device
reviewed: 2026-12-24
title: Užrakinkite telefoną PIN kodu
summary: Pametėte telefoną? Jei jis užrakintas kodu, niekas neatidarys nei telefono, nei jūsų žinučių, nei banko programėlės.
minutes: 3
recipe: how-to
level: everyday
teaches: [screen-lock]
skills: {screen-lock: Užrakinti telefoną PIN kodu}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paieškoje parašykite „ekrano užraktas“ ir pasirinkite **PIN kodas**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **„Face ID“ ir prieigos kodas**, tada **Įjungti prieigos kodą**.
  - Įrašykite 6 skaitmenis, kuriuos atsiminsite, ir pakartokite, kai telefonas paprašys.
  - Telefonas paklaus, ką rodyti užrakintame ekrane? Pasirinkite, kad pranešimų turinys būtų slepiamas.
  - Kodą užsirašykite ir laikykite namuose, ne prie telefono.
steps:
  - title: Koks kodas tinka
    kind: read
    text: Kodą kitam žmogui turi būti sunku atspėti. Svetimas pirmiausia bandys 123456, jūsų gimimo metus ir kitas jums svarbias datas.
    compare:
      - text: 123456 arba 111111
        why: Atspėjami per kelias sekundes.
        good: false
      - text: Jūsų gimimo metai
        why: Juos lengva sužinoti iš dokumentų ar socialinių tinklų.
        good: false
      - text: Šeši atsitiktiniai skaitmenys, ne data
        why: Sunku atspėti, o išmoksite per kelias dienas.
        good: true
  - title: Raskite ekrano užraktą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „ekrano užraktas“ ir paspauskite pirmąją eilutę (2). Telefonas prašo dabartinio kodo ar piešinio? Užraktas jau yra, naujo nereikia – šioje pamokoje du kartus spauskite **Toliau**.
    image:
      src: media/shared/lock/lock-find-android.svg
      alt: 'Du telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su spynos ženklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: Pirmoji eilutė vadinasi kitaip, pavyzdžiui, „Ekrano užrakto tipas“? Paspauskite ją.
  - title: Įrašykite PIN kodą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Sugalvokite šešis skaitmenis, kuriuos prisiminsite ir kurių kiti lengvai neatspės. Paspauskite **PIN kodas** (1). Įrašykite skaitmenis (2) ir paspauskite mygtuką apačioje dešinėje (3). Pakartokite ir vėl paspauskite jį.
    image:
      src: media/shared/lock/lock-pin-android.svg
      alt: 'Du telefonai. 1 – užrakto būdų sąraše apibrėžta eilutė su skaičiais 123. 2 – kitame ekrane apibrėžti šeši taškai virš skaičių mygtukų. 3 – apibrėžtas mėlynas mygtukas apačioje dešinėje.'
      marked: [PIN kodas]
    tip: Telefonas paklaus, ką rodyti užrakintame ekrane? Pasirinkite, kad pranešimų turinys būtų slepiamas, – kitaip telefoną radęs žmogus perskaitys ir SMS kodus. Užsirašėte kodą? Lapelį laikykite namuose, ne prie telefono.
  - title: Įjunkite prieigos kodą
    kind: do
    only: [iphone]
    away: true
    sensitive: false
    text: Atidarykite programėlę **Nustatymai**. Paspauskite **„Face ID“ ir prieigos kodas** (1), tada **Įjungti prieigos kodą** (2). Telefonas prašo dabartinio kodo? Užraktas jau yra, naujo nereikia – šioje pamokoje du kartus spauskite **Toliau**.
    image:
      src: media/shared/lock/lock-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su veido ženklu. 2 – kitame ekrane apibrėžta mėlyna eilutė.'
      marked: ["„Face ID“ ir prieigos kodas", Įjungti prieigos kodą]
      unmarked: {Nustatymai: earlier}
    tip: Telefonas su apvaliu mygtuku apačioje arba „iPad“ planšetė, kurios viršutinis mygtukas skaito piršto atspaudą? Ieškokite eilutės **„Touch ID“ ir prieigos kodas**.
  - title: Įrašykite kodą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Sugalvokite šešis skaitmenis, kuriuos prisiminsite ir kurių kiti lengvai neatspės. Įrašykite juos (1) ir pakartokite, kai telefonas paprašys. Paprašys „Apple“ paskyros slaptažodžio? Įrašykite jį – taip ir turi būti.
    image:
      src: media/shared/lock/lock-pin-iphone.svg
      alt: '„iPhone“ ekranas su skaičių klaviatūra apačioje. 1 – apibrėžti šeši apskritimai, du jau užpildyti.'
    tip: Užsirašėte kodą? Lapelį laikykite namuose, ne prie telefono. „Apple“ paskyros slaptažodžio nežinote? Paspauskite „Atšaukti“ – telefono kodas jau nustatytas.
---
Užrakintas telefonas prašo kodo kiekvieną kartą, kai jį įjungiate ar pažadinate. Kodo niekam nesakykite.

Žinučių tekstą užrakintame ekrane galėsite paslėpti ir vėliau: [Paslėpkite žinutes ir kodus užrakintame ekrane](lesson:191-lock-screen-previews).
