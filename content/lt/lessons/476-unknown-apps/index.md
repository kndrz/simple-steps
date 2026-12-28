---
# Pamoka: programėlė iš nuorodos, o „Android“ telefonas jos neleidžia diegti – spausti „Atšaukti“, nieko neleisti,
#   tikros programėlės ieškoti „Play“ parduotuvėje. Ne mokinio tekstas.
# Kodėl ši pamoka: netikri kurjerių, bankų ir „pinigų grąžinimo“ pranešimai siunčia nuorodą į programėlės failą, ne į
#   „Play“. Telefonas tokį diegimą sustabdo ir siūlo leisti jį nustatymuose – būtent to sukčiams ir reikia. Šalia – 197
#   (skambina ir liepia įsidiegti programą), 344 („Play Protect“), 34 (programėlės diegimas).
# Faktai (skaityta 2026-12-28):
# - „Android“ diegimo programos lietuviški žodžiai (https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/PackageInstaller/res/values-lt/strings.xml):
#   untrusted_external_source_warning – „Saugos sumetimais šiuo metu telefone neleidžiama diegti nežinomų programų iš
#   šio šaltinio. Tai galite pakeisti nustatymuose.“; mygtukai „Atšaukti“ ir „Nustatymai“; install_confirm_question –
#   „Ar norite įdiegti šią programą?“, mygtukas „Įdiegti“.
# - „Samsung“ Lietuva „Apsaugokite savo Samsung Galaxy įrenginį su Auto Blocker funkcija“
#   (https://www.samsung.com/lt/support/mobile-devices/apsaugokite-savo-galaxy-irengini-naudodami-naujaja-auto-blocker-funkcija/,
#   atnaujinta 2026-07-24): „Auto Blocker“ (Nustatymai > Sauga ir privatumas) blokuoja programas iš neįgaliotų
#   šaltinių; telefonuose, išleistuose su „One UI 6.1.1“, įjungta iš karto. Tada rodomas „Samsung“ perspėjimas.
# - „Google“ „Allow app installs from unverified developers“ (https://support.google.com/android/answer/17588095):
#   „Google“ dar labiau riboja programėles iš nepatvirtintų kūrėjų. Pamokos tai nekeičia: neleisti.
# - Patarimas, ką daryti jau įdiegus (išjungti telefoną, iš kito telefono skambinti bankui kortelėje parašytu
#   numeriu), – kaip 197 pamokoje.
# Paveikslėliai: nauji bežodžiai media/shared/unknownapp/blocked.svg, cancel.svg, card.svg; parduotuvė – 34 pamokos
#   media/shared/apps/store-android.svg.
id: 476-unknown-apps
status: published
unverified: "„Samsung“ ir kitų gamintojų telefonuose pranešimo žodžiai gali skirtis – niekas jų nematė"
order: 745
group: safe
reviewed: 2026-12-28
title: Telefonas neleidžia įdiegti programėlės iš nuorodos? Paspauskite „Atšaukti“
summary: Gavote nuorodą ir prašymą įsidiegti programėlę, o telefone parašyta, kad neleidžiama diegti nežinomų programų? Telefonas jus saugo. Paspauskite „Atšaukti“ – tikros bankų ir kurjerių programėlės yra „Play“ parduotuvėje.
minutes: 2
recipe: how-to
level: everyday
teaches: [unknown-apps]
skills: {unknown-apps: Sustabdyti programėlės diegimą iš nuorodos}
uses: [install-app]
platforms: [android]
short:
  - Programėlės nuoroda žinutėje – dažna sukčių gudrybė.
  - Telefone parašyta, kad neleidžiama diegti nežinomų programų? Paspauskite **Atšaukti**.
  - Nespauskite „Nustatymai“ ir nieko ten neįjunkite, kad ir ką sakytų skambinantysis.
  - Reikalingos programėlės ieškokite „Play“ parduotuvėje.
  - Jau įdiegėte ir įrašėte kodą? Išjunkite telefoną ir iš kito telefono paskambinkite bankui.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Paspaudėte nuorodą žinutėje, o telefone parašyta: „Saugos sumetimais šiuo metu telefone neleidžiama diegti nežinomų programų iš šio šaltinio“ (1). Telefonas sustabdė programėlę, kuri ne iš „Play“ parduotuvės.
    image:
      src: media/shared/unknownapp/blocked.svg
      alt: '„Android“ telefonas, ekrano viduryje – langas su keliomis teksto eilutėmis ir dviem mygtukais apačioje dešinėje. 1 – apibrėžtos teksto eilutės.'
  - title: Ką darote?
    kind: read
    text: |
      SMS žinutėje parašyta: „Siunta sulaikyta. Įsidiekite programėlę ir pasirinkite pristatymo laiką“, o po to – nuoroda. Paspaudėte, bet telefonas diegti neleidžia. Ką darote?
    compare:
      - text: Spaudžiu „Nustatymai“ ir leidžiu diegti
        why: Ne. Būtent to sukčiams ir reikia – programėlė gali perimti jūsų kodus ir pinigus.
        good: false
      - text: Spaudžiu „Atšaukti“ ir žinutę ištrinu
        why: Tinka. Tikras kurjeris programėlės per nuorodą nesiunčia.
        good: true
  - title: Paspauskite „Atšaukti“
    kind: do
    away: true
    text: Paspauskite **Atšaukti** (1). „Nustatymai“ nespauskite ir nieko ten neįjunkite.
    image:
      src: media/shared/unknownapp/cancel.svg
      alt: 'Tas pats langas. 1 – apibrėžtas kairysis iš dviejų mygtukų apačioje.'
      marked: [Atšaukti]
    tip: „Samsung“ telefono pranešime gali būti minima apsauga „Auto Blocker“. Elkitės taip pat – nieko neleiskite.
  - title: Ieškokite „Play“ parduotuvėje
    kind: do
    away: true
    text: Programėlė jums tikrai reikalinga? Atidarykite „Play“ parduotuvę (1) ir paieškos laukelyje (2) parašykite programėlės pavadinimą. Tikros bankų ir kurjerių programėlės yra ten.
    image:
      src: media/shared/apps/store-android.svg
      alt: 'Du „Android“ telefonai. 1 – pradžios ekrane apibrėžta parduotuvės piktograma su trikampiu. 2 – atsidariusios parduotuvės viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu.'
  - title: Jau įdiegėte?
    kind: do
    away: none
    sensitive: true
    text: Jau įdiegėte programėlę iš nuorodos ir įrašėte kodą? Išjunkite telefoną. Iš kito telefono paskambinkite bankui numeriu, parašytu kitoje kortelės pusėje (1).
    image:
      src: media/shared/unknownapp/card.svg
      alt: 'Mokėjimo kortelės kita pusė ir šalia telefonas su skambučio ekranu. 1 – apibrėžta kortelės teksto eilutė su telefono numeriu.'
---
Skambinantysis liepia įsidiegti programą? Padės pamoka [„Skambina ir liepia įsidiegti programą? Padėkite ragelį“](lesson:197-remote-access-scam).

Bijote, kad telefone jau yra virusų? Padės pamoka [„Bijote virusų „Android“ telefone? Patikrinkite „Play Protect““](lesson:344-play-protect).
