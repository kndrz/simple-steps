---
# Kompiuterio pamoka: nukopijuoti nuotraukas iš telefono į kompiuterį laidu. Ne mokinio tekstas.
# Kodėl ši pamoka: nuotraukas norisi atsispausdinti, pasilikti ar žiūrėti dideliame ekrane; laidas ir kompiuterio
# nuotraukų programa – be jokio prisijungimo. Debesies būdas – 36 pamoka.
# Faktai (skaityta 2026-12-26, vidutinis tikrumas):
# - Telefonas turi būti atrakintas. „Android“ paklausia, kam skirtas USB ryšys – pasirinkti failų perkėlimą;
#   „iPhone“ klausia, ar pasitikėti šiuo kompiuteriu, ir prašo kodo (Microsoft „Import photos and videos from phone
#   to PC“; Apple „Transfer photos and videos from your iPhone or iPad to your Mac or PC“, 120267).
#   „Pixel“ ir kiti „Android“ dažnai nieko neklausia: reikia paspausti pranešimą „Charging this device via USB“ ›
#   „Use USB for“ › „File Transfer“ (Google support.google.com/android/answer/9064445).
# - „Windows“: programa „Nuotraukos“, importavimo mygtukas viršuje dešinėje, pasirinkti telefoną, pažymėti, pridėti.
# - „Mac“: Photos – šoninėje juostoje telefonas, tada Import All New Items (Apple 120267). Nustatymai „Mac“ –
#   angliški, kaip 107 pamokoje.
# - „iPhone“ su „Windows“: pirmiausia „Microsoft Store“ programa „Apple Devices“ (Apple 120267).
# - „Android“ su „Mac“: failų perkėlimo (MTP) „Mac“ nemato; reikia nuotraukų perkėlimo (PTP) režimo (vidutinis tikrumas).
# - Kai kurie laidai tik krauna – tada kompiuteris telefono nemato.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/photocable/).
id: 118-photos-cable
status: published
order: 358
group: device
reviewed: 2026-12-26
unverified: "Telefono klausimai ir „Windows“ nuotraukų programos mygtukai aprašyti iš angliškos pagalbos; lietuviškų žodžių tikrame ekrane niekas nematė"
title: Nuotraukos iš telefono į kompiuterį laidu
summary: Norite atsispausdinti ar pasižiūrėti nuotraukas dideliame ekrane? Nukopijuokite jas laidu į kompiuterį.
minutes: 4
recipe: how-to
level: everyday
teaches: [photos-cable]
skills: {photos-cable: Kopijuoti nuotraukas laidu}
platforms: [windows, mac]
short:
  - Sujunkite telefoną su kompiuteriu laidu ir atrakinkite telefoną.
  - Telefone leiskite kompiuteriui matyti nuotraukas („Android“ – failų ar nuotraukų perkėlimas, „iPhone“ – pasitikėti).
  - „Windows“ kompiuteryje atidarykite programą „Nuotraukos“, paspauskite importavimo mygtuką ir pasirinkite telefoną.
  - „Mac“ kompiuteryje atidarykite programą „Photos“, pasirinkite telefoną ir importuokite naujas nuotraukas.
steps:
  - title: Norite nuotraukų kompiuteryje
    kind: read
    text: |
      Telefone turite šimtą atostogų nuotraukų. Norite jas pasilikti kompiuteryje ir kelias atsispausdinti.
    compare:
      - text: Siųsti sau el. paštu po vieną
        why: Ilgai truks, o daug nuotraukų į laišką netilps.
        good: false
      - text: Nufotografuoti telefono ekraną
        why: Kokybė bus prasta, ir vis tiek teks fotografuoti po vieną.
        good: false
      - text: Prijungti telefoną laidu
        why: Tinka. Visos nuotraukos nukopijuojamos vienu kartu, o kokybė nenukenčia.
        good: true
  - title: Sujunkite laidu
    kind: do
    away: true
    sensitive: true
    text: Telefoną jo įkrovimo laidu prijunkite prie kompiuterio ir atrakinkite. Kai telefonas paklaus (1), „Android“ telefone paspauskite „Leisti“ arba pasirinkite „Failų perkėlimas“ (jungiate prie „Mac“ – nuotraukų perkėlimą). „iPhone“ telefone paspauskite „Pasitikėti“ ir įrašykite atrakinimo kodą.
    image:
      src: media/shared/photocable/cable-connect.svg
      alt: 'Nešiojamasis kompiuteris, laidu sujungtas su telefonu. Telefono ekrane iššokęs langas parodytas dar kartą, padidintas. 1 – jame apibrėžta pirmoji parinktis.'
    tip: „Android“ nieko neklausia? Braukite nuo ekrano viršaus žemyn ir paspauskite pranešimą apie USB. Telefonas vis tiek tik kraunamas? Kai kurie laidai tik krauna – pabandykite kitą.
  - title: Importuokite nuotraukas
    kind: do
    only: [windows]
    away: true
    text: Atidarykite programą „Nuotraukos“. Viršuje dešinėje paspauskite importavimo mygtuką (1) ir pasirinkite savo telefoną. Pažymėkite nuotraukas ir paspauskite pridėjimo mygtuką (2).
    image:
      src: media/shared/photocable/import-windows.svg
      alt: 'Nuotraukų programos langas. 1 – viršuje dešinėje apibrėžtas mygtukas su rodykle žemyn. Trys nuotraukos pažymėtos varnele. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
    tip: Turite „iPhone“? Pirmiausia iš „Microsoft Store“ įsidiekite programą „Apple Devices“ – be jos „Windows“ gali nematyti telefono.
  - title: Importuokite nuotraukas
    kind: do
    only: [mac]
    away: true
    text: Atidarykite programą „Photos“. Kairėje pasirinkite savo telefoną (1). Viršuje paspauskite **Import All New Items** (2).
    image:
      src: media/shared/photocable/import-mac.svg
      alt: 'Nuotraukų programos langas. 1 – kairėje juostoje apibrėžta eilutė su telefono ženklu. 2 – viršuje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Import All New Items]
    tip: „Android“ telefono čia nėra? Telefone pasirinkite nuotraukų perkėlimą, ne failų. Norite tik kelių nuotraukų? Pažymėkite jas ir paspauskite **Import Selected**.
---
Nuotraukos telefone liks – kopijuojant jos neištrinamos. Nenorite laidų? Kaip pasidaryti atsarginę kopiją debesyje, rodo 36 pamoka.
