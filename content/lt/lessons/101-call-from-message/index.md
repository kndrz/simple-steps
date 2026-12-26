---
# Įrenginio pamoka: paskambinti numeriu tiesiai iš žinutės ar svetainės. Ne mokinio tekstas.
# Kodėl ši pamoka: numerius perrašo ranka ir suklysta; paspaustas pabrauktas numeris atidaro skambinimą jau
# įrašytu numeriu. Faktai (2026-12-26): „Android“ – paspaudus numerį atsidaro „Telefonas“ su įrašytu numeriu,
# skambutis prasideda tik paspaudus žalią ragelį; „iPhone“ – apačioje atsiranda langelis su numeriu ir ragelio
# ženklu, skambinama jį paspaudus. Mygtukų žodžių tekstas nevartoja.
# Saugumas: numerio iš įtartinos žinutės nespauskite – banko numerį imkite iš kortelės ar banko svetainės (4 pamoka).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/callnumber/); numeris +000 600 00000
# netikras.
id: 101-call-from-message
status: published
order: 340
group: device
reviewed: 2026-12-26
title: Paskambinkite numeriu iš žinutės
summary: Numerį žinutėje ar svetainėje perrašinėti nereikia. Paspauskite jį – telefonas jį įrašys pats, liks tik paskambinti.
minutes: 2
recipe: how-to
level: start
teaches: [call-from-message]
uses: [phone-call]
skills: {call-from-message: Paskambinti numeriu iš žinutės}
platforms: [android, iphone]
short:
  - Žinutėje ar svetainėje paspauskite pabrauktą telefono numerį.
  - „Android“ telefone atsidarys skambinimas su įrašytu numeriu – paspauskite žalią ragelį.
  - „iPhone“ telefone apačioje paspauskite langelį su numeriu.
  - Numerio iš įtartinos žinutės nespauskite.
steps:
  - title: Kam to reikia
    kind: read
    text: Perrašant numerį ranka lengva praleisti ar sukeisti skaitmenį. Paspaustas numeris įsirašo pats, be klaidų.
  - title: Paspauskite numerį
    kind: do
    only: [android]
    away: true
    text: Žinutėje ar svetainėje paspauskite pabrauktą numerį (1). Atsidarys skambinimas su jau įrašytu numeriu. Patikrinkite jį ir paspauskite žalią ragelį (2).
    image:
      src: media/shared/callnumber/call-android.svg
      alt: 'Du „Android“ telefonai. 1 – žinutėje apibrėžtas mėlynas pabrauktas numeris. 2 – skambinimo ekrane, po įrašytu numeriu, apibrėžtas žalias ragelio mygtukas.'
    tip: Skambutis neprasideda, kol nepaspaudžiate ragelio. Persigalvojote? Tiesiog grįžkite atgal.
  - title: Paspauskite numerį
    kind: do
    only: [iphone]
    away: true
    text: Žinutėje ar svetainėje paspauskite pabrauktą numerį (1). Apačioje atsiras langelis su numeriu ir ragelio ženklu. Paspauskite jį (2).
    image:
      src: media/shared/callnumber/call-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – žinutėje apibrėžtas mėlynas pabrauktas numeris. 2 – apačioje atsiradusiame langelyje apibrėžta eilutė su ragelio ženklu ir numeriu.'
    tip: Persigalvojote? Paspauskite mygtuką po langeliu arba bet kur virš jo.
  - title: Numeris nepabrauktas?
    kind: do
    away: true
    text: Kartais numeris parašytas paprastu tekstu. Paspauskite ir palaikykite ant jo. Atsiradusiame meniu pasirinkite skambinimą arba kopijavimą (1).
    image:
      src: media/shared/callnumber/call-hold.svg
      alt: 'Telefonas su žinute, numeris parašytas juodai. 1 – po juo apibrėžtas meniu su ragelio ir kopijavimo ženklais.'
    tip: Meniu neatsirado? Pažymėkite numerį, nukopijuokite ir įklijuokite skambinimo programėlėje.
---
Taip pat veikia el. laiškuose, kalendoriuje ir žemėlapiuose – kur numeris mėlynas, ten jį galima paspausti.
