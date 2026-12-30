---
# Naršyklės pamoka: rasti žodį ilgame puslapyje (paieška puslapyje). Ne mokinio tekstas.
# Kodėl ši pamoka: tvarkaraštis, receptas ar taisyklės ilgi, o reikia vieno žodžio. Žmonės slenka ir skaito
# viską, nors naršyklė suranda žodį pati.
# Faktai (2026-12-26):
# - „Android“ („Chrome“): „Daugiau“ (trys taškai) › „Rasti puslapyje“, įveskite žodį; „Atitiktys yra
#   paryškinamos“ (https://support.google.com/chrome/answer/95440?hl=lt, „Android“ skirtukas). Kai adreso eilutė
#   perkelta į apačią, kartu nusileidžia ir trys taškai (9to5google.com, 2025-06-24): tai 2 žingsnio tip.
# - Kompiuteris („Chrome“): „Daugiau“ › „Rasti ir redaguoti“ › „Rasti...“ arba „Ctrl“ ir „F“ („Windows“,
#   „Linux“, „ChromeOS“), „Cmd“ ir „F“ („Mac“); atitiktys paryškinamos geltonai (tas pats puslapis).
#   „Mac“ „Safari“: rodyklės „Back“ / „Forward“ (kairėn, dešinėn) ir „Done“, ne rodyklė žemyn ir kryželis
#   (https://support.apple.com/en-hk/guide/safari/find-text-on-a-web-page-in-safari-on-mac-ibrw289c9d99/mac; macOS neturi
#   lietuviškos sąsajos) – 3 žingsnio tip.
#   Klavišai rašomi kaip docs/TRANSLATING.md: „paspauskite „Ctrl“ ir „F““.
# - „iPhone“ („Safari“): „Bakstelėkite [mygtukas „Puslapio meniu“], tada bakstelėkite [mygtuką „Dokumento
#   paieška“]. Įveskite žodį arba frazę į paieškos lauką. Bakstelėkite [mygtuką „Kitas rezultatas“]“
#   (https://support.apple.com/lt-lt/guide/iphone/iph6297b394b/ios). Abu mygtukai – ženklai be žodžių, todėl
#   žingsnis juos vadina pagal išvaizdą ir vietą: „Apple“ vadovo paveikslėlio aprašas – „Back button, Page menu
#   button, search field, Reload button, and More button“ (iph1fbef4daa), o „Dokumento paieška“ – lapas su
#   didinamuoju stiklu („Apple“ bendruomenė, iOS 26: „a little page icon with a magnifying glass“). Senesnis
#   kelias tip'e: trys taškai › „Bendrinti“ › „Ieškoti puslapyje“ (applelocalization.com, iOS 26.7.1,
#   SafariServices · Find on Page). „iOS 27“ „Bendrinti“ perkėlė į „Puslapio meniu“ („Tap [the Page Menu button], then
#   tap Share“, https://support.apple.com/guide/iphone/iph42ab2f3a7/27/ios/27, skaityta 2026-12-26): tip'as pirma siūlo
#   bendrinimo mygtuką (kortelės apačioje ar viršuje), o trys taškai – senesniam „iPhone“.
# - Kiekvienas žingsnis – atskiras puslapis, o paieškos juosta užsidaro, kai puslapis pasikeičia. Todėl
#   2 žingsnis atidaro paiešką ir ieško tame pačiame puslapyje (Anos žinutėje „cukr“ randa „cukraus“ ir
#   „cukrus“), o 3 žingsnis – jau jūsų puslapis kitame skirtuke. Tip'uose žodžio „cukr“ nėra: „Chrome“
#   atidarytų „Įstrigote?“ skiltį.
# - 2 žingsnio pavadinimas („Raskite žodį čia pat“) telpa vienoje eilutėje, tekstas ir Anos žinutė trumpi, kaip
#   anglų: su ilgesniais 412 x 915 telefone mygtukas „Padidinti paveikslėlį“ buvo perkirstas per pusę ties
#   „Atgal“ / „Toliau“ (tests/e2e/fold.spec.ts). Juos pakeitę, patikrinkite tą testą.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/findpage/).
id: 92-find-in-page
status: published
order: 324
group: internet
reviewed: 2026-12-26
unverified: "„Chrome“ žodžiai – iš „Google“ pagalbos lietuviškai, „iPhone“ mygtukai – iš „Apple“ vadovo; nuo tikro ekrano niekas neperskaitė"
title: Raskite žodį ilgame puslapyje
summary: Ilgame puslapyje ieškote vieno žodžio – stotelės, kainos ar datos? Naršyklė suras jį pati ir nuves tiesiai prie jo.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-in-page]
uses: [type-text]
skills: {find-in-page: Rasti žodį puslapyje}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Android“ telefone „Chrome“ naršyklėje paspauskite tris taškus viršuje, tada **Rasti puslapyje**.
  - „iPhone“ telefone paspauskite mažą ženklą adreso kairėje, tada lapą su didinamuoju stiklu.
  - Kompiuteryje, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite F.
  - Parašykite žodį, geriau tik jo pradžią – rasite visas formas. Rodyklė žemyn nuves prie kito radinio.
steps:
  - title: Kaip greitai rasti, ko reikia?
    kind: read
    text: |
      Puslapis ilgas, o jums reikia vieno žodžio: stotelės, kainos ar datos.
    compare:
      - text: Skaityti viską nuo pradžios
        why: Ilgai, o reikiamą žodį lengva praleisti.
        good: false
      - text: Slinkti ir žvalgytis
        why: Akys pavargsta, o žodis gali slėptis bet kur.
        good: false
      - text: Ieškoti žodžio puslapyje
        why: Tinka. Naršyklė nuves tiesiai prie jo ir jį paryškins.
        good: true
  - title: Raskite žodį čia pat
    kind: do
    only: [android]
    away: none
    text: Viršuje dešinėje paspauskite tris taškus (1), tada **Rasti puslapyje** (2). Parašykite „cukr“ – naršyklė paryškins ir „cukraus“, ir „cukrus“.
    example:
      got:
        from: Ana
        text: Į kiaušinius suberkite stiklinę cukraus ir plakite, kol cukrus ištirps.
    image:
      src: media/shared/findpage/find-open-android.svg
      alt: '„Android“ telefonas su svetaine. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – atsidariusiame meniu apibrėžta eilutė su lapu ir didinamuoju stiklu.'
      marked: [Rasti puslapyje]
    tip: Trijų taškų viršuje nematote? Paslinkite puslapį truputį aukštyn – juosta atsiras. Adreso eilutė apačioje? Tada ir trys taškai ten.
  - title: Raskite žodį čia pat
    kind: do
    only: [iphone]
    away: none
    text: Raskite mažą ženklą adreso eilutės kairėje (1). Paspauskite jį, tada lapą su didinamuoju stiklu (2). Parašykite „cukr“ – naršyklė paryškins ir „cukraus“, ir „cukrus“.
    example:
      got:
        from: Ana
        text: Į kiaušinius suberkite stiklinę cukraus ir plakite, kol cukrus ištirps.
    image:
      src: media/shared/findpage/find-open-iphone.svg
      alt: '„iPhone“ telefonas su svetaine. 1 – apačioje, adreso eilutės kairėje, apibrėžtas mažas ženklas. 2 – atsidariusio meniu apačioje kairėje apibrėžtas lapas su didinamuoju stiklu.'
    tip: Tokio ženklo nėra? Paspauskite kvadratą su rodykle aukštyn, o sąraše – „Ieškoti puslapyje“. Senesniame „iPhone“ pirma paspauskite tris taškus dešinėje, tada „Bendrinti“.
  - title: Raskite žodį čia pat
    kind: do
    only: [windows, chromebook]
    away: none
    text: Laikydami nuspaustą Ctrl, paspauskite F (1). Atsidarys paieškos laukelis (2). Parašykite „cukr“ – naršyklė paryškins ir „cukraus“, ir „cukrus“.
    example:
      got:
        from: Ana
        text: Į kiaušinius suberkite stiklinę cukraus ir plakite, kol cukrus ištirps.
    image:
      src: media/shared/findpage/find-keys-windows.svg
      alt: 'Klaviatūra ir naršyklės langas. 1 – apibrėžti du klavišai: kairėje apačioje ir F. 2 – lango viršuje dešinėje apibrėžtas paieškos laukelis.'
    tip: Laukelis neatsidarė? Paspauskite tris taškus naršyklės viršuje dešinėje, tada „Rasti ir redaguoti“ ir „Rasti…“.
  - title: Raskite žodį čia pat
    kind: do
    only: [mac]
    away: none
    text: Laikydami nuspaustą Cmd, paspauskite F (1). Atsidarys paieškos laukelis (2). Parašykite „cukr“ – naršyklė paryškins ir „cukraus“, ir „cukrus“.
    example:
      got:
        from: Ana
        text: Į kiaušinius suberkite stiklinę cukraus ir plakite, kol cukrus ištirps.
    image:
      src: media/shared/findpage/find-keys-mac.svg
      alt: 'Klaviatūra ir naršyklės langas. 1 – apibrėžti du klavišai: apačioje su keturlapiu ženklu ir F. 2 – lango viršuje dešinėje apibrėžtas paieškos laukelis.'
    tip: Laukelis neatsidarė? Spustelėkite pele bet kur puslapyje ir paspauskite klavišus dar kartą.
  - title: Dabar – jūsų puslapis
    kind: do
    only: [android]
    away: true
    text: Atidarykite ilgą jums reikalingą puslapį – receptą, tvarkaraštį ar taisykles. Atidarykite paiešką ir parašykite žodį (1). Rodyklė žemyn (2) nuves prie kito radinio.
    image:
      src: media/shared/findpage/find-type-android.svg
      alt: '„Android“ telefonas su puslapiu, viršuje – paieškos juosta, du žodžiai tekste paryškinti. 1 – apibrėžtas paieškos laukelis. 2 – apibrėžta rodyklė žemyn.'
    tip: Rodo 0/0? Tokio žodžio puslapyje nėra – patikrinkite raides arba parašykite tik žodžio pradžią.
  - title: Dabar – jūsų puslapis
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite ilgą jums reikalingą puslapį – receptą, tvarkaraštį ar taisykles. Atidarykite paiešką ir parašykite žodį (1). Rodyklė žemyn (2) nuves prie kito radinio.
    image:
      src: media/shared/findpage/find-type-iphone.svg
      alt: '„iPhone“ telefonas su puslapiu, virš klaviatūros – paieškos juosta, du žodžiai tekste paryškinti. 1 – apibrėžtas paieškos laukelis. 2 – apibrėžta rodyklė žemyn.'
    tip: Nieko neparyškinta? Tokio žodžio puslapyje nėra – patikrinkite raides arba parašykite tik žodžio pradžią.
  - title: Dabar – jūsų puslapis
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Naujame skirtuke atidarykite ilgą jums reikalingą puslapį – receptą, tvarkaraštį ar taisykles. Atidarykite paiešką ir parašykite žodį. Rodyklė žemyn (1) nuves prie kito radinio, kryželis (2) uždarys paiešką.
    image:
      src: media/shared/findpage/find-next-computer.svg
      alt: 'Naršyklės langas su puslapiu, trys žodžiai tekste paryškinti, viršuje dešinėje – paieškos laukelis su 1/3. 1 – apibrėžta rodyklė žemyn. 2 – apibrėžtas kryželis.'
    tip: Rodo 0/0? Tokio žodžio puslapyje nėra – patikrinkite raides arba parašykite tik žodžio pradžią. Klavišas Enter irgi nuves prie kito radinio. „Mac“ kompiuterio naršyklėje „Safari“ rodyklės rodo į kairę ir dešinę, o paiešką uždaro mygtukas „Done“.
---
Ieškote kelių žodžių? Parašykite rečiausią – pavyzdžiui, stotelės pavadinimą, ne žodį „autobusas“.
