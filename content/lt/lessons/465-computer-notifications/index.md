---
# Kompiuterio pamoka: išjungti vienos programos pranešimus („Windows“, „Mac“). 55 pamokos (telefonas) dvynė.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: kampe nuolat iššoka žaidimo, parduotuvės ar naršyklės pranešimai ir trukdo dirbti; žmonės išjungia
#   viską ir praleidžia svarbius (kalendoriaus priminimus). Kaimynės: 55 (telefonas), 88 (svetainių pranešimai).
# Faktai (skaityta 2026-12-28):
# - „Windows“ („Microsoft“ pagalba lt-LT apie pranešimų parametrus, mašininis vertimas): „Parametrai“ › „Sistema“ ›
#   „Pranešimai“; žemiau – programų ir kitų siuntėjų sąrašas, kiekviena su savo jungikliu. Skilčių vardai – kaip
#   108 ir 211 pamokose („Parametrai“ › „Sistema“); sąrašo antraštės pamoka necituoja.
# - „Mac“ („macOS“ vadovas mchl205da693): „System Settings“ › „Notifications“ › „Application Notifications“ ›
#   programa › išjungti „Allow notifications“. „macOS“ lietuviškai neišversta.
# Paveikslėliai – piešiniai be žodžių (media/shared/compnotif/). Išjungiami jungikliai nupiešti įjungti.
id: 465-computer-notifications
status: published
unverified: "„Windows“ žodžiai paimti iš mašininio vertimo ir kitų pamokų; ekranai nupiešti pagal pagalbą"
order: 734
group: device
reviewed: 2026-12-28
title: Kompiuteryje nuolat iššoka pranešimai? Nutildykite vieną programą
summary: Ekrano kampe vis iššoka tos pačios programos pranešimai ir trukdo? Išjunkite tik jos pranešimus – svarbūs priminimai liks.
minutes: 3
recipe: how-to
level: everyday
teaches: [computer-notifications]
uses: [mouse-touchpad]
skills: {computer-notifications: Išjungti vienos programos pranešimus kompiuteryje}
platforms: [windows, mac]
short:
  - Išjunkite tik įkyrios programos pranešimus, ne visus – kitaip praleisite ir svarbius priminimus.
  - „Windows“ kompiuteryje atidarykite programą „Parametrai“, spustelėkite „Sistema“, tada „Pranešimai“. Programų sąraše išjunkite tos programos jungiklį.
  - „Mac“ kompiuteryje atidarykite nustatymus („System Settings“) ir spustelėkite „Notifications“. Tada spustelėkite programą ir išjunkite jungiklį „Allow notifications“.
  - Persigalvojote? Tą patį jungiklį vėl įjunkite.
steps:
  - title: Ką išjungti?
    kind: read
    text: Ekrano kampe kas kelias minutes iššoka žaidimo pranešimas ir trukdo dirbti.
    compare:
      - text: Išjungti visus pranešimus
        why: Tada praleisite ir svarbius, pavyzdžiui, kalendoriaus priminimus.
        good: false
      - text: Išjungti tik to žaidimo pranešimus
        why: Tinka. Kitos programos ir toliau praneš, kas svarbu.
        good: true
  - title: Atidarykite pranešimų nustatymus
    kind: do
    away: true
    only: [windows]
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite I – atsidarys „Parametrai“. Kairėje turi būti pažymėta „Sistema“. Dešinėje spustelėkite **Pranešimai** (1).
    image:
      src: media/shared/compnotif/windows-open.svg
      alt: 'Parametrų langas, kairėje pažymėta pirma sąrašo eilutė. 1 – dešinėje apibrėžta trečia eilutė su varpelio ženklu.'
      marked: [Pranešimai]
  - title: Išjunkite vienos programos pranešimus
    kind: do
    away: true
    only: [windows]
    text: Žemiau, programų sąraše, raskite įkyrią programą. Spustelėkite jos jungiklį (1), kad jis išsijungtų.
    image:
      src: media/shared/compnotif/windows-off.svg
      alt: 'Pranešimų puslapis: viršuje didelis jungiklis, žemiau keturios programų eilutės, kiekviena su įjungtu jungikliu. 1 – apibrėžtas antros eilutės jungiklis.'
    tip: Viršuje esantis didelis jungiklis išjungia visus pranešimus iš karto. Jo nelieskite.
  - title: Atidarykite pranešimų nustatymus
    kind: do
    away: true
    only: [mac]
    text: Atidarykite nustatymus („System Settings“). Kairėje spustelėkite **Notifications** (1). Dešinėje, programų sąraše, spustelėkite įkyrią programą (2).
    image:
      src: media/shared/compnotif/mac-open.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su raudonu ženklu. 2 – dešinėje, programų sąraše, apibrėžta antra programa.'
      marked: [Notifications]
  - title: Išjunkite jos pranešimus
    kind: do
    away: true
    only: [mac]
    text: Viršuje spustelėkite jungiklį **Allow notifications** (1), kad jis išsijungtų.
    image:
      src: media/shared/compnotif/mac-off.svg
      alt: 'Programos pranešimų puslapis. 1 – viršuje apibrėžta pirma eilutė su įjungtu jungikliu.'
      marked: [Allow notifications]
---
Įkyrūs pranešimai ir telefone? [Išjunkite juos ten](lesson:55-app-notifications). Pranešimus siunčia svetainė? [Uždrauskite jai](lesson:88-site-notifications).
