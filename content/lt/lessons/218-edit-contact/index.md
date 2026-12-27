---
# Įrenginio pamoka: išsaugoto kontakto numeris pakeičiamas nauju, vardas lieka. Ne mokinio tekstas. 42 pamoka
# (numerio išsaugojimas) – kaimynė.
# Kodėl ši pamoka: draugas, meistras ar registratūra pakeičia numerį; naujas kontaktas šalia seno palieka du
# vienodus vardus, o senuoju numeriu skambinama toliau.
# Faktai (skaityta 2026-12-26):
# - „Android“ („Google“ „Kontaktai“): „Atidarykite Kontaktų programą“, „Palieskite kontaktą, kurį norite redaguoti“,
#   „Viršuje dešinėje palieskite „Redaguoti“ [pieštukas]“, „Palieskite Išsaugoti“
#   (https://support.google.com/contacts/answer/7280886?hl=lt&co=GENIE.Platform%3DAndroid).
# - „Samsung“: „Atverkite programą Adresatai ir pasirinkite norimą adresatą“, „Palieskite Redaguoti“, „Palieskite
#   Išsaugoti“ (https://www.samsung.com/lt/support/mobile-devices/kaip-nustatyti-samsung-telefone-saugoma-garso-faila-kaip-skambejimo-garsa,
#   atnaujinta 2022-12-14). Vietos – iš angliškų „Samsung“ puslapių: „Edit“ ir „Save“ ekrano apačioje
#   (https://www.samsung.com/us/support/answer/ANS00080368). Todėl unverified:.
# - „iPhone“: „Atidarykite „iPhone“ programą „Adresatai““, kontaktas, tada „Redaguoti“, baigus – mygtukas „Atlikta“,
#   kurį „iOS 26“ vadove rodo ženklas (https://support.apple.com/lt-lt/guide/iphone/iph89a9c71d8/ios). Žodžiai
#   „Redaguoti“, „Atlikta“, „Adresatai“ – applelocalization.com, iOS 26.7.1, ContactsUI.framework ir MobilePhone.app.
#   „iOS 26“ vietoj „Done“ rodo varnelę (https://tidbits.com/2025/11/17/how-to-set-contact-avatars-and-posters-on-the-iphone/);
#   senesni „iPhone“ – žodį „Atlikta“ (tip).
# - Sukčiai: žinutė iš nežinomo numerio „čia aš, pasikeičiau numerį“, netrukus prašoma pinigų; patikrinkite
#   paskambinę turimu senuoju numeriu (https://www.lb.lt/lt/kiti-sukciavimo-budai, 2024-10-28;
#   https://consumerprotection.wa.gov.au/announcements/hi-mum-bye-money-the-scam-pulls-parents-heart-strings).
# - Numeriai išgalvoti (+000 600 …), kaip 101 pamokoje; pokalbis išgalvotas.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/editcontact/).
id: 218-edit-contact
status: published
order: 488
group: device
reviewed: 2026-12-26
unverified: "„Samsung“ mygtukų „Redaguoti“ ir „Išsaugoti“ bei „iPhone“ varnelės lietuviškame telefone niekas nematė"
title: Pakeiskite išsaugotą numerį
summary: Draugas ar meistras pakeitė numerį? Pakeiskite jį kontakte – vardas liks, o skambinsite naujuoju numeriu.
minutes: 3
recipe: how-to
level: everyday
teaches: [edit-contact]
uses: [save-contact, type-text]
skills: {edit-contact: Pakeisti išsaugoto kontakto numerį}
platforms: [android, iphone]
short:
  - Atidarykite programėlę **Kontaktai** („Samsung“ ir „iPhone“ telefonuose – **Adresatai**) ir paspauskite vardą žmogaus, kurio numeris pasikeitė.
  - Paspauskite pieštuką arba **Redaguoti**.
  - Ištrinkite senąjį numerį, įrašykite naująjį ir paspauskite **Išsaugoti** („iPhone“ telefone – varnelę).
  - Gavote žinutę „čia mano naujas numeris“? Prieš keisdami paskambinkite senuoju numeriu.
steps:
  - title: Kam to reikia
    kind: read
    text: Pakeitus numerį kontakte, vardas liks, o skambinsite naujuoju numeriu. Žinutė „čia mano naujas numeris“, po kurios netrukus prašoma pinigų, – žinomas sukčių triukas. Todėl prieš keisdami paskambinkite senuoju numeriu arba paklauskite susitikę.
    example:
      call:
        - them: 'Labas, čia Rasa. Nuo rytojaus turėsiu naują numerį. Užsirašyk: +000 600 00000.'
        - me: Gerai, pakeisiu tavo numerį kontaktuose.
  - title: Atidarykite kontaktą
    kind: do
    only: [android]
    away: true
    text: Programėlėje „Kontaktai“ paspauskite žmogaus vardą (1), tada pieštuką (2). „Samsung“ telefone paspauskite „Redaguoti“ apačioje.
    image:
      src: media/shared/editcontact/open-android.svg
      alt: 'Du „Android“ telefonai. 1 – kontaktų sąraše apibrėžta pirmoji eilutė. 2 – atsidariusio kontakto viršuje dešinėje apibrėžtas pieštukas.'
      marked: [pieštuką]
    tip: Programėlės nerandate? Pradžios ekrane braukite aukštyn ir parašykite „Kontaktai“ arba „Adresatai“.
  - title: Atidarykite kontaktą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Adresatai“. Paspauskite vardą žmogaus, kurio numeris pasikeitė (1), tada **Redaguoti** viršuje dešinėje (2).
    image:
      src: media/shared/editcontact/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – kontaktų sąraše apibrėžta pirmoji eilutė. 2 – atsidariusio kontakto viršuje dešinėje apibrėžtas mygtukas su žodžiu.'
      marked: [Redaguoti]
    tip: Programėlės nerandate? Pradžios ekrane braukite žemyn ir parašykite „Adresatai“.
  - title: Įrašykite naują numerį
    kind: do
    only: [android]
    away: true
    text: Paspauskite numerį (1), ištrinkite jį rodykle su kryželiu (2) ir įrašykite naują. Tada paspauskite **Išsaugoti** (3), „Samsung“ telefone – apačioje.
    image:
      src: media/shared/editcontact/number-android.svg
      alt: 'Du „Android“ telefonai su taisomu kontaktu. 1 – apibrėžtas laukelis su numeriu. 2 – klaviatūroje apibrėžta rodyklė su kryželiu. 3 – įrašius naują numerį, apibrėžtas mėlynas mygtukas viršuje dešinėje.'
      marked: [Išsaugoti, rodykle su kryželiu]
    tip: Prieš išsaugodami palyginkite skaitmenis su gautais. Viena klaida – ir skambinsite svetimam.
  - title: Įrašykite naują numerį
    kind: do
    only: [iphone]
    away: true
    text: |
      Paspauskite telefono numerį (1). Ištrinkite jį rodykle su kryželiu (2) ir įrašykite naująjį. Tada paspauskite varnelę viršuje dešinėje (3).
    image:
      src: media/shared/editcontact/number-iphone.svg
      alt: 'Du „iPhone“ telefonai su taisomu kontaktu. 1 – apibrėžtas numeris. 2 – klaviatūroje apibrėžta rodyklė su kryželiu. 3 – įrašius naują numerį, apibrėžta mėlyna varnelė viršuje dešinėje.'
      marked: [varnelę, rodykle su kryželiu]
    tip: Vietoj varnelės matote žodį **Atlikta**? Paspauskite jį. Prieš tai palyginkite skaitmenis su gautais.
---
Kai žmogus skambins iš naujojo numerio, telefonas rodys jo vardą. Senojo numerio kontakte nebelieka.
