---
# Interneto pamoka: svetimame kompiuteryje (bibliotekoje, viešbutyje, pas draugą) prisijungti inkognito lange,
# kad uždarius kompiuteris jūsų neprisimintų. Ne mokinio tekstas.
# Faktai („Chrome“ pagalba „Privatus naršymas“, https://support.google.com/chrome/answer/95464?hl=lt, skaityta 2026-12-25):
# - „Daugiau“ (trys taškai viršuje dešinėje) › „Naujas inkognito langas“; „Ctrl“ + „Shift“ + „n“ („Windows“,
#   „ChromeOS“), „⌘“ + „Shift“ + „n“ („Mac“).
# - Išėjus „Chrome“ nepalieka svetainių duomenų, slapukų ir lankytų svetainių įrašų; seansas baigiasi uždarius
#   visus inkognito langus. Mokykla, darbdavys ar interneto tiekėjas veiklą vis tiek gali matyti.
# - Atsisiųsti failai ir žymės lieka kompiuteryje (ta pati pagalba).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/private/).
id: 89-private-window
status: published
order: 321
group: internet
reviewed: 2026-12-25
title: Svetimame kompiuteryje naršykite inkognito lange
summary: Naudojatės bibliotekos ar draugo kompiuteriu? Prisijunkite inkognito lange, o jį uždarius, kompiuteris jūsų neprisimins.
minutes: 3
recipe: how-to
level: everyday
teaches: [private-window]
skills: {private-window: Naršyti inkognito lange}
platforms: [windows, mac, chromebook]
short:
  - Svetimame kompiuteryje atidarykite inkognito langą. Jame prisijunkite prie el. pašto, bet ne prie banko.
  - „Chrome“ naršyklėje paspauskite tris taškus viršuje dešinėje, tada **Naujas inkognito langas**.
  - Baigę uždarykite tą langą. Kompiuteris neprisimins nei paskyros, nei lankytų svetainių.
  - Atsisiųstus failus ištrinkite patys – jie lieka kompiuteryje.
steps:
  - title: Kam to reikia
    kind: read
    text: Svetimame kompiuteryje prisijungti galima įvairiai. Tik vienas būdas nepalieka jūsų paskyros kitam.
    compare:
      - text: Prisijungti įprastame lange
        why: Kompiuteris gali jus prisiminti. Kitas žmogus galės atidaryti jūsų el. paštą.
        good: false
      - text: Išsaugoti slaptažodį naršyklėje
        why: Kitas žmogus prisijungs jūsų vardu net be slaptažodžio.
        good: false
      - text: Prisijungti tamsiame inkognito lange
        why: Tinka. Uždarius langą, kompiuteris pamirš paskyrą ir lankytas svetaines.
        good: true
  - title: Atidarykite inkognito langą
    kind: do
    away: browser
    text: „Chrome“ naršyklės viršuje dešinėje paspauskite tris taškus (1), tada **Naujas inkognito langas** (2).
    image:
      src: media/shared/private/private-open.svg
      alt: 'Naršyklės langas. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – jų meniu apibrėžta trečioji eilutė su kepurės ir akinių ženklu.'
      marked: [tris taškus, Naujas inkognito langas]
    tip: Norite greičiau? Laikydami nuspaustus Ctrl ir Shift („Mac“ – Cmd ir Shift), paspauskite N. Naudojatės kita naršykle? Jos meniu ieškokite žodžio „InPrivate“ arba „privatus“.
  - title: Prisijunkite tamsiame lange
    kind: do
    away: true
    sensitive: true
    text: Atsidarys tamsus langas, viršuje – kepurės ir akinių ženklas (1). Tame lange atidarykite el. paštą ir prisijunkite kaip įprastai.
    image:
      src: media/shared/private/private-window.svg
      alt: 'Tamsus naršyklės langas. 1 – viršuje dešinėje apibrėžtas kepurės ir akinių ženklas.'
      marked: [kepurės ir akinių ženklas]
    tip: Svetainė siūlo jus įsiminti šiame kompiuteryje? Atsisakykite.
    warning: 'Prie banko čia neprisijunkite: svetimas kompiuteris gali įrašyti, ką rašote. Inkognito langas nuo to neapsaugo.'
  - title: Baigę uždarykite langą
    kind: do
    only: [windows, chromebook]
    away: true
    text: Baigę paspauskite kryželį tamsaus lango viršuje dešinėje (1). Kompiuteris pamirš jūsų paskyrą.
    image:
      src: media/shared/private/private-close.svg
      alt: 'Tamsus naršyklės langas. 1 – viršuje dešinėje apibrėžtas kryželis.'
      marked: [kryželį]
    tip: Atidarėte kelis tamsius langus? Uždarykite visus.
  - title: Baigę uždarykite langą
    kind: do
    only: [mac]
    away: true
    text: Baigę paspauskite raudoną mygtuką tamsaus lango viršuje kairėje (1). Kompiuteris pamirš jūsų paskyrą.
    image:
      src: media/shared/private/private-close-mac.svg
      alt: 'Tamsus naršyklės langas. 1 – viršuje kairėje apibrėžtas raudonas mygtukas.'
      marked: [raudoną mygtuką]
    tip: Atidarėte kelis tamsius langus? Uždarykite visus.
---
Inkognito langas neslepia jūsų nuo svetainių ar darbdavio. Jis tik užtikrina, kad šis kompiuteris jūsų neprisimins. Atsisiųsti failai lieka kompiuteryje, todėl ištrinkite juos patys.
