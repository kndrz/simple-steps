---
# Įrenginio pamoka: telefonas ima viską sakyti balsu, o paspaudimai „neveikia“ – netyčia įsijungė ekrano skaitytuvas
# („Android“ – „TalkBack“, „iPhone“ – „VoiceOver“). Ne mokinio tekstas.
# Kodėl ši pamoka: skaitytuvą įjungia kišenėje nuspausti abu garsumo mygtukai, trys šoninio mygtuko paspaudimai ar
# smalsūs vaiko pirštai. Tada vienas palietimas tik pažymi (rėmelis ir balsas), ir žmogus mano, kad telefonas sugedo.
# Nieko nesugedo: vienas palietimas pažymi, du greiti paspaudimai atidaro, slenkama dviem („iPhone“ – trimis) pirštais.
# Kaimynės: 77 pamoka (priešinga – skaitymas balsu savo noru), 27 pamoka (didesnės raidės, tie patys nustatymų
# skyriai), 134 pamoka (nustatymų paieška), 188 pamoka („TalkBack“ tik paminėtas).
# Pamoka NIEKADA neprašo skaitytuvo įjungti, kad būtų galima pasipraktikuoti. Todėl 2–4 žingsniai yra kind: read
# („jei taip nutiks, darykite štai ką“, docs/LESSONS.md „Step kinds“): kai telefonas nekalba, tie patys mygtukai
# skaitytuvą įjungia. Vienintelis kind: do – 5 žingsnis: išjungti spartųjį klavišą saugu bet kada. Praktika –
# „Pasitikrinkite“ klausimai su naujais pavyzdžiais.
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“, „„TalkBack“ išjungimas“, https://support.google.com/accessibility/android/answer/14252950?hl=lt):
#   „Paspauskite abu garsumo klavišus ir palaikykite kelias sekundes“, „Palaukite patvirtinimo, kad „TalkBack“
#   išjungta“; nustatymuose – „Nustatymai“ › „Pritaikomumas“ › „TalkBack“ › jungiklis „Naudoti „TalkBack““ ›
#   patvirtinimo lange „Išjungti“; „palieskite elementą vienu pirštu, tada dukart palieskite“; slinkti –
#   „palieskite ekraną dviem pirštais ir vilkite aukštyn arba žemyn“; pranešimų juosta atidaroma braukiant dviem
#   pirštais žemyn nuo ekrano viršaus (EN: „from the top of the screen, swipe down with 2 fingers“). Paskutinis
#   veiksmas tame pačiame puslapyje: „Nustatymai“ › „Pritaikomumas“ › „TalkBack“ › išjungti „„TalkBack“ spartusis
#   klavišas“ („To make sure you don't accidentally turn on TalkBack in the future“). Gestai:
#   https://support.google.com/accessibility/android/answer/6151827?hl=lt („Palieskite“ – pasirinkti, „Dukart
#   palieskite“ – suaktyvinti, „Dviem pirštais perbraukite aukštyn arba žemyn“ – slinkti). Spartieji klavišai:
#   https://support.google.com/accessibility/android/answer/7650693?hl=lt.
#   Balso komandos („Hey Google, turn off TalkBack“) pamokoje nėra: lietuviškai jos niekas nepatikrino.
# - „Samsung“ (https://www.samsung.com/us/support/answer/ANS00092222, puslapio data 2024-06-12): abu garsumo
#   mygtukai laikomi bent 3 sekundes („for at least 3 seconds“), veikia tik kai įjungtas „TalkBack“ spartusis
#   klavišas; per nustatymus – dviem pirštais braukti žemyn nuo viršaus, nustatymų ženklą paliesti ir paspausti du
#   kartus, dviem pirštais slinkti iki „Accessibility“, „TalkBack“, jungiklis viršuje, „Turn off“; spartusis
#   klavišas išjungiamas „Accessibility“ › „Advanced settings“. Lietuviški žodžiai – „Nustatymai“ › „Prieiga
#   neįgaliesiems“ › „TalkBack“ (https://www.samsung.com/lt/support/mobile-devices/galaxy-device-touchscreen-issue/,
#   atnaujinta 2026-08-23, skyrius „Išjunkite TalkBack“). Senuose telefonuose („One UI“ iki 3.1) skaitytuvas
#   vadinosi „Voice Assistant“ – pamokoje jo nėra.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph3e2e415f/ios, „iOS 27“): „Pasirinkite „Nustatymai“ >
#   „Prieinamumas“ > „VoiceOver“, tada įjunkite arba išjunkite „VoiceOver““; „Naudokite „Prieinamumo sparčiąją
#   komandą“, jei nustatėte, kad ja būtų įjungiamas „VoiceOver““; „Naudojant „VoiceOver“ pakeičiami „iPhone“
#   valdymo judesiai“; „Jei judesys neveikia, pabandykite jį atlikti greičiau“. Sparčioji komanda
#   (https://support.apple.com/lt-lt/guide/iphone/iph3e2e31a5/ios): „Nustatymai“ › „Prieinamumas“ › „Prieinamumo
#   sparčioji komanda“, „Triskart spustelėkite šoninį mygtuką arba pradžios mygtuką“. Judesiai
#   (https://support.apple.com/lt-lt/guide/iphone/iph3e2e2281/ios): „Pasirinkti ir ištarti elementą“ – paliesti,
#   „Suaktyvinti pasirinktą elementą“ – „Palietimas dukart“, „Slinkti žemyn per vieną puslapį“ – „Perbraukite
#   aukštyn trim pirštais“. Pradžios ekranas (https://support.apple.com/lt-lt/guide/iphone/iph3e2e2329/ios):
#   „vilkite vieną pirštą nuo apatinio ekrano krašto, kol telefonas suvibruos“, „tada pirštą pakelkite“. „Siri“
#   komanda puslapyje angliška („Turn on VoiceOver“) – lietuviškai „Siri“ nekalba, todėl pamokoje jos nėra.
# - Paleidus telefoną iš naujo, skaitytuvas lieka įjungtas: tai nustatymas, ne gedimas. Šio sakinio pagalbos
#   puslapiuose nėra, tai žinomas abiejų sistemų elgesys (1 žingsnio palyginimas).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/screenreader/): kalbantis telefonas su
# rėmeliu aplink programėlę ir garso bangomis, apibrėžti garsumo mygtukai („Android“) arba šoninis mygtukas su
# trimis taškais („iPhone“), šalia – nutilęs telefonas; nustatymų sąrašas su apibrėžta eilute (žmogaus ženklas),
# tada skaitytuvo eilutė (garsiakalbis), taškas ir du taškai reiškia „palieskite kartą, paspauskite du kartus“,
# du arba trys pirštai su rodykle – slinkimą; apibrėžtas įjungtas jungiklis ir patvirtinimo lango dešinysis
# mygtukas („Android“) arba jungiklis prieš ir po („iPhone“); sparčiojo klavišo jungiklis („Android“) ir eilutė su
# varnele („iPhone“); testui – kalbantis telefonas su rėmeliu (be žymų).
id: 235-screen-reader-off
status: published
order: 504
group: device
reviewed: 2026-12-27
unverified: "Žodžiai „Pritaikomumas“, „Prieiga neįgaliesiems“, „Išjungti“, „Prieinamumas“, „Prieinamumo sparčioji komanda“ ir jungiklių pavadinimai paimti iš lietuviškų „Google“, „Samsung“ ir „Apple“ pagalbos puslapių (2026-12-27); tikrame telefone jų niekas nematė. „Samsung“ sparčiojo klavišo kelias lietuviškai nepatikrintas"
title: Telefonas viską skaito balsu? Išjunkite ekrano skaitytuvą
summary: Telefonas ėmė kalbėti, o paspaudimai nebeveikia? Jis nesugedo – netyčia įsijungė ekrano skaitytuvas. Išjungsite jį per minutę.
minutes: 4
recipe: how-to
level: everyday
teaches: [screen-reader-off]
skills: {screen-reader-off: Išjungti netyčia įsijungusį ekrano skaitytuvą}
platforms: [android, iphone]
short:
  - Telefonas kalba, o palietus tik atsiranda rėmelis? Netyčia įsijungė ekrano skaitytuvas. Telefonas nesugedo.
  - Kol skaitytuvas įjungtas, tai, ką norite atidaryti, palieskite vieną kartą, tada greitai paspauskite du kartus. Sąrašą slinkite dviem pirštais („iPhone“ telefone – trimis).
  - 'Greitasis būdas: „Android“ telefone apie 3 sekundes palaikykite nuspaudę abu garsumo mygtukus, „iPhone“ telefone tris kartus greitai paspauskite šoninį mygtuką. Kai telefonas nekalba, to nedarykite – taip skaitytuvas ir įsijungia.'
  - Nepavyko? „Android“ telefone atidarykite programėlę „Nustatymai“, tada „Pritaikomumas“ („Samsung“ telefone – „Prieiga neįgaliesiems“) › „TalkBack“ ir išjunkite viršutinį jungiklį.
  - „iPhone“ telefone atidarykite programėlę „Nustatymai“, tada „Prieinamumas“ › „VoiceOver“ ir išjunkite jungiklį.
steps:
  - title: Telefonas nesugedo
    kind: read
    text: Telefonas viską sako balsu, o palietus tik atsiranda rėmelis? Netyčia įsijungė ekrano skaitytuvas – pagalba žmonėms, kurie ekrano nemato. Kol jis įjungtas, vienu palietimu ką nors tik pažymite, o atidarote dviem greitais paspaudimais.
    compare:
      - text: Išjungti ir vėl įjungti telefoną arba nešti jį į taisyklą
        why: Vėl įjungtas telefonas kalbės toliau – skaitytuvas pats neišsijungia. Taisyti nėra ko.
        good: false
      - text: Paliesti vieną kartą, tada greitai paspausti du kartus
        why: 'Taip valdomas kalbantis telefonas: atidarysite nustatymus ir skaitytuvą išjungsite.'
        good: true
  - title: Greitasis būdas
    kind: read
    only: [android]
    text: Telefonas kalba? Vienu metu nuspauskite abu garsumo mygtukus (1) ir palaikykite apie 3 sekundes. Telefonas pasakys, kad „TalkBack“ išjungtas, ir rėmelis dings. Kai telefonas nekalba, abiejų mygtukų kartu nelaikykite nuspaudę – taip skaitytuvas ir įsijungia.
    image:
      src: media/shared/screenreader/quick-android.svg
      alt: 'Du „Android“ telefonai. Kairysis kalba: šalia garso bangos, programėlė apvesta žaliu rėmeliu. 1 – apibrėžti garsumo mygtukai šone, į juos rodo dvi rodyklės. Dešinysis nutilęs, rėmelio nebėra.'
    tip: Niekas nepasikeitė? Šis būdas veikia tik tada, kai įjungtas „TalkBack“ spartusis klavišas. Skaitytuvą išjunkite nustatymuose. Kaip tai padaryti, rodo kiti du žingsniai.
  - title: Greitasis būdas
    kind: read
    only: [iphone]
    text: Telefonas kalba? Tris kartus greitai paspauskite šoninį mygtuką (1). Telefonas nutils, rėmelis dings. Kai telefonas nekalba, mygtuko tris kartus nespauskite – taip skaitytuvas ir įsijungia.
    image:
      src: media/shared/screenreader/quick-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairysis kalba: šalia garso bangos, programėlė apvesta juodu rėmeliu. 1 – apibrėžtas šoninis mygtukas, šalia trys taškai. Dešinysis nutilęs, rėmelio nebėra.'
    tip: Telefono apačioje yra apvalus mygtukas? Tris kartus paspauskite jį. Niekas nepasikeitė? Šis būdas veikia tik tada, kai nustatyta „Prieinamumo sparčioji komanda“. Skaitytuvą išjunkite nustatymuose. Kaip tai padaryti, rodo kiti du žingsniai.
  - title: Atidarykite skaitytuvo nustatymus
    kind: read
    only: [android]
    text: Viską, ką norite atidaryti, palieskite vieną kartą, tada greitai paspauskite du kartus. Taip atidarykite programėlę **Nustatymai**, tada skiltį **Pritaikomumas** (1) ir eilutę **TalkBack** (2). Sąrašą slinkite dviem pirštais. „Samsung“ telefone skiltis vadinasi **Prieiga neįgaliesiems**.
    image:
      src: media/shared/screenreader/open-android.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su žmogaus ženklu; šalia taškas ir du taškai, apačioje du pirštai su rodykle. 2 – kitame puslapyje apibrėžta pirmoji eilutė.'
    tip: Programėlės „Nustatymai“ nematote? Dviem pirštais braukite žemyn nuo ekrano viršaus, palieskite krumpliaratį ir greitai paspauskite du kartus.
  - title: Atidarykite skaitytuvo nustatymus
    kind: read
    only: [iphone]
    text: Viską, ką norite atidaryti, palieskite vieną kartą, tada greitai paspauskite du kartus. Taip atidarykite programėlę **Nustatymai**, tada skiltį **Prieinamumas** (1) ir eilutę **VoiceOver** (2). Sąrašą slinkite trimis pirštais.
    image:
      src: media/shared/screenreader/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų sąraše apibrėžta eilutė su mėlynu žmogaus ženklu; šalia taškas ir du taškai, apačioje trys pirštai su rodykle. 2 – kitame puslapyje apibrėžta pirmoji eilutė.'
    tip: Atidaryta kita programėlė? Vienu pirštu lėtai braukite nuo apatinio ekrano krašto aukštyn, kol telefonas suvirpės, ir pakelkite pirštą. Telefone su apvaliu mygtuku apačioje paspauskite tą mygtuką.
  - title: Išjunkite skaitytuvą
    kind: read
    only: [android]
    text: Palieskite viršutinį jungiklį **Naudoti „TalkBack“** (1) ir greitai paspauskite du kartus. Atsidariusiame lange lygiai taip paspauskite **Išjungti** (2). Telefonas nutils ir vėl klausys vieno paspaudimo.
    image:
      src: media/shared/screenreader/off-android.svg
      alt: 'Du „Android“ telefonai. 1 – puslapio viršuje apibrėžtas įjungtas jungiklis. 2 – atsidariusiame lange apibrėžtas dešinysis mygtukas.'
    tip: Nepavyko iš pirmo karto? Du kartus spauskite greičiau – lyg belstumėte į duris.
  - title: Išjunkite skaitytuvą
    kind: read
    only: [iphone]
    text: Palieskite jungiklį **VoiceOver** (1) ir greitai paspauskite du kartus. Jungiklis papilkės, telefonas nutils ir vėl klausys vieno paspaudimo.
    image:
      src: media/shared/screenreader/off-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – puslapio viršuje apibrėžtas žalias, įjungtas jungiklis. Dešinėje – tas pats puslapis, jungiklis pilkas, išjungtas.'
    tip: Nepavyko iš pirmo karto? Du kartus spauskite greičiau – lyg belstumėte į duris.
  - title: Kad nepasikartotų
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**, skiltį **Pritaikomumas**, tada **TalkBack**. Jei jungiklis **„TalkBack“ spartusis klavišas** (1) įjungtas, išjunkite jį. Viršutinio jungiklio nelieskite – jis įjungia skaitytuvą.
    image:
      src: media/shared/screenreader/shortcut-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžtas antrasis, įjungtas jungiklis; viršutinis jungiklis išjungtas. Dešinėje – tas pats puslapis, abu jungikliai išjungti.'
      marked: ['„TalkBack“ spartusis klavišas']
      unmarked: {Nustatymai: earlier, Pritaikomumas: earlier, TalkBack: earlier}
    tip: Jungiklis jau išjungtas? Nieko keisti nereikia. „Samsung“ telefone tokio jungiklio nėra? Skiltyje „Prieiga neįgaliesiems“ atidarykite išplėstinius nustatymus – ten matyti, kurie mygtukai įjungia „TalkBack“.
  - title: Kad nepasikartotų
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**, tada skiltį **Prieinamumas**. Puslapio apačioje paspauskite **Prieinamumo sparčioji komanda** (1). Jei prie eilutės **VoiceOver** (2) yra varnelė, paspauskite tą eilutę – varnelė dings.
    image:
      src: media/shared/screenreader/shortcut-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – puslapio apačioje apibrėžta eilutė su mėlynu žmogaus ženklu. 2 – kitame puslapyje, sąraše, apibrėžta eilutė su mėlyna varnele.'
      marked: [Prieinamumo sparčioji komanda, VoiceOver]
      unmarked: {Nustatymai: earlier, Prieinamumas: earlier}
    tip: Varnelės nėra? Nieko keisti nereikia – trys šoninio mygtuko paspaudimai skaitytuvo neįjungs.
---
Ekrano skaitytuvas – ne gedimas, o pagalba žmonėms, kurie ekrano nemato. Jei jo kada prireiks, įjungsite jį tuose pačiuose nustatymuose.
