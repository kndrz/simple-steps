---
# Pamoka: įjungti automatinį laiką telefone. Ne mokinio tekstas.
# Kodėl ši pamoka: išsikrovus telefonui, po kelionės ar kam nors išjungus automatinį laiką, laikrodis skuba arba
#   atsilieka. Tada žadintuvas skamba ne laiku, priminimai vėluoja, o kai kurios svetainės ir banko programėlės
#   neatsidaro („Chrome“ rašo „Jūsų laikrodis atsilieka“). Užtenka vieno jungiklio. Šalia – 432 (įspėjimas apie
#   nesaugų ryšį), 234 (kito miesto laikas), 45 (žadintuvas), 134 (nustatymų paieška).
# Faktai (skaityta 2026-12-28):
# - „Apple“ pagalba „If you can't change the time or time zone on your Apple device“ (https://support.apple.com/101619,
#   paskelbta 2026-01-27): Nustatymai › Bendrieji › Data ir laikas › „Nustatyti automatiškai“; telefonas turi būti
#   prisijungęs prie interneto; jungiklis gali būti pilkas, kai įjungtas ekrano laiko kodas ar įmonės apribojimai.
# - „iPhone“ žodžiai iš „iOS“ 26.7.1 eilučių (applelocalization.com, kaip docs/ui-labels.md): „Bendrieji“ (General),
#   „Data ir laikas“ (Date & Time, DateAndTime.bundle), „Nustatyti automatiškai“ (Set Automatically, DateAndTime.bundle).
# - „Android“ pagalba „Laiko, datos ir laiko juostos nustatymas“ (https://support.google.com/android/answer/2841106?hl=lt):
#   „Keisti datą ir laiką“, jungikliai „Automatiniai data ir laikas“ ir „Automatinė laiko juosta“. Kitų gamintojų
#   („Samsung“) žodžių lietuviškai nerasta, todėl žingsnis moko nustatymų paieškos: žodis „data“ randa ir datos bei
#   laiko puslapį, ir jungiklį, nes abiejuose yra žodžiai „data ir laikas“.
# - „Chrome“ laikrodžio klaida („Jūsų laikrodis atsilieka“, „Jūsų laikrodis skuba“): tikros „Chromium“ 159 naršyklės
#   lietuviškos eilutės ir „Chrome“ pagalba 95669 (https://support.google.com/chrome/answer/95669?hl=lt).
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/autotime/; „Android“ paieškos piešinys – 27 ir 139 pamokų
#   media/shared/basics/settings-search.svg su tuo pačiu alternatyviuoju tekstu. Šalies faktų nėra.
id: 431-auto-time
status: published
unverified: "„Android“ jungiklio pavadinimas paimtas iš „Google“ pagalbos, „Samsung“ jis gali vadintis kitaip; tikrame ekrane jo niekas nematė"
order: 700
group: device
reviewed: 2026-12-28
title: Telefonas rodo neteisingą laiką? Įjunkite automatinį laiką
summary: Žadintuvas suskamba ne laiku, o kai kurios svetainės neatsidaro? Įjunkite automatinį laiką – telefonas visada rodys tikslų laiką, net ir persukus laikrodžius.
minutes: 2
recipe: how-to
level: everyday
teaches: [auto-time]
skills: {auto-time: Nustatyti tikslų laiką telefone}
uses: [settings-search]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paieškoje įrašykite „data“ ir pasirinkite datos ir laiko nustatymus.
  - Įjunkite jungiklį „Automatiniai data ir laikas“.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite **Bendrieji**, tada **Data ir laikas**. Įjunkite jungiklį „Nustatyti automatiškai“.
  - Laikas vis tiek neteisingas? Prisijunkite prie interneto ir paleiskite telefoną iš naujo.
steps:
  - title: Kodėl laikas svarbus
    kind: read
    text: |
      Telefono laikrodis skuba arba atsilieka. Dėl to žadintuvas suskamba ne laiku, priminimai vėluoja, o kai kurios svetainės ir banko programėlės gali neatsidaryti. Ką darote?
    compare:
      - text: Nustatau teisingą laiką
        why: Veiks, bet persukus laikrodžius vėl teks taisyti.
        good: false
      - text: Įjungiu automatinį laiką
        why: Tinka. Tikslų laiką telefonas gaus iš ryšio operatoriaus ar interneto.
        good: true
  - title: Raskite datos ir laiko nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir viršuje paspauskite didinamąjį stiklą (1). Įrašykite „data“ ir paspauskite eilutę, kurioje yra žodžiai „data ir laikas“ (2).
    image:
      src: media/shared/basics/settings-search.svg
      alt: 'Du „Android“ telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis su didinamuoju stiklu. 2 – parašius žodį, apibrėžta pirmoji rasta eilutė.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: Paieška nieko nerado? Įrašykite „laik“.
  - title: Atidarykite datos ir laiko nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Bendrieji** (1). Tada paspauskite **Data ir laikas** (2).
    image:
      src: media/shared/autotime/iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – nustatymuose apibrėžta eilutė su pilku krumpliaračiu. 2 – kitame puslapyje apibrėžta eilutė sąrašo viduryje.'
      marked: [Bendrieji, Data ir laikas]
      unmarked: {Nustatymai: earlier}
  - title: Įjunkite automatinį laiką
    kind: do
    away: true
    text: Įjunkite jungiklį „Automatiniai data ir laikas“ (1), „iPhone“ telefone – „Nustatyti automatiškai“. Jungiklis taps spalvotas, o laikas ekrano viršuje po kelių akimirkų pasitaisys (2).
    image:
      src: media/shared/autotime/switch.svg
      alt: 'Telefonas su nustatymų puslapiu. 1 – apibrėžtas spalvotas jungiklis, rutuliukas dešinėje. 2 – ekrano viršuje apibrėžtas laikrodis.'
    tip: Minutės teisingos, bet valanda ne ta? „Android“ telefone įjunkite ir jungiklį „Automatinė laiko juosta“.
  - title: Laikas vis dar neteisingas?
    kind: read
    text: |
      Automatiniam laikui reikia ryšio. Prisijunkite prie „Wi-Fi“ arba įjunkite mobiliuosius duomenis, tada paleiskite telefoną iš naujo.
    tip: Jungiklis pilkas ir jo paspausti nepavyksta? Gal telefoną tvarko darbovietė arba jame nustatyti apribojimai – paklauskite to, kas juos nustatė.
---
Naršyklė rodo užrašą „Jūsų laikrodis atsilieka“? Pataisę laiką, svetainę atidarysite. Kodėl tokie įspėjimai rodomi, paaiškinta pamokoje [„Naršyklė rodo užrašą „Jūsų ryšys nėra privatus“? Neikite toliau“](lesson:432-not-private).

Norite matyti ir kito miesto laiką? Kaip jį pridėti, rodo pamoka [„Pridėkite kitą miestą prie telefono laikrodžio“](lesson:234-world-clock).
