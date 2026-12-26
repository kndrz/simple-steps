---
# Įrenginio pamoka: trumpas vaizdo įrašas telefono kamera ir jo siuntimas. Ne mokinio tekstas.
# Kodėl ši pamoka: keistą skalbimo mašinos ar automobilio garsą sunku apsakyti, o 20 sekundžių įrašą meistras išgirsta
# pats. 24 pamoka (nuotrauka ir jos siuntimas) – kaimynė: tie patys žodžiai apie apvalų mygtuką, mažą paveikslėlį šalia
# jo ir paveikslėlio ženklą prie laukelio.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ (lietuviškas vadovas „Įrašykite vaizdą naudodami „iPhone“ kamerą“, „iOS 27“,
#   https://support.apple.com/lt-lt/guide/iphone/iph61f49e4bb/ios): „Bakstelėkite „Vaizdo įrašas“ norėdami perjungti į
#   vaizdo įrašo režimą“; įrašą pradeda ir sustabdo tas pats įrašymo mygtukas („Įrašymo mygtukas yra apačioje centre“);
#   „Norėdami peržiūrėti vaizdo įrašą programoje „Nuotraukos“, bakstelėkite ekrano apačioje esančią miniatiūrą“.
#   Programėlė – „Kamera“ (kaip 24 pamokoje). Režimų eilutė – virš apvalaus mygtuko, „Vaizdo įrašas“ – kairėje nuo
#   pasirinktos nuotraukos.
# - „Pixel“ (https://support.google.com/pixelcamera/answer/7064897?hl=lt, mašininis vertimas; angliškai ?hl=en): „Jei
#   naudojate nuotraukos režimą, perjunkite į vaizdo įrašo režimą“ – ženklai „Fotoaparato režimas“ ir „Atidaryti vaizdo
#   įrašų režimą“; pradeda „Įrašyti“, sustabdo „Sustabdyti“. Žodžio ant ekrano nėra, todėl „Pixel“ sakinys moko ženklo.
# - „Samsung“ (https://www.samsung.com/in/support/mobile-devices/camera-modes-in-samsung-galaxy-smartphones, angliškai,
#   atnaujinta 2025-11-25): režimų sąraše „VIDEO“, tada įrašymo mygtukas, sustabdo „STOP“. Įrašai – programėlėje
#   „Galerija“ (https://www.samsung.com/lt/support/mobile-devices/kaip-padaryti-vaizdo-iraso-kadro-nuotrauka/).
#   Lietuviško režimo žodžio „Samsung“ puslapiuose nepavyko rasti (ushl.samsung.com neatsidarė), todėl „Android“
#   žingsnis sako vietą (eilutė virš apvalaus mygtuko) ir ką pasirinkti (vaizdo įrašo režimą), bet ne žodį.
# - Įrašant mygtukas virsta kvadratu, o laikas bėga ekrano viršuje – taip atrodo abi sistemos, bet perskaitytuose
#   puslapiuose to nėra: patikrinti tikrame telefone (unverified). Siunčiama kaip 24 pamokoje: paveikslėlio ženklas
#   prie laukelio atidaro naujausias nuotraukas ir vaizdo įrašus, vaizdo įrašo kampe – jo trukmė. 20–30 sekundžių
#   įrašas pokalbyje nusiunčiamas kaip yra (pamokos sprendimas, ne šaltinio faktas).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/video/): kamera su režimų eilute
# („Android“ – vaizdo įrašas dešinėje nuo pasirinkto režimo, „iPhone“ – kairėje), raudonas mygtukas ir mygtukas su
# kvadratu įrašant, laikas 0:12 viršuje, pokalbio paveikslėlio ženklas ir pirmasis vaizdo įrašas su trukme 0:20;
# testo klausimui – kamera nuotraukos režime (no-timer.svg, be žymų).
id: 186-record-video
status: published
order: 426
group: device
reviewed: 2026-12-26
unverified: "Vaizdo įrašo režimo vieta „Android“ telefonuose skiriasi pagal gamintoją; „iPhone“ žodžio „Vaizdo įrašas“, raudono mygtuko ir kvadrato įrašant tikrame lietuviškame telefone niekas nematė"
title: Nufilmuokite trumpą vaizdo įrašą ir nusiųskite
summary: Keistas skalbimo mašinos ar automobilio garsas? Nufilmuokite jį telefonu ir nusiųskite meistrui – jis išgirs pats.
minutes: 3
recipe: how-to
level: everyday
teaches: [record-video]
uses: [take-photo]
skills: {record-video: Nufilmuoti trumpą vaizdo įrašą ir jį nusiųsti}
platforms: [android, iphone]
short:
  - Atidarykite kamerą ir perjunkite ją į vaizdo įrašo režimą. Apvalus mygtukas taps raudonas.
  - Paspauskite raudoną mygtuką. Po 20–30 sekundžių paspauskite jį dar kartą – įrašas sustos.
  - Pokalbyje paspauskite paveikslėlio ženklą prie laukelio, pasirinkite vaizdo įrašą ir jį išsiųskite.
steps:
  - title: Kam to reikia
    kind: read
    text: Keistą garsą sunku apsakyti žodžiais. Trumpas vaizdo įrašas parodo meistrui ar artimiesiems, kaip yra iš tikrųjų.
    example:
      call:
        - them: Iš apibūdinimo sunku pasakyti. Nufilmuokite, kaip skalbimo mašina ūžia, ir atsiųskite man.
        - me: Gerai, nufilmuosiu kokias 20 sekundžių ir tuoj atsiųsiu.
  - title: Perjunkite į vaizdo įrašo režimą
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite kamerą. Eilutėje virš apvalaus mygtuko pasirinkite vaizdo įrašo režimą. Mygtukas taps raudonas.

      „Pixel“ telefone paspauskite vaizdo kameros ženklą.
    image:
      src: media/shared/video/mode-android.svg
      alt: 'Telefono kamera, ekrane skalbimo mašina. Šalia padidinta ekrano apačia: virš apvalaus mygtuko žodžių eilutė, apibrėžtas žodis dešinėje nuo pasirinktojo.'
    tip: Kamerą rasite pradžios ekrane arba visų programėlių sąraše. Telefonas prašo leidimo naudotis kamera ar mikrofonu? Leiskite.
  - title: Perjunkite į vaizdo įrašo režimą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Kamera“. Eilutėje virš apvalaus mygtuko paspauskite **Vaizdo įrašas**. Mygtukas taps raudonas.
    image:
      src: media/shared/video/mode-iphone.svg
      alt: '„iPhone“ kamera, ekrane skalbimo mašina. Šalia padidinta ekrano apačia: virš apvalaus mygtuko žodžių eilutė, apibrėžtas žodis kairėje nuo pasirinktojo.'
      marked: [Vaizdo įrašas]
    tip: Programėlės nerandate? Pradžios ekrane braukite žemyn ir parašykite „Kamera“.
  - title: Nufilmuokite ir sustabdykite
    kind: do
    away: true
    text: Nukreipkite telefoną į tai, ką norite parodyti, ir paspauskite raudoną mygtuką (1). Viršuje ims bėgti laikas. Po 20–30 sekundžių vėl paspauskite tą patį mygtuką (2) – dabar jame kvadratas.
    image:
      src: media/shared/video/record.svg
      alt: 'Du telefonai, ekrane skalbimo mašina. 1 – apibrėžtas apvalus mygtukas su raudonu skrituliu. 2 – įrašant viršuje raudonas laikas 0:12, apibrėžtas mygtukas su raudonu kvadratu.'
    tip: Laikykite telefoną arti – garsas bus aiškesnis. Norite pažiūrėti, kas įsirašė? Paspauskite mažą paveikslėlį šalia apvalaus mygtuko.
  - title: Nusiųskite vaizdo įrašą
    kind: do
    away: true
    text: Programėlėje, kurioje rašote žinutes, atidarykite pokalbį su žmogumi, kuriam siųsite. Prie laukelio paspauskite paveikslėlio ženklą (1). Pasirinkite ką tik nufilmuotą vaizdo įrašą (2) ir paspauskite siuntimo rodyklę.
    image:
      src: media/shared/video/send.svg
      alt: 'Du telefonai. 1 – žinučių programėlėje apibrėžtas nuotraukos ženklas laukelio gale. 2 – nuotraukų sąraše apibrėžtas pirmasis vaizdo įrašas su skalbimo mašina ir trukme 0:20.'
    tip: Paveikslėlio ženklo nėra? Paspauskite pliuso ženklą ar sąvaržėlę prie laukelio.
---
Vaizdo įrašas išsaugomas tarp nuotraukų, todėl jį galite nusiųsti ir vėliau. Ilgi įrašai užima daug vietos – nereikalingus ištrinkite.
