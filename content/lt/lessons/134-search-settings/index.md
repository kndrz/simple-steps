---
# Įrenginio pamoka: rasti bet kurį nustatymą nustatymų paieškoje. Ne mokinio tekstas.
# Kodėl ši pamoka: pamokos ir instrukcijos sako „Nustatymai › … › …“, o eilutės skiriasi pagal gamintoją ir versiją.
# Net „Pixel“ žinynas tą patį skyrių viename puslapyje vadina „Ekranas ir palietimo funkcija“, kitame – „Ekranas ir
# lietimas“. Paieška eilutę randa pagal pavadinimą. 27, 33, 37 ir 84 pamokos „Android“ telefone jau ieško taip.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ (naudotojo vadovas lietuviškai, „„iPhone“ nustatymų radimas“,
#   https://support.apple.com/lt-lt/guide/iphone/iph079e1fe9d/ios): „Bakstelėkite paieškos lauką, įveskite terminą,
#   pvz., „garsumas“, tada bakstelėkite nustatymą.“ „iOS 27“: „Paieškos terminas įvestas į paieškos lauką „Nustatymų“
#   ekrano apačioje. Rezultatai rodomi virš paieškos lauko.“ To paties puslapio „iOS 26“ versijoje laukas – viršuje.
#   „iOS 18“ versijoje (https://support.apple.com/lt-lt/guide/iphone/iph079e1fe9d/18.0/ios): „Perbraukite žemyn, kad
#   pamatytumėte paieškos lauką, palieskite paieškos lauką…“ Todėl tekste „apačioje arba viršuje“ ir „Nematote?
#   Perbraukite sąrašą žemyn“, piešinyje – „iOS 27“.
# - „Android“: „Ieškokite ir pasirinkite Šrifto dydis“ („Google“ pritaikymo neįgaliesiems žinynas lietuviškai,
#   https://support.google.com/accessibility/android/answer/11183305?hl=lt); paieškos laukelis su didinamuoju stiklu –
#   nustatymų viršuje, kaip 27 ir 37 pamokose. „Samsung“: „tap the Search icon“
#   (https://www.samsung.com/in/support/mobile-devices/how-to-use-settings-search-on-galaxy-devices/, 2026-11-04);
#   didinamasis stiklas – viršuje dešinėje.
# - Pavyzdžio žodis „šviesum“: „Pixel“ – „Šviesumo lygis“, „Prisitaikantis šviesumas“
#   (https://support.google.com/pixelphone/answer/6111557?hl=lt); „iPhone“ – „Ekranas ir šviesumas“ („iOS 26.7.1“,
#   applelocalization.com, kaip 27 pamokoje). „Samsung“ tą patį vadina ryškumu: „Prisitaikantis ryškumas“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-padidinti-ekrano-ryskuma-s22-serijos-telefone/, 2022-06-13).
#   Todėl patarimas: nieko nerado – kitas žodis.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/settings/; „Android“ – 27 pamokos
# media/shared/basics/settings-search.svg).
id: 134-search-settings
status: published
order: 374
group: device
reviewed: 2026-12-26
unverified: "Paieškos su „šviesum“, „ryškum“ ir be lietuviškų raidžių („sviesum“) tikrame telefone niekas nebandė; „Samsung“ didinamojo stiklo vieta – iš angliško puslapio"
title: Raskite nustatymą paieškos laukelyje
summary: Pamokoje minima eilutė jūsų telefone vadinasi kitaip ar yra kitur? Nustatymų paieška ją randa pagal kelias raides.
minutes: 2
recipe: how-to
level: start
teaches: [settings-search]
skills: {settings-search: Rasti nustatymą paieškos laukelyje}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Nustatymai** ir paspauskite paieškos laukelį su didinamuoju stiklu.
  - „Android“ telefone jis viršuje, „iPhone“ – apačioje arba viršuje. Nematote? Perbraukite sąrašą žemyn.
  - Parašykite kelias pirmas žodžio raides, pvz., „šviesum“, ir paspauskite rastą eilutę.
  - Paieška nieko nerado? Parašykite kitą žodį – šviesumą „Samsung“ vadina ryškumu.
steps:
  - title: Kur ta eilutė?
    kind: read
    text: |
      Pamokoje parašyta: „Nustatymai › Ekranas ir šviesumas“. Jūsų telefone tokios eilutės gali nebūti – gamintojai tą patį vadina skirtingai.
    compare:
      - text: Atidaryti visas eilutes iš eilės
        why: Ilgai truks. Nustatymuose šimtai eilučių, dalis paslėpta giliau.
        good: false
      - text: Paklausti DI, kur ji
        why: Gali padėti, bet kelią DI dažnai aprašo kitam telefonui.
        good: false
      - text: Paieškoti nustatymuose
        why: Tinka. Parašote kelias raides – telefonas parodo eilutę, kad ir kur ji būtų.
        good: true
  - title: Raskite šviesumą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir viršuje paspauskite didinamąjį stiklą (1). Parašykite „šviesum“ ir paspauskite rastą eilutę (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodį, apibrėžta pirmoji rasta eilutė.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: „Samsung“ telefone didinamasis stiklas – viršuje dešinėje. Paieška nieko nerado? Parašykite „ryškum“ – taip šviesumą vadina „Samsung“.
  - title: Raskite šviesumą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite paieškos laukelį (1) ekrano apačioje arba viršuje. Nematote? Perbraukite sąrašą žemyn. Parašykite „šviesum“ ir paspauskite rastą eilutę (2).
    image:
      src: media/shared/settings/search-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymų apačioje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodį, virš laukelio apibrėžta pirmoji rasta eilutė.'
      marked: [paieškos laukelį]
      unmarked: {Nustatymai: earlier}
    tip: Rezultatai rodomi jau rašant, tad užtenka kelių pirmų raidžių. Paieška nieko nerado? Parašykite trumpiau arba kitą žodį.
  - title: Ieškokite savo žodžio
    kind: do
    away: true
    text: Viršuje kairėje paspauskite rodyklę atgal – grįšite į paiešką. Paspauskite kryželį laukelio gale (1) – žodis išsitrins. Parašykite, ką norite rasti savo telefone, pvz., „šrift“ ar „gars“.
    image:
      src: media/shared/settings/search-clear.svg
      alt: 'Padidintas paieškos laukelis: didinamasis stiklas, parašytas žodis ir 1 – apibrėžtas kryželis laukelio gale. Po laukeliu – dvi rastos eilutės.'
      marked: [kryželį]
    tip: Rašykite žodžio pradžią – „šrift“, ne „šriftas“. Pavadinimuose žodžių galūnės būna kitokios, pvz., „Šrifto dydis“.
---
Paieška praverčia ir kitose pamokose: jei kelias į nustatymą jūsų telefone kitoks, ieškokite pagal paskutinį jo žodį. Pavyzdžiui, „Nustatymai › Ekranas › Šrifto dydis“ – parašykite „šrift“.
