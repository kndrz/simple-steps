---
# Kasdienė pamoka: senas el. laiškas randamas paieška („Gmail“). Ne mokinio tekstas.
# Faktai patikrinti 2026-12-26 („Gmail“ pagalba lietuviškai, https://support.google.com/mail/answer/6593?hl=lt):
# - „Android“ ir „iPhone“: „Viršuje esančiame paieškos laukelyje palieskite Ieškoti pašte“, „Įveskite paieškos
#   kriterijus“, „Ekrano klaviatūroje palieskite „Paieška““. Klaviatūros mygtukas atrodo skirtingai (didinamasis
#   stiklas ar žodis), todėl tekstas jo nevadina: „paieškos mygtukas klaviatūros apačioje dešinėje“.
# - Kompiuteryje: „Viršuje esančiame paieškos laukelyje įveskite paieškos kriterijus“, „Paspauskite Enter“. Laukelio
#   užrašo pagalba nenurodo, todėl tekstas sako, kur jis („po naršyklės adreso eilute“), o ne kaip jis užrašytas.
# - „Pagal numatytuosius nustatymus el. laiškai, esantys šlamšto ir šiukšliadėžės aplankuose, neįtraukiami į
#   įprastą paiešką“ (ten pat) – todėl paskutinio žingsnio patarimas.
# - Bandymo žodis „Google“: beveik kiekviena „Gmail“ paskyra turi „Google“ laiškų (pasveikinimas, saugos įspėjimai).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/email/email-search-*.svg).
id: 114-search-email
status: published
order: 354
group: internet
reviewed: 2026-12-26
title: Raskite seną el. laišką
summary: Bilietas, sąskaita ar įstaigos laiškas paskendo tarp naujų? Paieška jį ras per kelias sekundes.
minutes: 3
recipe: how-to
level: everyday
teaches: [search-email]
skills: {search-email: Rasti seną el. laišką}
uses: [email-address, type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite „Gmail“ ir paspauskite paieškos laukelį viršuje.
  - 'Įrašykite, kas laišką atsiuntė: įmonės ar įstaigos pavadinimą arba žmogaus vardą.'
  - Telefone paspauskite klaviatūros paieškos mygtuką, kompiuteryje – Enter.
  - Sąraše liks tik laiškai su tuo žodžiu.
steps:
  - title: Kaip greičiausiai rasti laišką
    kind: read
    text: Prireikė praėjusio mėnesio sąskaitos už elektrą. Kaip ją rasti greičiausiai?
    compare:
      - text: Slinkti laiškų sąrašą, kol rasite
        why: Galima, bet tarp šimtų laiškų užtruksite.
        good: false
      - text: Paieškoje įrašyti savo el. pašto adresą
        why: Nepadės – jūsų adresas yra kiekviename gautame laiške.
        good: false
      - text: Paieškoje įrašyti tiekėjo pavadinimą
        why: Tinka. Sąraše liks tik to tiekėjo laiškai.
        good: true
  - title: Išbandykite paiešką
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Atidarykite programėlę „Gmail“ ir viršuje paspauskite **Ieškoti pašte** (1). Įrašykite „Google“ – laiškų su šiuo žodžiu turi beveik kiekvienas. Tada paspauskite klaviatūros paieškos mygtuką (2).

      Sąraše liko tik laiškai su žodžiu „Google“? Pavyko.
    image:
      src: media/shared/email/email-search-phone.svg
      alt: 'Du telefonai. Kairėje el. laiškų sąrašas, 1 – viršuje apibrėžtas paieškos laukelis. Dešinėje atsidariusi klaviatūra, 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas su didinamuoju stiklu.'
      marked: [Ieškoti pašte, paieškos mygtuką]
    tip: Nieko nerado? Įrašykite žodį iš bet kurio laiško, kurį matote sąraše.
  - title: Išbandykite paiešką
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: Išbandysite „Gmail“ paiešką – ieškosite laiškų su žodžiu „Google“. Tokių turi beveik kiekvienas.
    there: Ten spustelėkite paieškos laukelį (1) po adreso eilute. Įrašykite „Google“ ir paspauskite Enter. Liko tik laiškai su šiuo žodžiu? Pavyko.
    image:
      src: media/shared/email/email-search-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje. 1 – po adreso eilute apibrėžtas ilgas paieškos laukelis su didinamuoju stiklu.'
    tip: Nieko nerado? Įrašykite žodį iš bet kurio laiško, kurį matote sąraše.
  - title: Dabar – tikras laiškas
    kind: do
    only: [android, iphone]
    away: true
    sensitive: true
    text: 'Kokio laiško ieškote? Paieškos laukelyje (1) vietoj žodžio „Google“ įrašykite, kas jį atsiuntė: įmonės ar įstaigos pavadinimą arba žmogaus vardą. Tada paspauskite paieškos mygtuką (2).'
    image:
      src: media/shared/email/email-search-phone.svg
      alt: 'Du telefonai. Kairėje el. laiškų sąrašas, 1 – viršuje apibrėžtas paieškos laukelis. Dešinėje atsidariusi klaviatūra, 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas su didinamuoju stiklu.'
    tip: Nerado? Pabandykite įrašyti žodį iš laiško temos. Nepadėjo? Įprasta paieška neieško aplanke „Šlamštas“ ar šiukšliadėžėje – pažiūrėkite ir ten.
  - title: Dabar – tikras laiškas
    kind: do
    only: [windows, mac, chromebook]
    sensitive: true
    text: 'Grįžkite į „Gmail“ skirtuką lango viršuje. Kokio laiško ieškote? Paieškos laukelyje (1) vietoj žodžio „Google“ įrašykite, kas jį atsiuntė: įmonės ar įstaigos pavadinimą arba žmogaus vardą. Paspauskite Enter.'
    image:
      src: media/shared/email/email-search-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje. 1 – po adreso eilute apibrėžtas ilgas paieškos laukelis su didinamuoju stiklu.'
    tip: Nerado? Pabandykite įrašyti žodį iš laiško temos. Nepadėjo? Įprasta paieška neieško aplanke „Šlamštas“ ar šiukšliadėžėje – pažiūrėkite ir ten.
---
Paieška laiško neranda? Įprasta paieška neieško aplanke „Šlamštas“ ar šiukšliadėžėje – pažiūrėkite ir ten. Naudojatės kitu el. paštu? Paieškos laukelis beveik visada būna viršuje – ieškokite didinamojo stiklo.
