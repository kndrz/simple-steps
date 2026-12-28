---
# Pamoka: „Windows“ diegia naujinimus, paleisdama kompiuterį iš naujo; ekrane sukasi ratukas, bėga procentai ir prašoma
#   kompiuterio neišjungti. Prijungti kroviklį ir laukti; užstrigus ilgam – išjungti mygtuku ir vėl įjungti. Ne mokinio
#   tekstas.
# Kodėl ši pamoka: ekranas atrodo amžinas, žmonės išjungia kompiuterį naujinimo viduryje ar ištraukia laidą. Šalia –
#   144 (atnaujinti kompiuterį), 447 (klaidos ekranas), 211 (vietos diske).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ „Windows Update: FAQ“ (https://support.microsoft.com/windows/windows-update-faq-8a903416-6f45-0718-f5c7-375e92dddeb2,
#   atnaujinta 2026-11-26): naujinimui baigti įrenginys turi pasileisti iš naujo; nešiojamuosius kompiuterius patariama laikyti
#   prijungtus, kad „your device will have enough power to complete the installation“.
# - „Microsoft“ lt „„Windows“ naujinimo problemų šalinimas“
#   (https://support.microsoft.com/lt-LT/Windows/Deployment/Updates-Lifecycle/troubleshoot-problems-updating-windows,
#   atnaujinta 2026-10-04): „Įsitikinkite, kad įrenginys tinkamai prijungtas prie maitinimo šaltinio ir prijungtas prie
#   interneto.“; laikas pirmiausia priklauso nuo ryšio spartos; užstrigus ties 0 % ar 100 % – paleisti įrenginį iš naujo,
#   patikrinti ryšį ir laisvą vietą.
# - Kiek laukti, „Microsoft“ nenurodo. Dvi valandos – mūsų atsargus pasirinkimas, kad niekas nenutrauktų naujinimo per anksti.
# - Ekrano žodžiai lietuviškai nematyti, todėl pamoka jų necituoja: sako „prašo neišjungti“.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/updatewait/ (procentai – tik skaičiai). Šalies faktų nėra.
id: 457-update-wait
status: published
unverified: "naujinimų ekrano žodžių lietuviškoje „Windows“ niekas nematė, todėl jie necituojami; dviejų valandų „Microsoft“ nenurodo"
order: 726
group: device
reviewed: 2026-12-28
title: Kompiuteris diegia naujinimus ir prašo jo neišjungti? Palaukite, prijungę kroviklį
summary: Ekrane sukasi ratukas, bėga procentai ir parašyta neišjungti kompiuterio? „Windows“ diegia naujinimus. Prijunkite kroviklį ir palaukite, kol jie bus įdiegti.
minutes: 2
recipe: how-to
level: everyday
teaches: [update-wait]
skills: {update-wait: 'Palaukti, kol „Windows“ įdiegs naujinimus'}
uses: [update-computer]
platforms: [windows]
short:
  - Ekrane sukasi ratukas ir bėga procentai? „Windows“ diegia naujinimus.
  - Kompiuterio neišjunkite. Nešiojamąjį prijunkite prie kroviklio.
  - Užsiimkite kuo nors kitu ir grįžkite po pusvalandžio.
  - Procentai nejuda daugiau nei dvi valandas? Palaikykite nuspaudę įjungimo mygtuką, kol kompiuteris išsijungs, tada vėl jį įjunkite.
steps:
  - title: Kas vyksta?
    kind: read
    text: |
      Ekrane sukasi ratukas (1), po juo bėga procentai. Tekste prašoma kompiuterio neišjungti. „Windows“ diegia naujinimus – tai gali užtrukti.
    image:
      src: media/shared/updatewait/screen.svg
      alt: 'Kompiuterio ekranas mėlynu fonu. 1 – apibrėžtas ratukas iš taškelių. Po juo – procentai ir dvi teksto eilutės.'
    tip: Ekranas kelis kartus užgeso ir vėl įsijungė? Taip ir turi būti.
  - title: Ką darote?
    kind: read
    text: |
      Procentai stovi vietoje jau dešimt minučių. Ką darote?
    compare:
      - text: Išjungiu kompiuterį mygtuku – užtrunka per ilgai
        why: Ne. Ekrane prašoma neišjungti – leiskite naujinimams įsidiegti.
        good: false
      - text: Palieku kompiuterį ramybėje ir grįžtu vėliau
        why: Tinka. Naujinimai kartais diegiami ilgai.
        good: true
  - title: Prijunkite kroviklį
    kind: do
    away: none
    text: Nešiojamasis kompiuteris? Prijunkite kroviklį (1), kad akumuliatorius neišsektų pačiame naujinimų viduryje.
    image:
      src: media/shared/updatewait/charger.svg
      alt: 'Nešiojamasis kompiuteris su naujinimų ekranu. 1 – apibrėžtas į šoną įkištas kroviklio kištukas. Laidas eina į elektros lizdą.'
    tip: Stalinis kompiuteris maitinamas iš elektros tinklo – jo laido tik netraukite.
  - title: Palaukite
    kind: do
    away: none
    text: Nespauskite mygtukų. Užsiimkite kuo nors kitu ir grįžkite po pusvalandžio. Procentai padidėjo (1)? Naujinimai diegiami – laukite toliau.
    image:
      src: media/shared/updatewait/wait.svg
      alt: 'Du naujinimų ekranai. Kairėje – 30 %, tarp jų rodyklė ir laikrodis. 1 – dešinėje apibrėžta 70 %.'
    tip: Kompiuteris įsijungė ir prašo prisijungti? Naujinimai įdiegti – dirbkite kaip įprasta.
  - title: Procentai nejuda kelias valandas?
    kind: do
    away: none
    text: Praėjo daugiau nei dvi valandos, o procentai vis tie patys? Palaikykite nuspaudę įjungimo mygtuką (1), kol kompiuteris išsijungs. Tada vėl jį įjunkite.
    image:
      src: media/shared/updatewait/hold.svg
      alt: 'Klaviatūra. 1 – viršutiniame dešiniajame kampe apibrėžtas įjungimo mygtukas, ant jo pirštas. Šalia – laikrodis.'
    tip: Ekrane vėl naujinimai? Leiskite jiems įsidiegti. Tas pats kartojasi kiekvieną dieną? Parodykite kompiuterį meistrui.
---
Kaip naujinimus įdiegti tada, kai jums patogu, rodo pamoka [„Atnaujinkite kompiuterį“](lesson:144-update-computer).

Naujinimų nepavyksta įdiegti, nes diske trūksta vietos? Padės pamoka [„Atlaisvinkite vietos kompiuteryje“](lesson:211-computer-space).
