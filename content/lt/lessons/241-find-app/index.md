---
# Įrenginio pamoka: programėlė įdiegta, bet jos ženklo nerandate – telefono paieška ją suras. Ne mokinio tekstas.
# Kodėl ši pamoka: ženklai dingsta (kitas puslapis, aplankas, „iPhone“ – tik „Programų biblioteka“), o žmogus mano, kad
#   programėlės nebėra, ir diegia ją iš naujo. Kaimynės: 34 (įsidiegti programėlę), 138 (paieška kompiuteryje),
#   52 (svetainė pradžios ekrane).
# Faktai (skaityta 2026-12-27):
# - „Pixel“: „Kai kurias programas rasite pagrindiniuose ekranuose, o visas – skiltyje „Visos programos“.“ Perbraukus
#   aukštyn nuo apačios: „Paieškos juostoje įveskite programos, kurią norite atidaryti, pavadinimą.“
#   (https://support.google.com/pixelphone/answer/2781964?hl=lt). „Android“: „Perbraukite aukštyn iš ekrano apačios į
#   viršų. Jei matote parinktį „Visos programos“ … palieskite ją.“ (https://support.google.com/android/answer/9079646?hl=lt)
# - Į pradžios ekraną: „Touch and drag the app. You’ll find images of each Home screen. Slide the app to where you want
#   it.“ (https://support.google.com/android/answer/9450271). „Samsung“: programų ekrane palaikyti programą, kol atsiras
#   pradžios ekranas, arba nuvilkti ją prie ekrano viršaus ar apačios (https://www.samsung.com/us/support/answer/ANS10001362,
#   2026-05-04). Iš paieškos rezultatų „Samsung“ vilkti neleidžia (bendruomenės skundas), todėl žingsnis – iš sąrašo.
# - „iPhone“: „Pradžios ekrane bakstelėkite „Ieškoti“ arba braukite žemyn per pradžios ekraną ar užrakintą ekraną.“
#   „Atidarykite siūlomą programą ar svetainę: bakstelėkite programą ar svetainę.“
#   (https://support.apple.com/lt-lt/guide/iphone/iph3c511548/ios). „Programų biblioteka“: „perbraukite kairėn per visus
#   pradžios ekrano puslapius“; „Palaikykite nuspaudę programą, kol programų piktogramos pradės judėti“
#   (https://support.apple.com/lt-lt/guide/iphone/iph87abad19a/ios). Ženklą iš paieškos galima nuvilkti į pradžios ekraną
#   nuo iOS 15 (nerdschalk.com, 2021; tidbits.com, 2022-02-26).
# Pavyzdys – laikrodis: jis yra kiekviename telefone. Angliškame telefone jis vadinasi „Clock“ (kaip 138 pamokos patarimas).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/findapp/).
id: 241-find-app
status: published
order: 510
group: device
reviewed: 2026-12-27
unverified: "Tikrame telefone niekas nebandė: ar „Samsung“ programų sąraše paieškos juosta viršuje ir ar naujausiame „iPhone“ ženklą vis dar galima nuvilkti iš paieškos į pradžios ekraną"
title: Raskite programėlę per paiešką
summary: Programėlė įdiegta, bet jos piktogramos niekur nėra? Telefono paieška ją suras per kelias sekundes.
minutes: 3
recipe: how-to
level: start
teaches: [find-app]
uses: [type-text]
skills: {find-app: Rasti programėlę telefone per paiešką}
platforms: [android, iphone]
short:
  - „Android“ telefone grįžkite į pradžios ekraną, perbraukite aukštyn ir paspauskite paieškos juostą viršuje.
  - „iPhone“ telefone pradžios ekrano apačioje paspauskite „Ieškoti“.
  - Įrašykite programėlės pavadinimą ar kelias pirmąsias jo raides. Paspauskite rastą piktogramą.
  - Norite programėlę turėti čia pat? Palaikykite pirštą ant jos piktogramos ir nuvilkite ją į pradžios ekraną.
steps:
  - title: Kur dingo programėlė?
    kind: read
    text: |
      Programėlė įdiegta, bet jos piktogramos nematyti. Gal ji kitame pradžios ekrano puslapyje ar aplanke, o gal pradžios ekrane jos ir nebuvo.
    compare:
      - text: Įdiegti programėlę iš naujo
        why: Nereikia. Ji telefone yra, tik jos piktograma kitur.
        good: false
      - text: Paieškoti jos telefone
        why: Tinka. Paieška ras programėlę, kad ir kur būtų jos piktograma.
        good: true
  - title: Atidarykite paiešką
    kind: do
    only: [android]
    away: true
    text: Grįžkite į pradžios ekraną ir perbraukite aukštyn nuo jo apačios (1) – atsidarys visų programėlių sąrašas. Viršuje paspauskite paieškos juostą (2).
    image:
      src: media/shared/findapp/find-app-android.svg
      alt: 'Du „Android“ telefonai. 1 – pradžios ekrane rodyklė nuo apačios aukštyn. 2 – programėlių sąraše apibrėžta paieškos juosta viršuje.'
    tip: Matote užrašą „Visos programos“? Paspauskite jį.
  - title: Atidarykite paiešką
    kind: do
    only: [iphone]
    away: true
    text: Grįžkite į pradžios ekraną. Apačioje, virš programėlių juostos, paspauskite **Ieškoti** (1). Atsiras paieškos laukelis ir klaviatūra.
    image:
      src: media/shared/findapp/find-app-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pradžios ekrano apačioje, virš programėlių juostos, apibrėžtas mažas paieškos mygtukas. Šalia – paieškos ekranas su laukeliu virš klaviatūros.'
      marked: [Ieškoti]
    tip: Mygtuko „Ieškoti“ nėra? Perbraukite žemyn per pradžios ekrano vidurį.
  - title: Įrašykite pavadinimą
    kind: do
    only: [android]
    away: true
    text: 'Pabandykite rasti laikrodį: įrašykite „Laikrodis“ (1) ir paspauskite jo piktogramą (2). Kai ieškosite kitos programėlės, užteks kelių pirmųjų jos pavadinimo raidžių.'
    image:
      src: media/shared/findapp/find-app-android-type.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžta paieškos juosta su įrašytu žodžiu. 2 – po ja apibrėžta laikrodžio piktograma. Šalia – atsidaręs laikrodis.'
    tip: Paieška nieko nerado? Jei telefonas angliškas, rašykite „Clock“. Neranda ir jūsų programėlės? Gal ji ištrinta – tada vėl ją įsidiekite iš „Play“ parduotuvės.
  - title: Įrašykite pavadinimą
    kind: do
    only: [iphone]
    away: true
    text: 'Pabandykite rasti laikrodį: įrašykite „Laikrodis“ (1) ir paspauskite jo piktogramą viršuje (2). Kai ieškosite kitos programėlės, užteks kelių pirmųjų jos pavadinimo raidžių.'
    image:
      src: media/shared/findapp/find-app-iphone-type.svg
      alt: 'Du „iPhone“ telefonai. 1 – virš klaviatūros apibrėžtas paieškos laukelis su įrašytu žodžiu. 2 – ekrano viršuje apibrėžta laikrodžio piktograma. Šalia – atsidaręs laikrodis.'
    tip: Paieška nieko nerado? Jei telefonas angliškas, rašykite „Clock“. Neranda ir jūsų programėlės? Gal ji ištrinta – tada vėl ją įsidiekite iš „App Store“.
  - title: Nuvilkite ją į pradžios ekraną
    kind: do
    only: [android]
    away: true
    text: Kad kitą kartą programėlę rastumėte iš karto, vėl atidarykite programėlių sąrašą. Palaikykite pirštą ant jos piktogramos (1) ir vilkite, kol atsiras pradžios ekranas. Padėkite piktogramą laisvoje vietoje (2).
    image:
      src: media/shared/findapp/find-app-drag-android.svg
      alt: 'Du „Android“ telefonai. 1 – programėlių sąraše apibrėžta laikrodžio piktograma, ant jos pirštas, nuo jos – taškuota rodyklė. 2 – pradžios ekrane laisvoje vietoje apibrėžta laikrodžio piktograma.'
    tip: Atsirado meniu? Nekeldami piršto, vilkite toliau. Pradžios ekranas neatsiranda? Vilkite piktogramą prie ekrano viršaus ar apačios.
  - title: Nuvilkite ją į pradžios ekraną
    kind: do
    only: [iphone]
    away: true
    text: Kad kitą kartą programėlę rastumėte iš karto, vėl suraskite ją per paiešką. Palaikykite pirštą ant jos piktogramos (1) ir vilkite – paieška užsidarys. Padėkite piktogramą laisvoje pradžios ekrano vietoje (2).
    image:
      src: media/shared/findapp/find-app-drag-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – paieškos ekrano viršuje apibrėžta laikrodžio piktograma, ant jos pirštas, nuo jos – taškuota rodyklė. 2 – pradžios ekrane laisvoje vietoje apibrėžta laikrodžio piktograma.'
    tip: Nepavyksta? Perbraukite kairėn per visus pradžios ekrano puslapius – atsidarys „Programų biblioteka“. Ten palaikykite pirštą ant programėlės, kol ji persikels į pradžios ekraną.
---
Paieška programėlės neranda? Greičiausiai ji ištrinta. Kaip ją vėl įsidiegti, rodo pamoka [„Įsidiekite programėlę“](lesson:34-install-app).

Kompiuteryje programas ir failus taip pat rasite per paiešką. Kaip tai padaryti, rodo pamoka [„Raskite failą ar programą per paiešką“](lesson:138-search-computer).
