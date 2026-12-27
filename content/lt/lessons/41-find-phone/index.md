---
# Pirmųjų žingsnių pamoka: įsitikinti, kad pamestą telefoną bus galima rasti. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „Android“: „Nustatymų programa → Sauga → Find Hub“, parinktis „Leisti nustatyti įrenginio vietą“; vietovė –
#   „Naudoti vietovę“; ieškoti – android.com/find (https://support.google.com/android/answer/3265955?hl=lt).
#   Angliškame puslapyje kelias jau „Security & privacy > Lost device protection > Find Hub“, todėl tekstas
#   veda per nustatymų paiešką, o ne per meniu. Pavadinimas „Find Hub“ lietuviškame puslapyje neverstas.
# - „iPhone“ (iOS 26, lietuviškas vadovas): „Nustatymai“ > [jūsų vardas] > „Lokatorius“, „Palieskite „iPhone“
#   lokatorius“, tada įjunkite „iPhone“ lokatorius““ (https://support.apple.com/lt-lt/guide/iphone/iph9a847efc7/ios,
#   skaityta 2026-12-25). Ieškoti – icloud.com/find.
# - Patikrinti tikru „Samsung“ ir „Pixel“ telefonu: ar paieška „Find Hub“ randa eilutę ir kaip vadinasi jungiklis.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/findphone/*.svg).
id: 41-find-phone
status: published
order: 119
group: device
reviewed: 2026-12-25
title: Pasiruoškite rasti pamestą telefoną
summary: Pametus telefoną, jį galima pamatyti žemėlapyje ir priversti suskambėti. Bet tik jei paieška įjungta iš anksto.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-phone]
skills: {find-phone: Pasiruošti rasti pamestą telefoną}
platforms: [android, iphone]
short:
  - Pamestą telefoną rasite, tik jei paieška jame įjungta iš anksto.
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite didinamąjį stiklą, parašykite „Find Hub“ ir įjunkite jungiklį „Leisti nustatyti įrenginio vietą“.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite savo vardą, **Lokatorius**, tada įjunkite jungiklį **„iPhone“ lokatorius**.
  - Pametę telefoną, kitu telefonu ar kompiuteriu atidarykite [android.com/find](https://www.android.com/find) arba [icloud.com/find](https://www.icloud.com/find).
steps:
  - title: Kam to reikia
    kind: read
    text: Pamestą telefoną galima pamatyti žemėlapyje kitu telefonu ar kompiuteriu ir priversti jį suskambėti. Bet tik jei paieška įjungta iš anksto. Patikrinkite dabar.
    image:
      src: media/shared/findphone/findphone-idea.svg
      alt: 'Nešiojamasis kompiuteris rodo žemėlapį su mėlynu vietos ženklu. Šalia – telefonas su tuo pačiu ženklu.'
  - title: Raskite „Find Hub“
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite didinamąjį stiklą (1). Parašykite „Find Hub“ ir paspauskite pirmąją eilutę (2).
    image:
      src: media/shared/findphone/findphone-find-android.svg
      alt: 'Du telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su vietos ženklu.'
      marked: [didinamąjį stiklą]
      unmarked: {Nustatymai: earlier}
    tip: Paieška nieko nerado? „Samsung“ telefone programėlėje **Nustatymai** paspauskite **Google**, **Visos paslaugos** ir **Find Hub**. Kituose telefonuose parašykite „pamest“ arba „rasti“.
  - title: Įjunkite telefono paiešką
    kind: do
    only: [android]
    away: true
    text: Jungiklis „Leisti nustatyti įrenginio vietą“ (1) turi būti įjungtas. Išjungtas? Paspauskite jį.
    image:
      src: media/shared/findphone/findphone-on-android.svg
      alt: 'Telefonas su dideliu vietos ženklu viršuje. 1 – po juo apibrėžtas įjungtas žalias jungiklis.'
    tip: Telefonas prašo prisijungti prie „Google“ paskyros? Prisijunkite – be paskyros telefono rasti nepavyks. Dar patikrinkite, ar įjungta **Vietovė**.
  - title: Atidarykite skiltį „Lokatorius“
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Viršuje paspauskite savo vardą (1), tada **Lokatorius** (2).
    image:
      src: media/shared/findphone/findphone-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų viršuje apibrėžta eilutė su apvalia nuotrauka ir vardu. 2 – kitame ekrane apibrėžta eilutė su radaro ženklu.'
      marked: [Lokatorius]
      unmarked: {Nustatymai: earlier}
    tip: Viršuje vardo nėra, tik „Prisijungti“? Telefonas neprisijungęs prie „Apple“ paskyros. Prisijunkite – be jos telefono rasti nepavyks.
  - title: Įjunkite telefono paiešką
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite **„iPhone“ lokatorius** (1), planšetėje – eilutę su žodžiu „iPad“. Jungiklis viršuje (2) turi būti įjungtas. Išjungtas? Paspauskite jį.
    image:
      src: media/shared/findphone/findphone-on-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – eilutė su telefono ženklu apibrėžta. 2 – kitame ekrane apibrėžtas viršutinis žalias jungiklis.'
      marked: ["„iPhone“ lokatorius"]
    tip: „Lokatorius“ tinklas ir „Siųsti paskutinę vietą“ padeda rasti telefoną, net kai jis išsikrovęs. Palikite juos įjungtus.
  - title: Kaip rasti pametus
    kind: read
    only: [android]
    text: Pametę telefoną, kitu telefonu ar kompiuteriu atidarykite [android.com/find](https://www.android.com/find). Prisijunkite prie tos pačios „Google“ paskyros, kuri yra telefone. Telefoną pamatysite žemėlapyje ir galėsite priversti jį suskambėti. Svetainės adresą užsirašykite.
    image:
      src: media/shared/findphone/findphone-later-android.svg
      alt: 'Nešiojamasis kompiuteris rodo žemėlapį su mėlynu vietos ženklu. Šalia – „Android“ telefonas su tuo pačiu ženklu.'
  - title: Kaip rasti pametus
    kind: read
    only: [iphone]
    text: Pametę telefoną, kitu telefonu ar kompiuteriu atidarykite [icloud.com/find](https://www.icloud.com/find). Prisijunkite prie tos pačios „Apple“ paskyros, kuri yra telefone. Telefoną pamatysite žemėlapyje ir galėsite priversti jį suskambėti. Svetainės adresą užsirašykite.
    image:
      src: media/shared/findphone/findphone-later-iphone.svg
      alt: 'Nešiojamasis kompiuteris rodo žemėlapį su mėlynu vietos ženklu. Šalia – „iPhone“ su tuo pačiu ženklu.'
---
Telefonas suskambės visu garsu net tada, kai jo garsas išjungtas.
