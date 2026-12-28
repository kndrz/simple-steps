---
# Pamoka: pokalbio telefonu metu nutildyti savo mikrofoną, kad pašnekovas negirdėtų, kas sakoma šalia, ir vėl jį
#   įjungti. Ne mokinio tekstas.
# Kodėl ši pamoka: kalbant su banku, gydytojo registratūra ar meistru reikia ko nors paklausti šalia esančio žmogaus,
#   sukosėti, arba aplink triukšminga. Delnu uždengtas telefonas balsą vis tiek perduoda. Šalia – 59 (pagarsinti
#   pokalbį, garsiakalbis), 256 (kitas skambutis pokalbio metu).
# Faktai (skaityta 2026-12-28):
# - „Apple“ „„iPhone“ naudotojo vadovas“, „Kai vyksta skambutis „iPhone“ telefonu“
#   (https://support.apple.com/lt-lt/guide/iphone/iph3c9951d7/ios): „Nutildykite: palieskite nutildymo mygtuką.“;
#   „Sulaikykite skambutį: palieskite ir laikykite nutildymo mygtuką.“
# - „Android“ skambučių programos lietuviški žodžiai
#   (https://android.googlesource.com/platform/packages/apps/Dialer/+/refs/heads/main/java/com/android/incallui/incall/impl/res/values-lt/strings.xml):
#   incall_label_mute – „Nutildyti“.
# - Abiejuose telefonuose nutildymo mygtuke – perbrauktas mikrofonas; paspaustas jis pakeičia spalvą. Pamoka mygtuką
#   apibūdina ženklu, užrašo necituoja.
# Paveikslėliai: nauji bežodžiai media/shared/callmute/screen.svg, mute.svg, unmute.svg.
id: 483-call-mute
status: published
order: 752
group: talk
reviewed: 2026-12-28
title: Pokalbio metu reikia ką nors pasakyti šalia esančiam žmogui? Nutildykite mikrofoną
summary: Kalbate telefonu ir reikia paklausti šalia esančio žmogaus ar sukosėti? Paspauskite mygtuką su perbrauktu mikrofonu – pašnekovas jūsų negirdės, o jūs jį girdėsite. Paspaudus dar kartą, jis vėl jus girdės.
minutes: 2
recipe: how-to
level: everyday
teaches: [call-mute]
skills: {call-mute: Nutildyti mikrofoną pokalbio metu}
platforms: [android, iphone]
short:
  - Pokalbio metu atitraukite telefoną nuo ausies – ekranas įsijungs.
  - Paspauskite mygtuką su perbrauktu mikrofonu – pašnekovas jūsų negirdės, o jūs jį girdėsite.
  - Norėdami vėl kalbėti, paspauskite tą patį mygtuką.
  - Delnu uždengtas telefonas balsą vis tiek perduoda.
steps:
  - title: Kada to reikia?
    kind: read
    text: |
      Kalbate su banku ar gydytojo registratūra ir reikia ko nors paklausti šalia esančio žmogaus. Nutildykite mikrofoną (1): pašnekovas jūsų negirdės, o jūs jį girdėsite.
    image:
      src: media/shared/callmute/screen.svg
      alt: 'Telefono pokalbio ekranas: viršuje apvali nuotrauka, apačioje šeši apvalūs mygtukai ir raudonas mygtukas. 1 – apibrėžtas mygtukas su perbrauktu mikrofonu.'
  - title: Ką darote?
    kind: read
    text: |
      Registratūros darbuotoja klausia, kada galite atvykti. Reikia pasitarti su šalia esančiu šeimos nariu. Ką darote?
    compare:
      - text: Uždengiu telefoną delnu ir klausiu
        why: Ne. Pro delną pašnekovas vis tiek girdi, ką sakote.
        good: false
      - text: Nutildau mikrofoną
        why: Tinka. Pasitarkite, tada vėl įjunkite mikrofoną.
        good: true
  - title: Nutildykite mikrofoną
    kind: do
    away: true
    text: Pokalbio metu atitraukite telefoną nuo ausies – ekranas įsijungs. Paspauskite mygtuką su perbrauktu mikrofonu (1). Jis pakeis spalvą (2) – pašnekovas jūsų nebegirdi.
    image:
      src: media/shared/callmute/mute.svg
      alt: 'Du telefono pokalbio ekranai, tarp jų rodyklė. 1 – kairėje apibrėžtas tamsus mygtukas su perbrauktu mikrofonu. 2 – dešinėje tas pats mygtukas, jau baltas, apibrėžtas.'
    tip: Spauskite trumpai. Ilgiau palaikius, „iPhone“ telefone skambutis sulaikomas.
  - title: Vėl įjunkite mikrofoną
    kind: do
    away: true
    text: Kai norėsite vėl kalbėti, paspauskite tą patį mygtuką (1). Jo spalva vėl pasikeis (2) – pašnekovas jus girdi.
    image:
      src: media/shared/callmute/unmute.svg
      alt: 'Du telefono pokalbio ekranai, tarp jų rodyklė. 1 – kairėje apibrėžtas baltas mygtukas su perbrauktu mikrofonu. 2 – dešinėje tas pats mygtukas, vėl tamsus, apibrėžtas.'
    tip: Pašnekovas sako, kad jūsų negirdi? Pažiūrėkite, ar mikrofonas neliko nutildytas.
---
Pašnekovą girdite per tyliai? Padės pamoka [„Prastai girdite pašnekovą? Pagarsinkite“](lesson:59-call-sound).
