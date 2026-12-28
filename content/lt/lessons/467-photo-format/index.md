---
# Pamoka: „iPhone“ nuotraukos (.HEIC) neatsidaro kompiuteryje – telefone pasirinkti formatą „Labiausiai suderinamas“
#   ir kopijuojant laidu palikti „Automatinis“. Ne mokinio tekstas.
# Kodėl ši pamoka: nukopijuotos ar atsiųstos „iPhone“ nuotraukos kai kuriuose kompiuteriuose neatsidaro, ir žmonės
#   mano, kad jos sugadintos. Šalia – 118 (nuotraukos laidu į kompiuterį), 321 (failas atsidaro ne ta programa).
# Faktai (skaityta 2026-12-28):
# - „Apple“ „Using HEIF or HEVC media on Apple devices“ (https://support.apple.com/116944, paskelbta 2025-12-05):
#   HEIF ir HEVC užima mažiau vietos; „Open Settings, then tap Camera. Tap Formats, then tap Most Compatible“ –
#   nuotraukos bus JPEG; kopijuojant per USB laidą į kompiuterį telefonas nuotraukas paverčia suderinamomis, nebent
#   „Settings > Apps > Photos“ pasirinkta „Keep Originals“.
# - „iPhone“ žodžiai lietuviškai (iOS 26.7.1, https://applelocalization.com): „Kamera → Formatai“
#   (FORMATS_SETTINGS_PATH), „Labiausiai suderinamas“ (CameraSettings.bundle), „Perkelti į „Mac“ ar kitą kompiuterį“,
#   „Automatinis“, „Palikti originalus“ (nuotraukų nustatymai). „Programos“ – kaip 192 ir 221 pamokose.
# Paveikslėliai: nauji bežodžiai media/shared/heic/files.svg, formats.svg, transfer.svg, open.svg.
id: 467-photo-format
status: published
order: 736
group: device
reviewed: 2026-12-28
title: „iPhone“ nuotraukos neatsidaro kompiuteryje? Telefone pasirinkite suderinamą formatą
summary: Nukopijuotos „iPhone“ nuotraukos kompiuteryje neatsidaro, o jų pavadinimai baigiasi .HEIC? Telefone pasirinkite labiausiai suderinamą formatą – naujos nuotraukos atsidarys bet kuriame kompiuteryje.
minutes: 3
recipe: how-to
level: everyday
teaches: [photo-format]
skills: {photo-format: 'Išsaugoti „iPhone“ nuotraukas kompiuteriui suderinamu formatu'}
uses: [photos-cable]
platforms: [iphone]
short:
  - Nuotraukų pavadinimai baigiasi .HEIC? Tai „iPhone“ formatas, kurio kai kurie kompiuteriai neatidaro.
  - Programėlėje **Nustatymai** paspauskite **Kamera** › **Formatai** ir pasirinkite **Labiausiai suderinamas**.
  - Naujos nuotraukos bus JPEG formato – jas atidaro bet kuris kompiuteris.
  - Kopijuojate laidu? Nustatymuose paspauskite **Programos** › **Nuotraukos** ir apačioje pasirinkite **Automatinis**.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Nukopijavote ar gavote „iPhone“ nuotraukų, bet kompiuteris jų neatidaro (1). Pavadinimų gale – .HEIC. Tai „iPhone“ formatas: nuotraukos užima mažiau vietos, bet ne kiekvienas kompiuteris jas atidaro.
    image:
      src: media/shared/heic/files.svg
      alt: 'Kompiuterio langas su nuotraukų failais. 1 – apibrėžti failai: vietoj nuotraukų – pilki ženklai su įtrūkimu.'
  - title: Ką darote?
    kind: read
    text: |
      Sesuo sako, kad jūsų atsiųstos nuotraukos jos kompiuteryje neatsidaro. Ką darote?
    compare:
      - text: Fotografuoju kitu telefonu
        why: Ne. Užtenka pakeisti vieną nustatymą telefone.
        good: false
      - text: Telefone pakeičiu nuotraukų formatą
        why: Tinka. Naujos nuotraukos atsidarys bet kuriame kompiuteryje.
        good: true
  - title: Pakeiskite formatą
    kind: do
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Kamera** (1), tada **Formatai** (2). Pasirinkite **Labiausiai suderinamas** (3).
    image:
      src: media/shared/heic/formats.svg
      alt: 'Trys „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su fotoaparatu. 2 – apibrėžta eilutė formatams. 3 – iš dviejų parinkčių apibrėžta apatinė su varnele.'
      marked: [Kamera, Formatai, Labiausiai suderinamas]
      unmarked: {Nustatymai: earlier}
    tip: Nuotraukos užims šiek tiek daugiau vietos.
  - title: Kopijuojate laidu?
    kind: do
    away: true
    text: Grįžkite į nustatymų pradžią, paspauskite **Programos**, tada **Nuotraukos** (1). Perbraukite iki apačios ir skiltyje „Perkelti į „Mac“ ar kitą kompiuterį“ pasirinkite **Automatinis** (2).
    image:
      src: media/shared/heic/transfer.svg
      alt: 'Du „iPhone“ ekranai. 1 – programų sąraše apibrėžta eilutė su gėlės ženklu. 2 – nuotraukų nustatymų apačioje iš dviejų parinkčių apibrėžta viršutinė su varnele.'
      marked: [Nuotraukos, Automatinis]
      unmarked: {Programos: earlier}
    tip: Kopijuojant telefonas pats pavers nuotraukas JPEG formato failais.
  - title: Nukopijuokite iš naujo
    kind: do
    away: none
    text: Nukopijuokite nuotraukas į kompiuterį dar kartą, kaip rodo pamoka „Nuotraukos iš telefono į kompiuterį laidu“. Dabar jos atsidarys (1).
    image:
      src: media/shared/heic/open.svg
      alt: 'Kompiuterio langas su nuotraukų failais. 1 – apibrėžtos nuotraukos, kuriose matyti kalnai ir saulė.'
---
Kaip nukopijuoti nuotraukas laidu, rodo pamoka [„Nuotraukos iš telefono į kompiuterį laidu“](lesson:118-photos-cable).

Nuotrauka atsidaro ne ta programa? Padės pamoka [„Failas atsidaro ne ta programa? Pasirinkite tinkamą“](lesson:321-open-with).
