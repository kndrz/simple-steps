---
# Pamoka: įkišta USB atmintinė kompiuteryje nesirodo – įkišti ją į kitą lizdą, pažiūrėti failų lange, neformatuoti,
#   pabandyti kitame kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: atmintinė su nuotraukomis ar dokumentais „dingsta“, o „Windows“ dar siūlo ją formatuoti. Žmonės
#   spusteli „Formatuoti“ ir ištrina viską, ką norėjo atidaryti. Šalia – 143 (failo kopijavimas į atmintinę),
#   125 (kompiuterio paleidimas iš naujo), 53 (failų langas).
# Faktai (skaityta 2026-12-28):
# - „Kingston“ atmintinių pagalba (https://www.kingston.com/unitedkingdom/en/support/technical/products/dt106): kompiuteris
#   neatpažįsta atmintinės – „Plug the drive into a different USB port or another computer“, „Restart your computer“;
#   „insert the drive directly into the USB ports located on the computer“, nes klaviatūros ir kai kurių šakotuvų lizdai
#   „may not supply sufficient power“; „Windows“ prašo formatuoti „Mac“ kompiuteryje veikiančią atmintinę, nes „Windows may
#   not recognise the MacOS Extended or Standard file system“; „Formatting will erase all of the data“.
# - „Dell“ (https://www.dell.com/support/kbdoc/en-ph/000149113, atnaujinta 2026-05-03): „disconnect the device, reboot and
#   then reconnect the device“.
# - „Windows“: „Failų naršyklė“ (geltonas aplankas apačioje) ir „Šis kompiuteris“ – kaip 53 pamokoje. Formatavimo lango
#   mygtukas „Atšaukti“ – įprastas „Microsoft“ lietuviškas „Cancel“; lango tekstas lietuviškai ekrane nematytas, todėl
#   necituojamas.
# - „Mac“: „Finder“ › „Settings“ › „Sidebar“ – kokius įrenginius rodyti šoninėje juostoje, jų dalis – skiltyje „Locations“
#   (https://support.apple.com/guide/mac-help/mchlp1039/mac, macOS 27). Langelio vardo „External disks“ „Apple“ puslapis
#   neparašo. „Mac“ meniu angliški, kaip kitose „Mac“ pamokose.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/usbshow/. Šalies faktų nėra.
id: 456-usb-not-showing
status: published
unverified: "„Windows“ formatavimo lango ir „Mac“ langelio „External disks“ ekrane niekas nematė; „Windows“ lango tekstas lietuviškai necituojamas"
order: 725
group: device
reviewed: 2026-12-28
title: Kompiuteris nerodo USB atmintinės? Įkiškite ją į kitą lizdą
summary: Įkišote atmintinę, o kompiuteryje jos nėra? Dažnai padeda kitas lizdas. O jei „Windows“ siūlo atmintinę formatuoti, atsisakykite – formatuojant ištrinami visi jos failai.
minutes: 3
recipe: how-to
level: everyday
teaches: [usb-not-showing]
skills: {usb-not-showing: Rasti kompiuterio nerodomą USB atmintinę}
uses: [usb-stick]
platforms: [windows, mac]
short:
  - Ištraukite atmintinę ir įkiškite ją į kitą lizdą – tiesiai į kompiuterį, ne į klaviatūrą.
  - Pažiūrėkite failų lange – atmintinė bus kairėje.
  - „Windows“ siūlo atmintinę formatuoti? Spustelėkite **Atšaukti** – formatuojant ištrinami visi failai.
  - Atmintinės vis tiek nėra? Įkiškite ją į kitą kompiuterį.
steps:
  - title: Ką darote?
    kind: read
    text: |
      Įkišote atmintinę su nuotraukomis, bet kompiuteryje jos nėra. Ką darote?
    compare:
      - text: Nusprendžiu, kad atmintinė sugedo, ir ją išmetu
        why: Ne. Dažnai kaltas tik lizdas, o atmintinė sveika.
        good: false
      - text: Įkišu ją į kitą lizdą
        why: Tinka. Dažniausiai to ir užtenka.
        good: true
  - title: Įkiškite į kitą lizdą
    kind: do
    away: none
    text: Ištraukite atmintinę (1) ir įkiškite ją į kitą kompiuterio lizdą (2). Palaukite kelias sekundes.
    image:
      src: media/shared/usbshow/port.svg
      alt: 'Padidintas nešiojamojo kompiuterio šonas su dviem lizdais. 1 – apibrėžta iš viršutinio lizdo ištraukta atmintinė. 2 – apibrėžtas apatinis lizdas, į jį rodo rodyklė.'
    tip: Atmintinė buvo įkišta į klaviatūrą ar į laidą su keliais lizdais? Įkiškite ją tiesiai į kompiuterį. Nepadėjo? Paleiskite kompiuterį iš naujo ir įkiškite atmintinę dar kartą.
  - title: Pažiūrėkite failų lange
    kind: do
    only: [windows]
    away: true
    text: Ekrano apačioje spustelėkite geltoną aplanką – atsidarys „Failų naršyklė“. Kairėje spustelėkite **Šis kompiuteris** (1). Atmintinė bus tarp diskų (2).
    image:
      src: media/shared/usbshow/explorer.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su kompiuterio ženklu. 2 – dešinėje, po kompiuterio disku, apibrėžta eilutė su atmintinės ženklu.'
      marked: [Šis kompiuteris]
    tip: Atmintinė dažnai pavadinta gamintojo vardu arba raide, pavyzdžiui, E:.
  - title: Pažiūrėkite „Finder“ lange
    kind: do
    only: [mac]
    away: true
    text: Ekrano apačioje spustelėkite dviejų spalvų veidą – atsidarys „Finder“. Atmintinė bus kairėje, skiltyje **Locations** (1).
    image:
      src: media/shared/usbshow/finder.svg
      alt: 'Failų langas. 1 – kairėje, apatinėje skiltyje, apibrėžta eilutė su atmintinės ženklu ir išstūmimo rodykle.'
      marked: [Locations]
    tip: Skiltyje jos nėra? Viršuje esančiame meniu „Finder“ pasirinkite „Settings“, tada „Sidebar“, ir pažymėkite langelį „External disks“.
  - title: „Windows“ siūlo formatuoti? Atsisakykite
    kind: do
    only: [windows]
    away: true
    text: Iššoko langas, kuriame siūloma atmintinę formatuoti? Spustelėkite **Atšaukti** (1). Formatuojant ištrinami visi atmintinės failai.
    image:
      src: media/shared/usbshow/format.svg
      alt: 'Mažas langas su dviem mygtukais apačioje. 1 – apibrėžtas dešinysis, pilkas mygtukas.'
      marked: [Atšaukti]
    tip: Atmintinė veikė „Mac“ kompiuteryje? „Windows“ jos gali neperskaityti. Atidarykite ją „Mac“ kompiuteryje ir failus nusikopijuokite ten.
  - title: Pabandykite kitame kompiuteryje
    kind: do
    away: none
    text: Įkiškite atmintinę į kitą kompiuterį (1). Ten ji atsirado? Vadinasi, atmintinė sveika – failus nusikopijuokite tame kompiuteryje.
    image:
      src: media/shared/usbshow/other.svg
      alt: 'Atmintinė ir kitas nešiojamasis kompiuteris. Rodyklė rodo, kur ją įkišti. 1 – apibrėžtas kito kompiuterio lizdas.'
    tip: Neveikia ir ten, o failai svarbūs? Atmintinės neformatuokite – nuneškite ją meistrui. Kartais failus pavyksta atkurti.
---
Kaip nukopijuoti failą į atmintinę ir saugiai ją ištraukti, rodo pamoka [„Nukopijuokite failą į USB atmintinę“](lesson:143-usb-stick).

Kaip tvarkingai paleisti kompiuterį iš naujo, rodo pamoka [„Tvarkingai paleiskite kompiuterį iš naujo“](lesson:125-restart-computer).
