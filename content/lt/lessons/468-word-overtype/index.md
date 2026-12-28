---
# Pamoka: „Word“ programoje rašant dingsta raidės dešinėje – paspausti Insert, grąžinti raides su Ctrl ir Z, o jei
#   kartojasi, išjungti rašymą ant viršaus parinktyse. Ne mokinio tekstas.
# Kodėl ši pamoka: netyčia paspaustas Insert įjungia rašymą ant viršaus, ir taisant žodį jo tęsinys dingsta. Žmonės
#   mano, kad kompiuteris sugedo, ir perrašo tekstą iš naujo. Šalia – 104 (Ctrl ir Z), 184 (Caps Lock).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ „Type over text in Word for Windows“ (https://support.microsoft.com/en-us/office/type-over-text-in-word-for-windows-62c15c48-0936-4902-affe-4cadd71b7038,
#   atnaujinta 2026-09-25): rašant ant viršaus nauji ženklai pakeičia esamus; klavišas Insert perjungia režimą, jei
#   įjungta „Use the Insert key to control overtype mode“ (File > Options > Advanced > Editing options).
# - „Microsoft“ „Text disappears as I type“ (https://support.microsoft.com/word/text-disappears-as-i-type, atnaujinta
#   2026-09-25): kad tekstas nedingtų, nuimti abi varneles – „Use the Insert key to control overtype mode“ ir „Use
#   overtype mode“.
# - Tas pats straipsnis lietuviškai (https://support.microsoft.com/lt-lt/office/type-over-text-in-word-for-windows-62c15c48-0936-4902-affe-4cadd71b7038):
#   „Failo“ > „parinktys“, „Išplėstinės“, „redagavimo parinktis“, „Naudoti klavišą Insert rašymo ant viršaus
#   valdymui“, „Naudoti rašymo ant viršaus režimą“. Mygtukas „Gerai“ – kaip kituose lietuviškuose „Office“ languose.
# - Nešiojamuosiuose kompiuteriuose Insert dažnai pažymėtas „Ins“ ir kartais spaudžiamas kartu su Fn (gamintojų
#   klaviatūros skiriasi).
# Paveikslėliai: nauji bežodžiai media/shared/overtype/eat.svg, insert-key.svg, options.svg (klavišų užrašai –
#   kaip klaviatūroje); Ctrl ir Z – 104 pamokos media/shared/undo/undo-keys-windows.svg.
id: 468-word-overtype
status: published
unverified: "lietuviškų „Word“ parinkčių lango niekas nematė – žodžiai iš „Microsoft“ pagalbos puslapio"
order: 737
group: device
reviewed: 2026-12-28
title: „Word“ programoje rašant dingsta raidės dešinėje? Paspauskite Insert
summary: Taisote žodį „Word“ dokumente, o nauji ženklai užrašomi ant senų ir šie dingsta? Įjungtas rašymas ant viršaus. Paspauskite klavišą Insert – raidės vėl bus įterpiamos, o dingusias grąžinsite klavišais Ctrl ir Z.
minutes: 3
recipe: how-to
level: everyday
teaches: [overtype]
skills: {overtype: Išjungti „Word“ rašymą ant viršaus}
uses: [undo]
platforms: [windows]
short:
  - Rašant dingsta raidės dešinėje? „Word“ programoje įjungtas rašymas ant viršaus.
  - Paspauskite klavišą Insert – dažnai jis pažymėtas Ins.
  - "Dingusias raides grąžinsite taip: laikydami nuspaustą Ctrl, paspauskite Z."
  - Kartojasi? Spustelėkite **Failas** › **Parinktys** › **Išplėstinės** ir nuimkite abi varneles prie rašymo ant viršaus.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Rašote žodį, o raidės dešinėje dingsta – naujos užrašomos ant jų (1). Vadinasi, „Word“ programoje įjungtas rašymas ant viršaus. Dažniausiai jį įjungia netyčia paspaustas klavišas Insert.
    image:
      src: media/shared/overtype/eat.svg
      alt: 'Dokumento eilutė. 1 – už teksto žymeklio naujos mėlynos raidės, o senos raidės dešinėje perbrauktos.'
  - title: Ką darote?
    kind: read
    text: |
      Taisote žodį laiške, o raidės už jo dingsta. Ką darote?
    compare:
      - text: Perrašau visą laišką iš naujo
        why: Ne. Užtenka paspausti vieną klavišą.
        good: false
      - text: Paspaudžiu klavišą Insert
        why: Tinka. Raidės vėl bus įterpiamos, o ne užrašomos ant kitų.
        good: true
  - title: Paspauskite Insert
    kind: do
    away: true
    text: Paspauskite klavišą Insert (1). Jis dažnai būna viršuje dešinėje, šalia Delete, ir gali būti pažymėtas Ins. Parašykite raidę – dabar raidės dešinėje turi likti.
    image:
      src: media/shared/overtype/insert-key.svg
      alt: 'Dešinysis viršutinis klaviatūros kampas. 1 – apibrėžtas klavišas Ins šalia klavišo Del.'
    tip: Nešiojamajame kompiuteryje Insert kartais būna ant to paties klavišo su kitu ženklu. Tada, laikydami nuspaustą Fn, paspauskite Insert.
  - title: Grąžinkite raides
    kind: do
    away: true
    text: Laikydami nuspaustą Ctrl, paspauskite Z (1). Dingusios raidės grįš (2). Spauskite tiek kartų, kiek reikia.
    image:
      src: media/shared/undo/undo-keys-windows.svg
      alt: 'Klaviatūra ir teksto laukelis. 1 – apibrėžti du klavišai: kairėje apačioje ir su raide Z. 2 – laukelyje apibrėžtas sugrįžęs žodis.'
  - title: Kartojasi?
    kind: do
    away: true
    text: Spustelėkite **Failas** › **Parinktys** ir kairėje pasirinkite **Išplėstinės**. Skiltyje „Redagavimo parinktys“ nuimkite varneles **Naudoti klavišą Insert rašymo ant viršaus valdymui** (1) ir **Naudoti rašymo ant viršaus režimą** (2). Spustelėkite **Gerai** (3).
    image:
      src: media/shared/overtype/options.svg
      alt: 'Parinkčių langas, kairėje pasirinkta viena eilutė. 1 ir 2 – dešinėje apibrėžti du pažymėti langeliai vienas po kito. 3 – apačioje apibrėžtas mygtukas.'
      marked: [Naudoti klavišą Insert rašymo ant viršaus valdymui, Naudoti rašymo ant viršaus režimą, Gerai]
      unmarked: {Failas: earlier, Parinktys: earlier, Išplėstinės: earlier}
    tip: Nuėmus pirmą varnelę, klavišas Insert rašymo ant viršaus nebeįjungs.
---
Kaip atšaukti ir kitas klaidas, rodo pamoka [„Atšaukite klaidą kompiuteryje“](lesson:104-undo).

Visos raidės rašomos didžiosios? Padės pamoka [„Visos raidės didžiosios? Išjunkite Caps Lock“](lesson:184-caps-lock).
