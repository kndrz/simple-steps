---
# Kompiuterio pamoka: kad kompiuteris prašytų slaptažodžio ar PIN kodo, kai pabunda. Ne mokinio tekstas.
# Kodėl ši pamoka: 111 pamoka užrakina kompiuterį, bet užraktas nieko nesaugo, jei kompiuteris pabunda be slaptažodžio;
# 3 pamoka moko tik sugalvoti slaptažodį.
# Faktai (skaityta 2026-12-26):
# - „Windows“: Settings › Accounts › Sign-in options › PIN (Windows Hello) › Set up; ten pat „If you've been away…“
#   (Microsoft „Sign-in options in Windows“, support.microsoft.com/help/4028111). Vietinė paskyra be slaptažodžio
#   PIN kodo nenustato („You must add a password before you can use this sign-in option“, ASUS FAQ 1047129);
#   slaptažodis pridedamas ten pat: Password › Add (ASUS FAQ 1044729).
# - „Mac“: System Settings › Lock Screen › „Require password after screen saver begins or display is turned off“ ›
#   Immediately („Apple“ Mac User Guide mchlp2270, mh11784). Nustatymai „Mac“ – angliški, kaip 107 pamokoje.
# - „Chromebook“: laikrodis › krumpliaratis › Privacy and security › Lock screen and sign-in › įrašyti slaptažodį ›
#   „Lock when sleeping or lid is closed“ ir PIN or password (Google pagalba answer/2587994?hl=en, skaityta 2026-12-26).
# - Lietuviški pavadinimai: Microsoft lt „use a screen reader to navigate sign-in options in Windows“ (Parametrai ›
#   Paskyros › Prisijungimo parinktys › PIN (Windows Hello)) ir Google pagalba 2587994 hl=lt (Privatumas ir sauga ›
#   Užrakinimo ekranas ir prisijungimas, „Užrakinti, kai įjungta miego būsena arba uždarytas dangtelis“, PIN kodas
#   arba slaptažodis › Nustatyti PIN kodą; PIN – bent 6 skaitmenys). „Windows“ nustatymo mygtuko žodžio nėra – aprašomas.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/signin/).
id: 112-computer-password
status: published
order: 352
group: safe
reviewed: 2026-12-26
sensitive: true
unverified: "Windows PIN nustatymo mygtuko lietuviško žodžio niekas nematė, todėl jis aprašomas"
title: Nustatykite, kad kompiuteris prašytų slaptažodžio
summary: Kompiuteris atsidaro be jokio slaptažodžio? Įjunkite PIN kodą ar slaptažodį – tada užraktas tikrai saugos.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-password]
skills: {computer-password: Įjungti kompiuterio slaptažodį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ kompiuterio nustatymuose atidarykite skiltį **Paskyros**, tada **Prisijungimo parinktys**, ir nustatykite PIN kodą.
  - „Mac“ kompiuterio nustatymuose (**System Settings**) atidarykite užrakinimo ekraną (**Lock Screen**) ir pasirinkite „iškart“ (**Immediately**).
  - „Chromebook“ kompiuterio nustatymuose atidarykite skiltį **Privatumas ir sauga**, tada **Užrakinimo ekranas ir prisijungimas**, ir įjunkite užraktą.
  - Paskui kompiuteris kiekvieną kartą paprašys PIN kodo ar slaptažodžio.
steps:
  - title: Ar jūsų kompiuteris prašo slaptažodžio?
    kind: read
    text: |
      Atidarote nešiojamąjį kompiuterį – ir iškart matote savo laiškus. Lygiai taip juos pamatytų ir kitas.
    compare:
      - text: Palikti be slaptažodžio
        why: Kas atidarys kompiuterį, tas matys viską.
        good: false
      - text: Slaptažodį užsirašyti ant lapelio prie ekrano
        why: Jį perskaitys kiekvienas, kas prieis.
        good: false
      - text: Įjungti PIN kodą ar slaptažodį
        why: Tinka. Kompiuterį atidarysite tik jūs.
        good: true
  - title: Nustatykite PIN kodą
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite I. Kairėje pasirinkite **Paskyros**, tada **Prisijungimo parinktys**. Paspauskite **PIN (Windows Hello)** ir nustatymo mygtuką (1). Du kartus įrašykite naują PIN kodą (2).
    image:
      src: media/shared/signin/signin-windows.svg
      alt: 'Nustatymų langas, kairėje pažymėta eilutė su žmogaus ženklu. 1 – apibrėžtas mygtukas eilutėje su spynos ženklu. 2 – apibrėžti keturi PIN kodo laukeliai.'
      marked: [PIN (Windows Hello)]
      unmarked: {Paskyros: earlier, Prisijungimo parinktys: earlier}
    tip: Kompiuteris pirma prašo dabartinio slaptažodžio? Įrašykite jį – tai jūsų paskyros slaptažodis (tinka ir „Microsoft“ paskyros slaptažodis). Ekrane rašoma, kad pirma reikia slaptažodžio? Tame pačiame puslapyje, eilutėje apie slaptažodį, jį pridėkite ir grįžkite prie PIN kodo.
  - title: Nustatykite, kad slaptažodžio prašytų iškart
    kind: do
    only: [mac]
    away: true
    text: Viršuje kairėje paspauskite obuolį ir pasirinkite nustatymus (**System Settings**), tada užrakinimo ekraną (**Lock Screen**). Eilutėje, kurioje klausiama, kada prašyti slaptažodžio, pasirinkite „iškart“ (**Immediately**) (1).
    image:
      src: media/shared/signin/signin-mac.svg
      alt: 'Nustatymų langas, kairėje pažymėta eilutė su spynos ženklu. 1 – dešinėje apibrėžtas išskleidžiamas sąrašas.'
      marked: [Immediately]
      unmarked: {System Settings: earlier, Lock Screen: earlier}
    tip: „Mac“ neturi slaptažodžio? Nustatymuose atidarykite naudotojus (**Users & Groups**) ir jį nustatykite.
  - title: Įjunkite užrakinimo ekraną
    kind: do
    only: [chromebook]
    away: true
    text: Paspauskite laikrodį, tada krumpliaratį. Kairėje pasirinkite **Privatumas ir sauga**, tada **Užrakinimo ekranas ir prisijungimas**; įrašykite slaptažodį. Įjunkite jungiklį **Užrakinti, kai įjungta miego būsena arba uždarytas dangtelis** (1). Pasirinkite **PIN kodas arba slaptažodis** (2).
    image:
      src: media/shared/signin/signin-chromebook.svg
      alt: 'Nustatymų langas, kairėje pažymėta eilutė su skydo ženklu. 1 – apibrėžtas jungiklis. 2 – apibrėžta viena iš dviejų parinkčių.'
      marked: ["Užrakinti, kai įjungta miego būsena arba uždarytas dangtelis", PIN kodas arba slaptažodis]
      unmarked: {Privatumas ir sauga: earlier, Užrakinimo ekranas ir prisijungimas: earlier}
    tip: Slaptažodis čia – jūsų „Google“ paskyros. Paskui paspauskite PIN kodo nustatymo mygtuką; PIN kodą turi sudaryti bent 6 skaitmenys.
---
Kokį slaptažodį ar PIN kodą sugalvoti, rodo 3 pamoka. Kaip užrakinti kompiuterį, kai nuo jo pasitraukiate, – 111 pamoka.
