---
# Įrenginio pamoka: ekrano įrašas – trumpas vaizdo įrašas to, kas vyksta telefono ekrane, nusiunčiamas padedančiam
# žmogui. Ne mokinio tekstas. Kodėl ši pamoka: „telefonas kažką keistai daro“ žodžiais sunku paaiškinti; 20 sekundžių
# įrašas vaikui, bendradarbiui ar meistrui parodo tiksliai, kas nutinka. Funkcija jau yra telefone: nereikia nei
# prisijungti, nei ko nors diegti.
# Kaimynės: 31 pamoka (ekrano kopija – vienas vaizdas; čia – judantis, ir taip pat išbandoma šiame puslapyje),
# 197 pamoka (nediegti programos, per kurią „padėjėjas“ valdo telefoną: įraše – tik tai, ką parodote patys),
# 123 pamoka (bendrinimo langas, tie patys žodžiai), 102 ir 70 pamokos (pokalbių programėlės).
# Faktai (skaityta 2026-12-27):
# - „Android“ / „Pixel“ (https://support.google.com/android/answer/9075928?hl=lt, „Ekrano kopijos kūrimas arba ekrano
#   vaizdo įrašymas „Android“ įrenginiu“; tas pats – https://support.google.com/pixelphone/answer/14639773?hl=lt):
#   „Perbraukite žemyn dukart iš ekrano viršaus“, „Palieskite „Ekrano įrašas““ (nerandate – perbraukite dešinėn arba
#   „Redaguoti“ ir nuvilkite mygtuką į sparčiuosius nustatymus), „Pasirinkite, ką norite įrašyti, ir palieskite
#   Pradėti“ (vieną programą ar visą ekraną; įrašymas prasideda po atgalinio skaičiavimo), „Jei norite sustabdyti
#   įrašymą, perbraukite žemyn iš ekrano viršaus ir palieskite Ekrano vaizdo įrašytuvo pranešimą“; įrašas –
#   programėlėje „Nuotraukos“: „Rinkiniai“ › „Šiame įrenginyje“ › „Filmai“.
# - Sistemos žodžiai (AOSP, packages/SystemUI/res/values-lt/strings.xml,
#   https://android.googlesource.com/platform/frameworks/base/+/refs/heads/main/packages/SystemUI/res/values-lt/strings.xml):
#   quick_settings_screen_record_label „Ekrano įrašas“, screenrecord_permission_dialog_option_text_entire_screen
#   „Įrašyti visą ekraną“, screenrecord_continue „Pradėti“, screenrecord_stop_label „Sustabdyti“ (mygtukas eilutėje
#   „Įrašomas ekrano vaizdas“), screenrecord_stop_dialog_button „Sustabdyti įrašymą“. Lange „Įrašyti ekraną?“ pati
#   sistema įspėja, kad įrašoma viskas, kas rodoma ekrane, – iš čia viena rami eilutė 1 žingsnyje.
# - „Samsung“ (https://www.samsung.com/lt/support/mobile-devices/kaip-padaryti-telefono-ekrano-vaizdo-irasa/,
#   atnaujinta 2023-08-08): greitajame skydelyje „Ekrano įrašymas“, „Pradėti įrašymą“, „Palieskite Sustabdyti“,
#   įrašas – „Galerija“ › „Albumai“ › „Ekrano vaizdo įrašai“; mygtuko nėra – „Daugiau“ › „Redaguoti mygtukus“.
#   Naujesnis angliškas puslapis
#   (https://www.samsung.com/uk/support/mobile-devices/record-and-capture-your-galaxy-phone-screen/, atnaujinta
#   2026-10-21): „Screen recorder“ (vaizdo kameros ženklas), „Start recording“, trijų sekundžių skaičiavimas,
#   sustabdymo ženklas juostoje ekrano viršuje dešinėje, įrašas – programėlėje „Gallery“.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph52f6e1987/ios, „Įrašykite „iPhone“ ekraną“):
#   „Braukite žemyn nuo viršutinio dešiniojo ekrano krašto“, mygtukas „Ekrano įrašymas“, „palaukite, kol prasidės
#   3 sekundžių atgalinis skaičiavimas“; sustabdoma: „bakstelėkite raudoną apskritimą, tada bakstelėkite“ sustabdymo
#   ženklą, kituose modeliuose – raudoną laikmatį viršuje kairėje, tada „Stabdyti“; „Ekrano įrašai automatiškai
#   išsaugomi jūsų nuotraukų bibliotekoje“ („Kolekcijos“ › „Medijos tipai“ › „Ekrano įrašai“). Angliškai –
#   https://support.apple.com/102653 (2026-09-14): pilkas įrašymo mygtukas, „Exit Control Center to record your
#   screen“. Mygtuko pridėjimas: Valdymo centre – pridėjimo ženklas, tada „Įtraukti valdiklį“
#   (https://support.apple.com/lt-lt/guide/iphone/iph59095ec58/ios).
# - Jei nieko nekeičiate, įrašas būna be jūsų balso (mikrofoną abiejuose telefonuose reikia įjungti atskirai),
#   todėl pamokoje apie garsą nekalbama, o pabaigos pastraipa siūlo paaiškinimą parašyti žinutėje.
# 2 ir 3 žingsniai daromi čia pat (away: none): mokinys įrašo šį pamokos puslapį, kaip 31 pamokoje – jo kopiją.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/screenrec/): „Android“ greitųjų nustatymų
# mygtukai su apibrėžtu įrašymo mygtuku ir langas su apibrėžtu mėlynu mygtuku; „iPhone“ valdymo centras su apibrėžtu
# apvaliu mygtuku ir pamokos puslapis su raudonu tašku viršuje; slenkamas puslapis ir sustabdymo mygtukas
# („Android“ – skydelyje, „iPhone“ – išsiplėtusioje juostelėje viršuje); nuotraukų programėlė su apibrėžtu įrašu;
# atidarytas įrašas su apibrėžtu bendrinimo ženklu ir langas su programėlėmis; testui – įrašomas ekranas su iššokusia
# žinute (be žymų).
id: 231-screen-record
status: published
order: 500
group: device
reviewed: 2026-12-27
unverified: "„Android“ žodžiai – iš „Google“ pagalbos lietuviškai ir sistemos vertimo failų, „Samsung“ – iš 2023 m. pagalbos puslapio, „iPhone“ – iš „Apple“ vadovo lietuviškai (2026-12-27); tikrame telefone jų niekas nematė"
title: Įrašykite ekraną ir parodykite, kas negerai
summary: Sunku nupasakoti, ką telefonas „keistai daro“? Įrašykite ekraną ir nusiųskite trumpą vaizdo įrašą tam, kas jums padeda.
minutes: 4
recipe: how-to
level: everyday
teaches: [screen-record]
uses: [screenshot, share-link]
skills: {screen-record: Įrašyti ekraną ir nusiųsti įrašą}
platforms: [android, iphone]
short:
  - „Android“ telefone du kartus perbraukite žemyn iš ekrano viršaus, paspauskite **Ekrano įrašas** („Samsung“ telefone – **Ekrano įrašymas**), tada **Pradėti**.
  - „iPhone“ telefone perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo ir paspauskite mygtuką su tašku apskritime.
  - Parodykite, kas negerai, ir sustabdykite įrašymą. „Android“ telefone perbraukite žemyn ir paspauskite **Sustabdyti**, „iPhone“ telefone paspauskite raudoną tašką ekrano viršuje, tada kvadratėlį.
  - Įrašą rasite programėlėje **Nuotraukos** arba **Galerija**. Atidarykite jį, paspauskite bendrinimo ženklą ir nusiųskite į pokalbį.
  - Į įrašą patenka viskas, kas buvo ekrane, – ir netikėtai atėjusios žinutės. Todėl prieš siųsdami jį peržiūrėkite.
steps:
  - title: Kam to reikia
    kind: read
    text: Iš žodžių „telefonas kažką keistai daro“ sunku suprasti, kas nutiko. Trumpas ekrano įrašas tai parodo. Į jį patenka viskas, kas ekrane, – ir atėjusios žinutės. Todėl pirma uždarykite tai, ko kiti neturi matyti, o prieš siųsdami įrašą peržiūrėkite.
    compare:
      - text: Skambinant pasakoti, kas rodoma ekrane
        why: Sunku nupasakoti, o padedančiam žmogui tenka spėlioti.
        good: false
      - text: Leisti kitam per programą valdyti jūsų telefoną
        why: Jis matytų viską, kas telefone. Įraše – tik tai, ką parodote patys.
        good: false
      - text: Nusiųsti 20 sekundžių ekrano įrašą
        why: Tinka. Žmogus pats pamato, ką spaudžiate ir kas nutinka.
        good: true
  - title: Pradėkite įrašymą
    kind: do
    only: [android]
    away: none
    text: |
      Išbandykite čia pat – įrašykite šį puslapį.

      Du kartus perbraukite žemyn iš ekrano viršaus (1) ir paspauskite **Ekrano įrašas** (2). Jei telefonas klausia, ką įrašyti, pasirinkite „Įrašyti visą ekraną“. Paspauskite **Pradėti** (3).
    image:
      src: media/shared/screenrec/start-android.svg
      alt: 'Du „Android“ telefonai. Kairėje greitųjų nustatymų mygtukai: 1 – rodyklė žemyn nuo ekrano viršaus, 2 – apibrėžtas mygtukas su tašku apskritime. Dešinėje – langas: 3 – apibrėžtas mėlynas mygtukas.'
      marked: [Ekrano įrašas, Pradėti]
    tip: Įrašymas prasidės po kelių sekundžių. „Samsung“ telefone perbraukite žemyn nuo viršutinio dešiniojo kampo. Ten mygtukas vadinasi „Ekrano įrašymas“, o paskui paspauskite „Pradėti įrašymą“. Mygtuko nerandate? Perbraukite mygtukus į šoną arba paspauskite pieštuką ir nuvilkite mygtuką prie kitų.
  - title: Pradėkite įrašymą
    kind: do
    only: [iphone]
    away: none
    text: |
      Išbandykite čia pat – įrašykite šį puslapį.

      Perbraukite žemyn nuo viršutinio dešiniojo ekrano kampo (1). Paspauskite mygtuką su tašku apskritime (2) ir perbraukite aukštyn – grįšite į pamoką. Po trijų sekundžių įrašymas prasidės.
    image:
      src: media/shared/screenrec/start-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje valdymo centras: 1 – rodyklė žemyn nuo viršutinio dešiniojo kampo, 2 – apibrėžtas mygtukas su tašku apskritime. Dešinėje – pamokos puslapis, viršuje raudonas taškas.'
      marked: [mygtuką su tašku apskritime]
    tip: Mygtuko nėra? Valdymo centre paspauskite pliusą, tada „Įtraukti valdiklį“ ir pasirinkite „Ekrano įrašymas“. Telefonas su apvaliu mygtuku apačioje? Valdymo centrą atidarysite perbraukę aukštyn nuo ekrano apačios.
  - title: Parodykite ir sustabdykite
    kind: do
    only: [android]
    away: none
    text: Paslinkite šį puslapį aukštyn ir žemyn – tarsi rodytumėte, kas negerai. Tada perbraukite žemyn iš ekrano viršaus (1) ir paspauskite **Sustabdyti** (2). „Samsung“ telefone paspauskite kvadratėlį ekrano viršuje dešinėje.
    image:
      src: media/shared/screenrec/stop-android.svg
      alt: 'Du „Android“ telefonai. Kairėje pirštu slenkamas puslapis, viršuje raudonas ženklas: 1 – rodyklė žemyn nuo ekrano viršaus. Dešinėje – skydelis: 2 – apibrėžtas mygtukas eilutėje su raudonu ženklu.'
      marked: [Sustabdyti]
    tip: Mygtuko „Sustabdyti“ nematote? Paspauskite raudoną ženklą ekrano viršuje, tada „Sustabdyti įrašymą“.
  - title: Parodykite ir sustabdykite
    kind: do
    only: [iphone]
    away: none
    text: Paslinkite šį puslapį aukštyn ir žemyn – tarsi rodytumėte, kas negerai. Tada ekrano viršuje paspauskite raudoną tašką (1), o išsiplėtusioje juostelėje – kvadratėlį (2).
    image:
      src: media/shared/screenrec/stop-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje pirštu slenkamas puslapis: 1 – viršuje apibrėžta juostelė su raudonu tašku. Dešinėje juostelė išsiplėtusi: 2 – apibrėžtas baltas mygtukas su raudonu kvadratėliu.'
    tip: Vietoj taško raudonas tapo laikrodis viršuje kairėje? Paspauskite jį, tada „Stabdyti“.
  - title: Raskite ir peržiūrėkite įrašą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Nuotraukos“. Apačioje paspauskite **Rinkiniai** (1), tada **Šiame įrenginyje** ir **Filmai**. Paspauskite naujausią įrašą (2) ir peržiūrėkite – tą patį matys ir kitas žmogus. „Samsung“ telefone įrašas yra programėlėje „Galerija“.
    image:
      src: media/shared/screenrec/find-android.svg
      alt: 'Du „Android“ telefonai. Kairėje nuotraukų programėlė: 1 – apatinėje juostoje apibrėžtas vidurinis ženklas. Dešinėje aplankas su vaizdo įrašais: 2 – apibrėžtas pirmasis, sumažintas pamokos puslapis.'
      marked: [Rinkiniai]
      unmarked: {Šiame įrenginyje: later, Filmai: later}
    tip: Įraše matyti tai, ko nenorite rodyti? Ištrinkite jį ir įrašykite iš naujo. „Samsung“ programėlėje „Galerija“ visus tokius įrašus rasite paspaudę „Albumai“, tada „Ekrano vaizdo įrašai“.
  - title: Raskite ir peržiūrėkite įrašą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Nuotraukos“. Naujausias įrašas – pačiame gale (1). Paspauskite jį ir peržiūrėkite – tą patį matys ir kitas žmogus.
    image:
      src: media/shared/screenrec/find-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje nuotraukų programėlė: 1 – apibrėžtas paskutinis paveikslėlis, sumažintas pamokos puslapis. Dešinėje – per visą ekraną atidarytas įrašas.'
    tip: Įrašo nerandate? Paspauskite „Kolekcijos“, tada skiltyje „Medijos tipai“ – „Ekrano įrašai“. Įraše matyti tai, ko nenorite rodyti? Ištrinkite jį ir įrašykite iš naujo.
  - title: Nusiųskite įrašą
    kind: do
    only: [android]
    away: true
    text: Atidarytame įraše paspauskite bendrinimo ženklą – tris sujungtus taškus (1). Pasirinkite programėlę, kurioje susirašinėjate (2), tada žmogų, ir išsiųskite.
    image:
      src: media/shared/screenrec/send-android.svg
      alt: 'Du „Android“ telefonai. Kairėje atidarytas įrašas: 1 – apačioje apibrėžtas pirmasis ženklas, trys sujungti taškai. Dešinėje – langas su žmonėmis ir programėlėmis: 2 – apibrėžta mėlyna.'
    tip: Ženklų po įrašu nematote? Vieną kartą paspauskite įrašą – jie atsiras. Savo programėlės nematote? Perbraukite programėles – kitos yra toliau.
  - title: Nusiųskite įrašą
    kind: do
    only: [iphone]
    away: true
    text: Atidarytame įraše paspauskite bendrinimo ženklą – kvadratą su rodykle aukštyn (1). Pasirinkite programėlę, kurioje susirašinėjate (2), tada žmogų, ir išsiųskite.
    image:
      src: media/shared/screenrec/send-iphone.svg
      alt: 'Du „iPhone“ telefonai. Kairėje atidarytas įrašas: 1 – apačioje apibrėžtas pirmasis ženklas, kvadratas su rodykle aukštyn. Dešinėje – langas su žmonėmis ir programėlėmis: 2 – apibrėžta žalia.'
    tip: Ženklų po įrašu nematote? Vieną kartą paspauskite įrašą – jie atsiras. Savo programėlės nematote? Perbraukite programėles – kitos yra toliau.
---
Kai kas nors iš tikrųjų neveiks, pradėkite įrašymą, atidarykite tą programėlę ir pakartokite tai, kas nepavyksta. Įrašas būna be jūsų balso, todėl žinutėje šalia jo parašykite, ko tikėjotės.
