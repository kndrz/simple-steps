---
# Įrenginio pamoka: kad „WhatsApp“ pats nesisiųstų visų vaizdo įrašų ir neužpildytų telefono. Ne mokinio tekstas.
# Kodėl ši pamoka: šeimos ir darbo grupės siunčia daug vaizdo įrašų; jie patys atsisiunčia, užima vietą ir mobiliuosius
# duomenis. Pamoka 33 (atlaisvinti vietą) gydo pasekmę, ši – priežastį. Pamokos 146 (nutildyti grupę) ir 166 šalia.
# Šaltiniai (skaityta 2026-12-26): „WhatsApp“ – „Settings“ › „Storage and data“ › „Media auto-download“: „When using mobile
# data“, „When connected on Wi-Fi“, „When roaming“, kiekvienoje – „Photos“, „Audio“, „Videos“, „Documents“ („Android“);
# „iPhone“ – keturios eilutės „Photos“, „Audio“, „Videos“, „Documents“, kiekviena „Never“, „Wi-Fi“, „Wi-Fi and Cellular“
# (https://faq.whatsapp.com/366146522333492 – iš čia neatsidarė, remiamasi paieškos santrauka; kelią patvirtina SamMobile,
# 2026 m. spalis, ir MacRumors). Ženklų prie šių eilučių joks šaltinis nemini, todėl žingsniai vadina žodžius.
# „Storage and data“ › „Manage storage“ › „Larger than 5 MB“ – dideli failai ištrinti
# (https://faq.whatsapp.com/5503646096388294, https://www.macrumors.com/how-to/review-delete-whatsapp-media/).
# Atsisiuntimo išjungimas nieko jau atsisiųsto neištrina. „iPhone“ – „Settings“ › „Chats“ › „Save to Photos“ (įjungta
# iš pradžių) kopijuoja kiekvieną atsisiųstą nuotrauką ir vaizdo įrašą į „Photos“
# (https://www.macrumors.com/how-to/stop-whatsapp-saving-images-iphone-photos-app/).
# „iPhone“ nustatymai nuo 2026 m. – profilio nuotrauka apačioje dešinėje, įjungiama palaipsniui, todėl daug telefonų dar
# rodo krumpliaratį „Settings“ (https://www.macrumors.com/2026/03/18/whatsapp-gets-new-profile-tab/).
# Lietuviškų žodžių tikrame telefone niekas nematė (žr. unverified).
# Paveikslėliai – piešiniai be žodžių (media/shared/chat/wadl-*.svg).
id: 170-whatsapp-autodownload
status: published
order: 410
group: device
reviewed: 2026-12-26
unverified: "Eiga paimta iš „WhatsApp“ pagalbos santraukos anglų kalba; lietuviškų žodžių („Saugykla ir duomenys“, „Vaizdo įrašai“, „Niekada“, „Gerai“, „Tvarkyti saugyklą“, „Įrašyti į nuotraukas“) tikrame telefone niekas nematė"
title: Neleiskite „WhatsApp“ užpildyti telefono vaizdo įrašais
summary: Grupėse siunčiama daug vaizdo įrašų? Tegul telefonas atsisiunčia tik tuos, kuriuos paspausite.
minutes: 3
recipe: how-to
level: everyday
teaches: [media-autodownload]
skills: {media-autodownload: Išjungti „WhatsApp“ automatinį vaizdo įrašų atsisiuntimą}
platforms: [android, iphone]
short:
  - „WhatsApp“ nustatymuose paspauskite **Saugykla ir duomenys**.
  - „Android“ telefone trijose eilutėse nuimkite varnelę prie žodžių **Vaizdo įrašai**.
  - „iPhone“ telefone paspauskite **Vaizdo įrašai** ir pasirinkite **Niekada**.
  - Norimą vaizdo įrašą atsisiųsite paspaudę jį pokalbyje.
steps:
  - title: Atidarykite nustatymus
    kind: do
    away: true
    only: [android]
    text: Atidarykite „WhatsApp“. Viršuje dešinėje paspauskite tris taškus (1), tada paskutinę eilutę, **Nustatymai** (2).
    image:
      src: media/shared/chat/wadl-android-menu.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta paskutinė eilutė.'
      marked: [Nustatymai]
  - title: Atidarykite nustatymus
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite „WhatsApp“. Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį **Nustatymai** (1).
    image:
      src: media/shared/chat/wadl-iphone-you.svg
      alt: 'Telefonas su pokalbių sąrašu. 1 – apatinėje juostoje dešinėje apibrėžta apvali nuotrauka su žmogaus ženklu.'
      marked: [Nustatymai]
  - title: Raskite automatinį atsisiuntimą
    kind: do
    away: true
    only: [android]
    text: Paspauskite **Saugykla ir duomenys** (1). Žemiau rasite tris automatinio atsisiuntimo eilutes (2).
    image:
      src: media/shared/chat/wadl-open.svg
      alt: 'Du telefonai. 1 – nustatymuose apibrėžta ketvirtoji eilutė. 2 – kitame ekrane apibrėžtos trys eilutės po žalia antrašte.'
      marked: [Saugykla ir duomenys]
  - title: Raskite automatinį atsisiuntimą
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite **Saugykla ir duomenys**, eilutę su rodyklėmis aukštyn ir žemyn (1). Žemiau rasite keturias automatinio atsisiuntimo eilutes (2).
    image:
      src: media/shared/chat/wadl-open-iphone.svg
      alt: 'Du telefonai. 1 – nustatymuose apibrėžta eilutė su rodyklėmis aukštyn ir žemyn. 2 – kitame ekrane apibrėžtos keturios eilutės po pilka antrašte.'
      marked: [Saugykla ir duomenys]
  - title: Išjunkite vaizdo įrašus
    kind: do
    away: true
    only: [android]
    text: Paspauskite antrą eilutę, su „Wi-Fi“ (1). Lange, trečioje eilutėje, nuimkite varnelę prie žodžių **Vaizdo įrašai** (2) ir paspauskite **Gerai** (3). Kitose eilutėse prie vaizdo įrašų irgi yra varnelė? Nuimkite ir ją.
    image:
      src: media/shared/chat/wadl-android.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta antroji iš trijų eilučių. 2 – lange iš keturių pažymėtų eilučių apibrėžta trečioji. 3 – apačioje apibrėžtas žalias žodis dešinėje.'
      marked: [Vaizdo įrašai, Gerai]
    tip: Ir nuotraukų per daug? Nuimkite varnelę ir prie žodžio „Nuotraukos“.
  - title: Išjunkite vaizdo įrašus
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite **Vaizdo įrašai**, trečią eilutę (1). Pasirinkite pirmąją eilutę, **Niekada** (2).
    image:
      src: media/shared/chat/wadl-iphone.svg
      alt: 'Du telefonai. 1 – sąraše iš keturių eilučių apibrėžta trečioji. 2 – kitame sąraše apibrėžta pirmoji eilutė su varnele.'
      marked: [Vaizdo įrašai, Niekada]
    tip: Ir nuotraukų per daug? Tą patį padarykite eilutėje „Nuotraukos“. Be to, nustatymų skiltyje „Pokalbiai“ išjunkite jungiklį „Įrašyti į nuotraukas“, kad įrašai nebūtų kopijuojami dar ir į programėlę „Nuotraukos“.
---
Pokalbyje vaizdo įrašas dabar rodomas su rodykle žemyn. Norite pažiūrėti? Paspauskite jį – telefonas atsisiųs tik tą vieną.

Tai, kas jau atsisiųsta, lieka telefone. Telefonas jau pilnas? Paspauskite **Saugykla ir duomenys** › **Tvarkyti saugyklą** › **Didesni nei 5 MB** ir ten ištrinkite didelius vaizdo įrašus. Daugiau – pamokoje [Atlaisvinkite vietos](lesson:33-free-space).
