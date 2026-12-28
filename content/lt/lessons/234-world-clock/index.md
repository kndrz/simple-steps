---
# Įrenginio pamoka: kito miesto laikas programėlėje „Laikrodis“ („Pasaulio laikrodis“). Ne mokinio tekstas.
# Kodėl ši pamoka: sūnus Dubline, dukra Osle, kolega Čikagoje – skambutis ne laiku žmogų pažadina arba jo neranda.
# Telefono laikrodis rodo bet kurio miesto laiką šalia jūsų laiko: nieko diegti ir niekur jungtis nereikia.
# Kaimynės: 45 pamoka (žadintuvas) ir 95 pamoka (laikmatis) – ta pati programėlė ir tie patys žodžiai apie jos
# skirtukus; 35 pamoka (vaizdo skambutis), 62 pamoka (kalendorius).
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“ „Laikrodis“, https://support.google.com/clock/answer/2841106?hl=lt, „Kitų miestų laikrodžių
#   pridėjimas“): „Atidarykite įrenginio Laikrodžio programą“, „Palieskite Pasaulio laikrodis“, „Apačioje palieskite
#   Pridėti“, „Paieškos juostoje įveskite miesto pavadinimą, tada palieskite norimą pridėti miestą“; „Ištrinkite
#   miestą: perbraukite norimą ištrinti miestą kairėn arba dešinėn“. „Pridėti“ ekrane – mygtukas su pliusu, todėl
#   tekstas sako **+** (kaip 45 pamokoje). Skirtukas „Pasaulio laikrodis“ taip vadinasi nuo 2025 m. rugpjūčio
#   (https://9to5google.com/2025/08/27/google-clock-material-3-expressive-redesign/); senesnėje programėlėje jis
#   vadinasi „Laikrodis“ (AOSP „DeskClock“, values-lt/strings.xml, menu_clock), o miestai pridedami mygtuku su gaubliu
#   (2 žingsnio tip).
# - Valandų skirtumas prie miesto: AOSP „DeskClock“
#   (https://android.googlesource.com/platform/packages/apps/DeskClock/+/refs/heads/main/res/values-lt/strings.xml):
#   world_time_ahead „+ %1$s“, world_time_behind „– %1$s“, world_hours_tomorrow „Rytoj, %1$s“. „iPhone“:
#   „the World Clock will also tell you how many hours behind or ahead that location is“
#   (https://www.imore.com/how-use-world-clock-iphone-and-ipad, 2022-03-23). Oficialūs pagalbos puslapiai skirtumo
#   nemini, todėl tekstas jo žodžių necituoja, tik sako, ką jis reiškia (4 žingsnis), ir tai įrašyta į unverified:.
# - „Samsung“ (https://www.samsung.com/us/support/answer/ANS10002547/, 2026-04-15): „Open the Clock app, tap the World
#   clock tab, and then tap Add city (the plus sign)“, „use the Search function to locate a specific city“, „When you
#   find your desired city, tap Add“; „To remove a city, touch and hold it, and tap Delete“. Lietuviško „Samsung“
#   puslapio apie pasaulio laikrodį nėra, todėl „Pridėti“ – kabutėse ir unverified:.
# - „iPhone“ (https://support.apple.com/lt-lt/guide/iphone/iph1ac0b4af/ios, „Laiko visame pasaulyje peržiūra
#   „iPhone“ programoje „Laikrodis““, „iOS 27“): „Bakstelėkite „Pasaulio laikrodis““, „Įtraukite miestą:
#   bakstelėkite [mygtukas] ir pasirinkite miestą“, paveikslėlio aprašas – „Mygtukas Pridėti prie viršutinio dešiniojo
#   kampo“, „Mygtukai „Pasaulio laikrodis“, „Žadintuvas“, „Chronometras“ ir „Laikmačiai“ <…> rodomi ekrano
#   apačioje“; „Ištrinkite miestą: braukite kairėn per miestą, tada bakstelėkite“ [šiukšliadėžė]. Žodis „Pasaulio
#   laikrodis“ – ir applelocalization.com, „iOS 26.7.1“, MobileTimerSupport.framework · WORLD_CLOCK.
# - Miestų pavadinimai (Dublinas, Oslas, Čikaga) – tik pavyzdžiai santraukoje; laikų skirtumai su jais nesiejami,
#   kad pavyzdžiai tiktų bet kurioje šalyje. Laikai paveikslėliuose ir teste (20:00 ir 18:00, 9:00 ir 1:00) išgalvoti.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/worldclock/): „Android“ – padidinta apatinė
# juosta su apibrėžtu gaublio skirtuku ir mygtukas su pliusu apačioje; „iPhone“ – padidinta apatinė juosta su
# apibrėžtu pirmuoju skirtuku ir pliusas viršuje dešinėje; kiekvienam telefonui – paieškos laukelis su keliomis
# raidėmis ir pirmoji rastų miestų eilutė; miestų sąrašas su padidintu miestu: apibrėžtas jo laikas ir valandų
# skirtumas; testui – laikrodis 9:00 ir miestas, kuriame 1:00 (be žymų). Skaičiai – tik laikai ir skirtumai.
id: 234-world-clock
status: published
order: 503
group: device
reviewed: 2026-12-27
unverified: "„Samsung“ žodžių „Pasaulio laikrodis“ ir „Pridėti“ lietuviškai nėra jokiame pagalbos puslapyje; „Google“ ir „iPhone“ žodžiai paimti iš lietuviškų pagalbos puslapių (2026-12-27). Kaip atrodo valandų skirtumas prie miesto, tikrame telefone niekas nematė"
title: Pridėkite kitą miestą prie telefono laikrodžio
summary: Sūnus Dubline, dukra Osle, kolega Čikagoje? Telefono laikrodis parodys, kiek pas juos valandų, ir skambučiu nieko nepažadinsite.
minutes: 3
recipe: how-to
level: start
teaches: [world-clock]
uses: [type-text]
skills: {world-clock: Pamatyti kito miesto laiką telefone}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Laikrodis** ir paspauskite **Pasaulio laikrodis**.
  - Paspauskite **+**, įrašykite miesto pavadinimą ir paspauskite jį sąraše.
  - Miestas liks sąraše – bet kada pamatysite, kiek ten dabar valandų.
  - Miesto nerandate? Ieškokite didesnio miesto netoliese – laikas ten tas pats.
steps:
  - title: Kam to reikia
    kind: read
    text: Artimieji ar kolegos gyvena kitoje šalyje? Paskambinę ne laiku, juos pažadinsite arba neprisiskambinsite. Telefono laikrodis rodo ir kitų miestų laiką.
    compare:
      - text: Skaičiuoti valandas mintyse
        why: Lengva suklysti viena kita valanda – ir skambutis žmogų pažadins.
        good: false
      - text: Žvilgtelėti į telefono laikrodį
        why: Miesto laikas jau parodytas, skaičiuoti nereikia.
        good: true
  - title: Atidarykite pasaulio laikrodį
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Laikrodis“. Paspauskite skirtuką **Pasaulio laikrodis** (1), tada **+** apačioje (2). „Samsung“ telefone **+** yra viršuje.
    image:
      src: media/shared/worldclock/open-android.svg
      alt: 'Du „Android“ telefonai. 1 – apatinė juosta padidinta, joje apibrėžtas antrasis skirtukas su gaubliu. 2 – kitame ekrane didelis laikrodis 20:00, apačioje apibrėžtas mygtukas su pliusu.'
      marked: [Pasaulio laikrodis, +]
    tip: Programėlės nerandate? Pradžios ekrane braukite aukštyn ir parašykite „Laikrodis“. Senesniame telefone skirtukas vadinasi „Laikrodis“, o miestą pridėsite mygtuku su gaubliu.
  - title: Atidarykite pasaulio laikrodį
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Laikrodis“. Apačioje paspauskite **Pasaulio laikrodis** (1), tada **+** viršuje dešinėje (2).
    image:
      src: media/shared/worldclock/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – apatinė juosta padidinta, joje apibrėžtas pirmasis skirtukas su gaubliu. 2 – kitame ekrane miestų sąrašas, viršuje dešinėje apibrėžtas pliusas.'
      marked: [Pasaulio laikrodis, +]
    tip: Programėlės nerandate? Pradžios ekrane braukite žemyn ir parašykite „Laikrodis“.
  - title: Raskite miestą
    kind: do
    only: [android]
    away: true
    text: Įrašykite kelias pirmąsias miesto pavadinimo raides (1). Sąraše paspauskite miesto pavadinimą (2). „Samsung“ telefone dar paspauskite „Pridėti“.
    image:
      src: media/shared/worldclock/find-android.svg
      alt: '„Android“ telefonas su klaviatūra. 1 – viršuje apibrėžtas paieškos laukelis su keliomis įrašytomis raidėmis. 2 – apibrėžta pirmoji rastų miestų sąrašo eilutė.'
    tip: Miesto nerandate? Ieškokite didesnio miesto netoliese – laikas ten tas pats.
  - title: Raskite miestą
    kind: do
    only: [iphone]
    away: true
    text: Įrašykite kelias pirmąsias miesto pavadinimo raides (1). Sąraše paspauskite miesto pavadinimą (2).
    image:
      src: media/shared/worldclock/find-iphone.svg
      alt: '„iPhone“ telefonas su klaviatūra. 1 – apibrėžtas paieškos laukelis su keliomis įrašytomis raidėmis. 2 – apibrėžta pirmoji rastų miestų sąrašo eilutė.'
    tip: Miesto nerandate? Ieškokite didesnio miesto netoliese – laikas ten tas pats.
  - title: Pažiūrėkite, kiek ten valandų
    kind: do
    away: true
    text: Miestas atsirado sąraše. Dideli skaičiai rodo, kiek ten dabar valandų (1). Smulkesniu šriftu parašyta, keliomis valandomis ten vėliau ar anksčiau nei pas jus (2).
    image:
      src: media/shared/worldclock/read.svg
      alt: 'Telefonas su miestų sąrašu, viršuje – jūsų laikas 20:00. Pirmasis miestas padidintas: 1 – apibrėžtas jo laikas 18:00, 2 – po miesto pavadinimu apibrėžtas skirtumas −2.'
    tip: Miesto nebereikia? Braukite jį pirštu į kairę. Jei atsiras šiukšliadėžė, paspauskite ją.
---
Prieš skambindami žvilgtelėkite į laikrodį. Ten naktis? Parašykite žinutę – žmogus atsakys, kai atsikels.
