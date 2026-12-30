---
# Įrenginio pamoka: nusiųsti kam nors telefono numerį iš kontaktų. Ne mokinio tekstas.
# Kodėl: „atsiųsk meistro numerį“ prašoma kasdien; skaitant skaičius balsu lengva suklysti, o atsiųstas
# kontaktas gavėjo telefone išsaugomas be klaidų. 42 pamoka (išsaugoti numerį su vardu) – kaimynė.
# Faktai (skaityta 2026-12-26):
# - „iPhone“ („Apple“ vadovas „Add and use contact information“, https://support.apple.com/guide/iphone/iph3e0ca2db/ios):
#   atidaryti adresatą › „Share Contact“, pasirinkti, kuriuos laukus siųsti, „Done“, tada būdą (Messages ir kt.).
#   Lietuviškai „Apple“ kontaktą vadina „adresatu“ (docs/ui-labels.md), todėl „Bendrinti adresatą“ – numanomas, nematytas
#   žodis; „Atlikta“ – patikrintas (https://support.apple.com/lt-lt/guide/iphone/iph3e0ca2db/ios, 42 pamoka);
#   programa „Žinutės“ (https://support.apple.com/lt-lt/guide/iphone/iph3d039b67/ios).
# - „Android“ („Google“ kontaktai): kontaktas › trys taškai › „Share“ („Google Contacts“ pagalba
#   https://support.google.com/contacts/answer/17214226; https://androidauthority.com/how-to-share-google-contacts-3307349).
#   Lietuviškai „Bendrinti kontaktą“ (https://support.google.com/contacts/answer/30970?hl=lt&co=GENIE.Platform%3DAndroid),
#   tikrame ekrane nematytas.
# - „Samsung“ (https://www.samsung.com/us/support/answer/ANS00080368): kontaktas › „Share“ (apačioje) ›
#   „vCard file (VCF)“ arba „Text“ › „Done“. „Text“ (tekstas) atsidaro ir sename telefone; lietuviški žodžiai nematyti.
#   Programėlė lietuviškai – „Adresatai“ (https://www.samsung.com/lt/support/mobile-devices/kaip-sukurti-adresatu-atsargine-kopija-ir-atkurti-adresatus-samsung-ismaniajame-telefone/).
# - Mandagumas: svetimą numerį perduoti tik paklausus to žmogaus; kortelėje gali būti adresas ir gimtadienis,
#   todėl siunčiamas tik numeris.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/contacts/share-*.svg).
id: 193-share-contact
status: published
order: 446
group: talk
reviewed: 2026-12-26
unverified: "„iPhone“ žodžiai („Bendrinti adresatą“, „Atlikta“, „Žinutės“), „Google“ kontaktų „Bendrinti kontaktą“ ir „Samsung“ programėlė „Adresatai“ – iš pagalbos lietuviškai, tikrame telefone nematyti; „Samsung“ mygtukų „Bendrinti“ ir „Tekstas“ lietuviškai niekas nematė"
title: Nusiųskite numerį iš savo kontaktų
summary: Kas nors prašo meistro ar gydytojo numerio? Nusiųskite jį kaip kontaktą – nereikės diktuoti skaitmenų ir neįsivels klaidų.
minutes: 3
recipe: how-to
level: everyday
teaches: [share-contact]
uses: [save-contact]
skills: {share-contact: Nusiųsti telefono numerį iš kontaktų}
platforms: [android, iphone]
short:
  - Numerį siųskite kaip kontaktą. Gavėjas jį išsaugos vienu paspaudimu, be klaidų.
  - „Android“ telefone kontaktų sąraše paspauskite reikiamo žmogaus vardą, tada tris taškus ir **Bendrinti kontaktą**.
  - „iPhone“ telefone adresatų sąraše paspauskite reikiamo žmogaus vardą, tada **Bendrinti adresatą**, palikite pažymėtą tik numerį ir paspauskite **Atlikta**.
  - Pasirinkite programėlę ir gavėją. Svetimą numerį siųskite tik paklausę to žmogaus.
steps:
  - title: Kam to reikia
    kind: read
    text: Diktuojant skaitmenis lengva suklysti. Nusiųskite numerį kaip kontaktą – gavėjas jį išsaugos vienu paspaudimu. Privatų numerį siųskite tik paklausę jo savininko.
    example:
      got:
        from: Brolis
        text: Atsiųsk to santechniko numerį, pas mus **bėga vamzdis**.
  - title: Atidarykite kontaktą
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Atidarykite programėlę „Kontaktai“ („Samsung“ telefone – „Adresatai“) arba „Telefonas“ ir jos kontaktų sąrašą. Paspauskite vardą žmogaus, kurio numerį siųsite (1), tada tris taškus viršuje dešinėje (2).

      „Samsung“ telefone trijų taškų nereikia – „Bendrinti“ yra ekrano apačioje.
    image:
      src: media/shared/contacts/share-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – kontaktų sąraše apibrėžta pirmoji eilutė. 2 – atsidariusio kontakto viršuje dešinėje apibrėžti trys taškai.'
      marked: [tris taškus]
    tip: Žmogaus nerandate? Viršuje paieškoje įrašykite vardą.
  - title: Nusiųskite
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: |
      Paspauskite **Bendrinti kontaktą** (1). Pasirinkite, kuo siųsti, pavyzdžiui, žinutes (2), tada gavėją, ir išsiųskite.

      „Samsung“ telefone rinkitės „Tekstas“, ne failą – tekstą parodys ir senas telefonas. Pažymėkite numerį ir paspauskite „Atlikta“.
    image:
      src: media/shared/contacts/share-send-android.svg
      alt: 'Du „Android“ telefonai. 1 – meniu apibrėžta antroji eilutė. 2 – apačioje iškilusiame lange apibrėžtas žalias žinučių ženklas.'
      marked: [Bendrinti kontaktą]
    tip: Reikiamos programėlės nematote? Perbraukite programėlių eilę į kairę.
  - title: Atidarykite kontaktą
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Programėlėje **Telefonas** atidarykite adresatų sąrašą. Paspauskite vardą žmogaus, kurio numerį siųsite (1). Slinkite žemyn ir paspauskite mėlyną užrašą **Bendrinti adresatą** (2).
    image:
      src: media/shared/contacts/share-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – adresatų sąraše apibrėžta viršutinė eilutė. 2 – atsidariusio puslapio apačioje apibrėžta vidurinė mėlyna eilutė.'
      marked: [Bendrinti adresatą]
      unmarked: {Telefonas: earlier}
    tip: Adresatų sąrašo nematote? Programėlės **Telefonas** apačioje paspauskite žmogaus ženklą.
  - title: Palikite tik numerį ir nusiųskite
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Palikite pažymėtą tik telefono numerį (1) – adresas ar gimtadienis gavėjui nereikalingi. Paspauskite **Atlikta** (2), tada **Žinutės** (3), pasirinkite gavėją ir išsiųskite.
    image:
      src: media/shared/contacts/share-send-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pažymėta tik pirmoji eilutė. 2 – viršuje dešinėje apibrėžtas mėlynas mygtukas. 3 – apačioje iškilusiame lange apibrėžtas žalias žinučių ženklas.'
      marked: [Atlikta, Žinutės]
    tip: Telefonas nepasiūlė pasirinkti laukelių ir iškart parodė programėles? Tada išsiųsite visą kortelę – tinka ir taip.
---
Gavėjas paspaus atsiųstą kontaktą ir jį [išsaugos](lesson:42-save-contact). Svetimą numerį perduokite tik paklausę to žmogaus: ne kiekvienas nori, kad jam skambintų nepažįstami.
