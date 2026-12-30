---
# Įrenginio pamoka: kiek mobiliųjų duomenų išnaudota ir kaip netyčia neviršyti plano. Ne mokinio tekstas.
# Kodėl ši pamoka: mėnesio gale internetas sulėtėja ar atsiranda papildomas mokestis; telefonas rodo, kas suvalgė duomenis.
# Faktai (2026-12-25):
# - „Samsung“ („Android“): „Nustatymai“ › „Ryšiai“ › „Duomenų naudojimas“ › „Mobiliųjų duomenų naudojimas“;
#   krumpliaratis › „Nustatyti įspėjimą dėl duomenų“ / „Nustatyti duomenų limitą“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-mobiliuju-duomenu-limita). Kiti „Android“
#   telefonai – panašiai; todėl žingsnis moko ieškoti nustatymuose.
# - „iPhone“ skaičiuoja nuo paskutinio „Reset Statistics“, ne nuo plano mėnesio; tikslus – operatoriaus skaičius.
#   „Wi-Fi Assist“ esant labai silpnam „Wi-Fi“ gali naudoti mobiliuosius duomenis – todėl „paprastai“.
# - „iPhone“: „Settings“ › „Cellular“ („Mobile Data“); žemiau – programėlės ir jų jungikliai, „Current period“,
#   „Reset Statistics“ (https://support.apple.com/HT201299). Lietuviško vardo („Mobilusis ryšys“) niekas nepatikrino.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/data/ ir shared/basics/settings-search.svg):
# „iPhone“ nustatymai su žalia eilute ir antenos ženklu; suvartotų duomenų kiekis su juosta ir programėlių sąrašas;
# „Android“ krumpliaratis ir įjungtas įspėjimo jungiklis; „iPhone“ programėlių sąrašas su jungikliais, vienas apibrėžtas.
# Smulkios vietos parodytos dar kartą, padidintos šalia telefono.
# Jokių žodžių, tekstas – juostos.
id: 84-mobile-data
status: published
order: 312
group: device
reviewed: 2026-12-25
unverified: "„Samsung“ žodžiai – iš lietuviško „Samsung“ pagalbos puslapio; „iPhone“ lietuviško nustatymo vardo ir kitų „Android“ telefonų žodžių niekas nepatikrino"
title: Pažiūrėkite, kiek mobiliojo interneto išnaudojote
summary: Mėnesio gale internetas lėtas? Telefonas parodo, kiek duomenų išnaudota ir kuri programėlė jų suvalgė daugiausia.
minutes: 4
recipe: how-to
level: everyday
teaches: [mobile-data]
skills: {mobile-data: Pažiūrėti mobiliųjų duomenų naudojimą}
platforms: [android, iphone]
short:
  - „Android“ telefono nustatymuose ieškokite žodžių „Duomenų naudojimas“, „iPhone“ telefono nustatymuose atidarykite eilutę „Mobilusis ryšys“.
  - Viršuje matysite, kiek išnaudota; žemiau – kurios programėlės naudoja daugiausia.
  - „Android“ telefone nusistatykite įspėjimą, „iPhone“ telefone išjunkite duomenis godžiai programėlei.
  - Namie prisijunkite prie „Wi-Fi“ – jis paprastai plano nenaudoja.
steps:
  - title: Atidarykite duomenų naudojimą
    kind: do
    only: [android]
    away: true
    text: Atidarykite nustatymus. Viršuje paspauskite didinamąjį stiklą (1), parašykite „Duomenų naudojimas“ ir atidarykite pirmąją eilutę (2). „Samsung“ telefone dar paspauskite „Mobiliųjų duomenų naudojimas“.
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodžius, apibrėžta pirmoji rasta eilutė.'
    tip: „Samsung“ telefone kelias – „Ryšiai“ › „Duomenų naudojimas“ › „Mobiliųjų duomenų naudojimas“. Kituose telefonuose ieškokite skilties „Tinklas ir internetas“. Telefono kalba – anglų? Ieškokite „Data usage“.
  - title: Atidarykite duomenų naudojimą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite nustatymus ir paspauskite eilutę su žaliu antenos ženklu (1).
    image:
      src: media/shared/data/data-open-iphone.svg
      alt: '„iPhone“ nustatymai. 1 – apibrėžta eilutė su žaliu kvadratu ir antenos ženklu.'
    tip: Eilutė gali vadintis „Mobilusis ryšys“. Telefono kalba – anglų? Ieškokite „Cellular“ arba „Mobile Data“. „iPad“ planšetėje eilutės nėra? Joje nėra SIM kortelės – skaičiuoti nėra ko.
  - title: Pažiūrėkite, kiek išnaudota
    kind: do
    away: true
    text: Viršuje matysite, kiek duomenų išnaudota per šį laikotarpį (1). Žemiau – programėlės; ta, kuri suvalgė daugiausia, dažnai būna pirma (2).
    image:
      src: media/shared/data/data-usage.svg
      alt: 'Telefonas su duomenų naudojimu, šalia – padidinta jo viršutinė dalis. 1 – viršuje apibrėžtas skaičius su juosta. 2 – apibrėžta pirmoji programėlė sąraše.'
    tip: Kiek duomenų turite plane, rasite operatoriaus programėlėje ar sąskaitoje. „iPhone“ skaičiuoja nuo tada, kai paskutinį kartą paspaudėte „Nustatyti statistikos duomenis iš naujo“ (sąrašo apačioje). Tikslų mėnesio skaičių rodo operatoriaus programėlė.
  - title: Nusistatykite įspėjimą
    kind: do
    only: [android]
    away: true
    text: Paspauskite krumpliaratį (1). Jo nėra? Paspauskite eilutę „Įspėjimas dėl duomenų ir riba“. Įjunkite įspėjimą (2), paspauskite eilutę su skaičiumi ir įrašykite kiek mažiau, nei turite plane.
    image:
      src: media/shared/data/data-warn-android.svg
      alt: 'Telefonas, šalia – padidintas jo viršutinis kampas, po juo – padidintas kitas puslapis. 1 – viršuje dešinėje apibrėžtas krumpliaratis. 2 – kitame puslapyje apibrėžta eilutė su įjungtu žaliu jungikliu.'
    warning: Įjungtas jungiklis „Nustatyti duomenų limitą“, pasiekus ribą, išjungia mobilųjį internetą – veiks tik „Wi-Fi“.
  - title: Išjunkite duomenis godžiai programėlei
    kind: do
    only: [iphone]
    away: true
    text: Sąraše raskite programėlę, kuri naudoja daug duomenų, ir išjunkite jungiklį šalia jos (1). Ji veiks tik per „Wi-Fi“.
    image:
      src: media/shared/data/data-app-iphone.svg
      alt: 'Telefonas su programėlių sąrašu, šalia – padidintos trys viršutinės eilutės su žaliais jungikliais. 1 – apibrėžtas antros eilutės įjungtas jungiklis.'
---
Vaizdo įrašai ir vaizdo skambučiai naudoja daugiausia duomenų. Namie prisijunkite prie „Wi-Fi“.
