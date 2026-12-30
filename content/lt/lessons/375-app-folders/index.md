---
# Įrenginio pamoka: programėles pradžios ekrane sudėti į aplankus. Ne mokinio tekstas.
# Kodėl ši pamoka: keli ekranai piktogramų, o kasdien reikia vos kelių; bankai, nuotraukos ir žaidimai aplankuose –
#   ekrane tvarka, ir nieko nereikia trinti.
# Faktai (skaityta 2026-12-28):
# - „Android“ pagalba lietuviškai (https://support.google.com/android/answer/9450271?hl=lt): palaikyti programą,
#   nuvilkti ant kitos programos, pakelti pirštą; daugiau elementų vilkti ant grupės; pavadinimui – paliesti grupę,
#   tada siūlomą aplanko pavadinimą, arba įvesti savo; nuvilkus programą į „Pašalinti“, ji pašalinama.
# - „Apple“ naudotojo vadovas lietuviškai (https://support.apple.com/lt-lt/guide/iphone/iph822ece7dd/ios): laikyti
#   nuspaudus pradžios ekrano foną, kol programos ims judėti; užvilkti programą ant kitos; kitas vilkti į aplanką;
#   pervardyti – palaikyti aplanką, „Pervardyti“, įvesti pavadinimą; baigus – „Atlikta“.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/folders/.
# Šalia: 52 (svetainė pradžios ekrane), 33 (vietos atlaisvinimas), 34 (programėlės).
id: 375-app-folders
status: published
order: 644
group: device
reviewed: 2026-12-28
title: Ekrane per daug programėlių? Sudėkite jas į aplankus
summary: Bankai – viename aplanke, nuotraukos – kitame. Kasdien naudojamas programėles rasite greičiau, o ištrinti nieko nereikės.
minutes: 3
recipe: how-to
level: everyday
teaches: [app-folders]
skills: {app-folders: Sudėti programėles į aplankus}
platforms: [android, iphone]
short:
  - Palaikykite pirštą ant programėlės ir nuvilkite ją ant kitos – atsiras aplankas.
  - „iPhone“ telefone pirma palaikykite pirštą ant tuščios ekrano vietos, kol programėlės ims judėti.
  - Kitas panašias programėles vilkite ant to paties aplanko.
  - Aplanką pavadinkite, pavyzdžiui, „Bankai“.
steps:
  - title: Kaip sutvarkyti ekraną?
    kind: read
    text: Ekrane – kelios dešimtys piktogramų, o kasdien reikia vos kelių. Ką darote?
    compare:
      - text: Ištrinu programėles, kurių nepažįstu
        why: Rizikinga. Galite ištrinti ir tai, ko reikia, pavyzdžiui, banko programėlę.
        good: false
      - text: Sudedu panašias programėles į aplankus
        why: Tinka. Niekas nedingsta, o ekrane – tvarka.
        good: true
  - title: Sukurkite aplanką
    kind: do
    only: [android]
    away: true
    text: Palaikykite pirštą ant programėlės (1) ir nuvilkite ją ant kitos programėlės (2). Atitraukite pirštą – atsiras aplankas.
    image:
      src: media/shared/folders/drag-android.svg
      alt: '„Android“ pradžios ekranas su spalvotomis programėlėmis. 1 – apibrėžta pakelta programėlė, nuo jos rodyklė eina į kitą. 2 – apibrėžta programėlė, ant kurios ji nuvelkama.'
    tip: Ekrano viršuje atsirado „Pašalinti“? Ten programėlės nevilkite – vilkite ją ant kitos programėlės.
  - title: Sukurkite aplanką
    kind: do
    only: [iphone]
    away: true
    text: Palaikykite pirštą ant tuščios ekrano vietos, kol programėlės ims judėti. Tada nuvilkite programėlę (1) ant kitos (2).
    image:
      src: media/shared/folders/drag-iphone.svg
      alt: '„iPhone“ pradžios ekranas, prie programėlių – minuso ženklai. 1 – apibrėžta pakelta programėlė, nuo jos rodyklė eina į kitą. 2 – apibrėžta programėlė, ant kurios ji nuvelkama.'
    tip: Minuso ženklo prie programėlės nespauskite – jis siūlo programėlę pašalinti.
  - title: Pridėkite daugiau programėlių
    kind: do
    away: true
    text: Kitas panašias programėles vilkite ant aplanko (1) – jos atsidurs viduje.
    image:
      src: media/shared/folders/add.svg
      alt: 'Pradžios ekranas su aplanku, kuriame dvi mažos programėlės. Nuo pakeltos programėlės rodyklė eina į aplanką. 1 – apibrėžtas aplankas.'
    tip: Programėlę iš aplanko išimsite lygiai taip – palaikykite ant jos pirštą ir ištraukite į pradžios ekraną.
  - title: Pavadinkite aplanką
    kind: do
    only: [android]
    away: true
    text: Paspauskite aplanką (1), tada pavadinimo laukelį viršuje (2). Pasirinkite siūlomą pavadinimą arba parašykite savo, pavyzdžiui, „Bankai“.
    image:
      src: media/shared/folders/name-android.svg
      alt: 'Du „Android“ telefonai. 1 – kairiajame apibrėžtas aplankas. 2 – dešiniajame, atsidariusio aplanko viršuje, apibrėžtas pavadinimo laukelis.'
  - title: Pavadinkite aplanką
    kind: do
    only: [iphone]
    away: true
    text: Palaikykite pirštą ant aplanko ir paspauskite **Pervardyti** (1). Parašykite pavadinimą, pavyzdžiui, „Bankai“. Baigę paspauskite **Atlikta** (2).
    image:
      src: media/shared/folders/name-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – kairiajame, meniu po aplanku, apibrėžta pirmoji eilutė su pieštuku. 2 – dešiniajame, viršuje dešinėje, apibrėžtas baltas mygtukas.'
      marked: [Pervardyti, Atlikta]
---
Dažnai lankomą svetainę galite padėti šalia programėlių, kaip rodo pamoka [„Svetainė pradžios ekrane“](lesson:52-home-screen).
