---
# Įrenginio pamoka: paskambinti numeriu tiesiai iš žinutės ar svetainės. Ne mokinio tekstas.
# Kodėl ši pamoka: numerius perrašo ranka ir suklysta; paspaustas pabrauktas numeris atidaro skambinimą jau
# įrašytu numeriu. Faktai (2026-12-26): „Android“ – paspaudus numerį atsidaro „Telefonas“ su įrašytu numeriu,
# skambutis prasideda tik paspaudus žalią ragelį; „iPhone“ – apačioje atsiranda juosta su numeriu ir ragelio
# ženklu, skambinama jį paspaudus. Kai kurie „Android“ telefonai (pvz., „Samsung“ žinutės) pirmiau parodo mažą meniu
# (skambinti, rašyti, kopijuoti) – tam skirta „Android“ žingsnio pastaba. Mygtukų žodžių tekstas nevartoja.
# Šaltiniai (skaityta 2026-12-26): „Apple“ „iPhone User Guide“ > „Make a call on iPhone“ (support.apple.com/guide/iphone/
# iph3c993cbc) – numerio paspaudimo tekste neaprašo; „Samsung Community“ gija „Can't call phone number sent in a text
# message“ (eu.community.samsung.com, 2024) – neatpažintas numeris palaikius skambinimo nesiūlo. Todėl unverified:.
# Saugumas: numerio iš įtartinos žinutės nespauskite – banko numerį imkite iš kortelės ar banko svetainės (4 pamoka).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/callnumber/); numeris +000 600 00000
# netikras.
id: 101-call-from-message
status: published
order: 340
group: talk
reviewed: 2026-12-26
unverified: "Ar „Samsung“ ir kiti „Android“ telefonai prieš skambinimą rodo meniu, niekas nepatikrino tikrame telefone"
title: Paskambinkite numeriu iš žinutės
summary: Numerio iš žinutės ar svetainės perrašinėti nereikia. Paspauskite jį – telefonas numerį įrašys pats, jums liks tik paskambinti.
minutes: 2
recipe: how-to
level: start
teaches: [call-from-message]
uses: [phone-call]
skills: {call-from-message: Paskambinti numeriu iš žinutės}
platforms: [android, iphone]
short:
  - Žinutėje ar svetainėje paspauskite pabrauktą telefono numerį.
  - „Android“ telefone atsidarys skambinimo ekranas su įrašytu numeriu – paspauskite žalią ragelį.
  - „iPhone“ telefone apačioje paspauskite juostą su numeriu.
  - Numerio iš įtartinos žinutės nespauskite.
steps:
  - title: Kam to reikia
    kind: read
    text: Perrašant numerį ranka lengva praleisti skaitmenį arba sukeisti du vietomis. Paspaustas numeris įsirašo pats, be klaidų.
    example:
      got:
        from: Registratūra
        text: Jūsų vizitas – rytoj 10:30. Laiką pakeisite paskambinę **+000 600 00000**.
  - title: Paspauskite numerį
    kind: do
    only: [android]
    away: true
    text: Žinutėje ar svetainėje paspauskite pabrauktą numerį (1). Atsidarys skambinimo ekranas su jau įrašytu numeriu. Patikrinkite jį ir paspauskite žalią ragelį (2).
    warning: Numerio iš įtartinos žinutės nespauskite – tikrą įstaigos numerį raskite patys.
    image:
      src: media/shared/callnumber/call-android.svg
      alt: 'Du „Android“ telefonai. 1 – žinutėje apibrėžtas mėlynas pabrauktas numeris. 2 – skambinimo ekrane, po įrašytu numeriu, apibrėžtas žalias ragelio mygtukas.'
    tip: Skambutis neprasideda, kol nepaspaudžiate ragelio. Pirmiau atsirado mažas meniu? Pasirinkite skambinimą.
  - title: Paspauskite numerį
    kind: do
    only: [iphone]
    away: true
    text: Žinutėje ar svetainėje paspauskite pabrauktą numerį (1). Apačioje atsiras juosta su numeriu ir ragelio ženklu. Paspauskite ją (2).
    warning: Numerio iš įtartinos žinutės nespauskite – tikrą įstaigos numerį raskite patys.
    image:
      src: media/shared/callnumber/call-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – žinutėje apibrėžtas mėlynas pabrauktas numeris. 2 – apačioje atsiradusioje juostoje apibrėžta eilutė su ragelio ženklu ir numeriu.'
    tip: Persigalvojote? Paspauskite mygtuką po juosta arba bet kur virš jos.
  - title: Numeris nepabrauktas?
    kind: read
    text: Kartais numeris parašytas paprastu tekstu. Palaikykite ant jo pirštą. Atsiradusiame meniu pasirinkite skambinimą arba kopijavimą (1).
    image:
      src: media/shared/callnumber/call-hold.svg
      alt: 'Telefonas su žinute, numeris parašytas juodai. 1 – po juo apibrėžtas meniu su ragelio ir kopijavimo ženklais.'
    tip: Meniu neatsirado? Pažymėkite numerį, nukopijuokite ir įklijuokite skambinimo programėlėje.
---
Taip paskambinsite ir iš el. laiško, kalendoriaus ar žemėlapio – kur numeris mėlynas, ten jį galima paspausti.
