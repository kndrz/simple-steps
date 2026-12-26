---
# Kompiuterio pamoka: kad kompiuteris prašytų slaptažodžio ar PIN kodo, kai pabunda. Ne mokinio tekstas.
# Kodėl ši pamoka: 111 pamoka užrakina kompiuterį, bet užraktas nieko nesaugo, jei kompiuteris pabunda be slaptažodžio;
# 3 pamoka moko tik sugalvoti slaptažodį.
# Faktai (skaityta 2026-12-26):
# - „Windows“: Settings › Accounts › Sign-in options › PIN (Windows Hello) › Set up; ten pat „If you've been away…“
#   (Microsoft „Sign-in options in Windows“, support.microsoft.com/help/4028111).
# - „Mac“: System Settings › Lock Screen › „Require password after screen saver begins or display is turned off“ ›
#   Immediately („Apple“ Mac User Guide mchlp2270, mh11784). Nustatymai „Mac“ – angliški, kaip 107 pamokoje.
# - „Chromebook“: laikrodis › krumpliaratis › Security and privacy › Lock screen and sign-in › įrašyti slaptažodį ›
#   „Show lock screen when waking from sleep“ ir PIN arba slaptažodis (Google pagalba answer/2587994).
# - „Windows“ ir „Chromebook“ lietuviškų eilučių pavadinimų niekas nematė, todėl jos aprašomos, ne cituojamos.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/signin/).
id: 112-computer-password
status: published
order: 352
group: safe
reviewed: 2026-12-26
sensitive: true
unverified: "Windows ir Chromebook eilučių lietuviški pavadinimai paimti iš angliškos pagalbos ir aprašyti; tikrame ekrane jų niekas nematė"
title: Kad kompiuteris prašytų slaptažodžio
summary: Kompiuteris atsidaro be jokio slaptažodžio? Įjunkite PIN kodą ar slaptažodį – tada užraktas tikrai saugos.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-password]
skills: {computer-password: Įjungti kompiuterio slaptažodį}
platforms: [windows, mac, chromebook]
short:
  - „Windows“ – nustatymuose atidarykite paskyras, tada prisijungimo parinktis, ir nustatykite PIN kodą.
  - „Mac“ – nustatymuose atidarykite užrakinimo ekraną ir slaptažodžio prašykite iškart.
  - „Chromebook“ – nustatymuose atidarykite saugą ir įjunkite užrakinimo ekraną pabudus.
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
    text: Kartu paspauskite „Windows“ klavišą ir „I“. Kairėje pasirinkite paskyras (žmogaus ženklas), tada prisijungimo parinktis. Prie PIN kodo paspauskite nustatymo mygtuką (1). Du kartus įrašykite naują PIN kodą (2).
    image:
      src: media/shared/signin/signin-windows.svg
      alt: 'Nustatymų langas, kairėje pažymėta eilutė su žmogaus ženklu. 1 – apibrėžtas mygtukas eilutėje su spynos ženklu. 2 – apibrėžti keturi PIN kodo langeliai.'
    tip: Kompiuteris pirma paprašys dabartinio slaptažodžio? Įrašykite jį – tai jūsų paskyros slaptažodis.
  - title: Prašykite slaptažodžio iškart
    kind: do
    only: [mac]
    away: true
    text: Atidarykite nustatymus (**System Settings**), tada užrakinimo ekraną (**Lock Screen**). Eilutėje, kuri klausia, kada prašyti slaptažodžio, pasirinkite **Immediately** (1).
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
    text: Paspauskite laikrodį, tada krumpliaratį. Kairėje pasirinkite saugą ir privatumą (skydas), tada užrakinimo ekrano eilutę, ir įrašykite savo slaptažodį. Įjunkite užrakinimo ekraną pabudus (1). Pasirinkite PIN kodą arba slaptažodį (2).
    image:
      src: media/shared/signin/signin-chromebook.svg
      alt: 'Nustatymų langas, kairėje pažymėta eilutė su skydo ženklu. 1 – apibrėžtas jungiklis. 2 – apibrėžta viena iš dviejų parinkčių.'
    tip: Slaptažodis čia – tas pats, kurį įrašote prisijungdami prie „Google“ paskyros.
---
Kokį slaptažodį ar PIN kodą sugalvoti, rodo 3 pamoka. Kaip kompiuterį užrakinti, kai atsitraukiate, – 111 pamoka.
