---
# Naršyklės pamoka: kompiuterio „Chrome“ parodo puslapio QR kodą, o telefono kamera jį nuskaito – tas pats puslapis
#   atsidaro telefone. Ne mokinio tekstas.
# Kodėl ši pamoka: receptą, formą ar adresą randame kompiuteryje, o jo reikia virtuvėje, parduotuvėje ar kelyje.
#   Kodas perkelia puslapį be laido, be prisijungimo ir be adreso perrašinėjimo.
#   Kaimynės: 44 (QR kodo nuskaitymas), 258 („WhatsApp“ kompiuteryje), 182 (skirtukai).
# Faktai (skaityta 2026-12-28):
# - „Chromium“ eilutės (chrome/app/generated_resources.grd, šaka main) ir jų lietuviški vertimai
#   (chrome/app/resources/generated_resources_lt.xtb, rasti pagal angliškų pranešimų ID): puslapio meniu
#   IDS_CONTEXT_MENU_GENERATE_QR_CODE_PAGE „Sukurti šio puslapio QR kodą“ („Mac“ variantas verčiamas taip pat);
#   lango pavadinimas IDS_BROWSER_SHARING_QR_CODE_DIALOG_TITLE „Nuskaitykite QR kodą“; mygtukai „Atsisiųsti“ ir
#   „Kopijuoti“; programos meniu IDS_CAST_SAVE_AND_SHARE_MENU „Perdavimas, išsaugojimas ir bendrinimas“, jame
#   IDS_APP_MENU_CREATE_QR_CODE „Sukurti QR kodą“.
# - Lango patarimas (IDS_BROWSER_SHARING_QR_CODE_DIALOG_TOOLTIP): kodą nuskaito telefono QR skaitytuvas arba kai kurios
#   fotoaparato programos. Kodas laiko tik puslapio adresą (ribotą simbolių skaičių), todėl prisijungimas prie
#   paskyros į telefoną nepereina.
# Paveikslėliai – piešiniai be žodžių (media/shared/pageqr/).
id: 496-page-qr
status: published
order: 765
group: internet
reviewed: 2026-12-28
title: Puslapio reikia telefone? Parodykite jo QR kodą
summary: Receptą ar formą radote kompiuteryje, o reikės telefone? „Chrome“ parodys puslapio QR kodą, o telefono kamera atidarys tą patį puslapį.
minutes: 2
recipe: how-to
level: everyday
teaches: [page-qr]
uses: [scan-qr]
skills: {page-qr: Perkelti puslapį iš kompiuterio į telefoną}
platforms: [windows, mac, chromebook]
short:
  - Kompiuteryje dešiniuoju pelės mygtuku spustelėkite tuščią puslapio vietą.
  - Meniu pasirinkite „Sukurti šio puslapio QR kodą“ – atsiras kvadratinis kodas.
  - Telefono kamerą nukreipkite į kodą ir paspauskite pasirodžiusią nuorodą.
  - Tas pats puslapis atsidarys telefone. Prie paskyros ten reikės prisijungti atskirai.
steps:
  - title: Sukurkite kodą
    kind: do
    away: browser
    text: Pabandykite sukurti šio puslapio kodą. Dešiniuoju pelės mygtuku spustelėkite tuščią puslapio vietą (1). Meniu spustelėkite **Sukurti šio puslapio QR kodą** (2).
    image:
      src: media/shared/pageqr/menu.svg
      alt: 'Kompiuteryje – naršyklė su receptu. 1 – apibrėžta tuščia puslapio vieta, šalia jos – meniu. 2 – meniu apibrėžta eilutė.'
      marked: [Sukurti šio puslapio QR kodą]
    tip: Naudojatės jutikliniu pultu? Vietoj dešiniojo mygtuko paspauskite pultą dviem pirštais vienu metu.
  - title: Nuskaitykite telefonu
    kind: do
    away: true
    text: Atsiras langas su kodu (1). Telefone atidarykite kamerą ir nukreipkite ją į kodą. Paspauskite nuorodą, kuri pasirodys (2).
    image:
      src: media/shared/pageqr/scan.svg
      alt: 'Nešiojamasis kompiuteris, ekrane – langas su kvadratiniu kodu (1). Priekyje – telefonas: kamera rodo kodą, po juo apibrėžta nuoroda (2).'
    tip: Nuorodos nėra? Patraukite telefoną toliau nuo ekrano, kad kamera matytų visą kodą.
  - title: Puslapis telefone
    kind: read
    text: Telefone atsidarė tas pats puslapis (1). Kompiuteryje langą su kodu uždarykite kryželiu (2). Puslapyje reikia prisijungti? Telefone prisijunkite patys – kodas perduoda tik adresą.
    image:
      src: media/shared/pageqr/done.svg
      alt: 'Telefone atidarytas tas pats receptas (1). Šalia – nešiojamasis kompiuteris, 2 – lango su kodu kampe apibrėžtas kryželis.'
---
Spustelėti dešiniuoju pelės mygtuku nepatogu? Viršuje dešinėje spustelėkite tris taškus, tada **Perdavimas, išsaugojimas ir bendrinimas**, o po to **Sukurti QR kodą**.

Telefonas kodo neperskaito? Daugiau patarimų rasite [QR kodo pamokoje](lesson:44-scan-qr).
