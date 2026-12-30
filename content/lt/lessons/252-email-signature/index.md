---
# Bendravimo pamoka: parašas „Gmail“ programėlėje – vardas ir telefono numeris po kiekvienu laišku. Ne mokinio tekstas.
# Kodėl ši pamoka: kainos pasiūlymas ar prašymas be telefono numerio lieka be skambučio; nustatote kartą, ir „Gmail“
# numerį prideda pats. Tema – „Bendravimas“ (el. paštas): „DI darbui“ skirta tik DI pamokoms.
# Faktai (skaityta 2026-12-27, https://support.google.com/mail/answer/8395?hl=lt, „Android“ ir „iPhone“ skirtukai):
# - „Android“: „Viršuje kairėje palieskite meniu ir tada „Nustatymai““; „Skiltyje „Rašymas ir atsakymas“ palieskite
#   „Parašas mobiliesiems““; „Įveskite parašo tekstą“; „Palieskite „Gerai““. Paskyrą pasirinkti liepia atostogų
#   atsakiklio puslapis (https://support.google.com/mail/answer/25922?hl=lt): „Pasirinkite paskyrą“.
# - „iPhone“: meniu › „Nustatymai“ › skiltyje „Kūrimas ir atsakymas“ – „Parašo nustatymai“; „Įjunkite parinktį „Parašas
#   mobiliesiems““; „Kad išsaugotumėte, palieskite „Atgal““.
# - „jei programoje „Gmail“ parašo nesukursite, naujuose pranešimuose bus naudojamas kompiuteryje nustatytas parašas“.
#   Kompiuteryje: „Nustatymai“ › „Visų nustatymų peržiūra“ › skiltis „Parašas“ › „Išsaugoti pakeitimus“.
# Paveikslėliai – piešiniai be žodžių (media/shared/email/gmail-menu-*.svg, signature-*.svg).
id: 252-email-signature
status: published
order: 521
group: talk
reviewed: 2026-12-27
unverified: "Programėlės ekranai nupiešti pagal „Google“ pagalbą, ne pagal tikrą lietuvišką ekraną"
title: Vardas ir telefonas po kiekvienu laišku
summary: Klientas perskaitė laišką, bet neturi jūsų numerio? Nustatykite parašą – „Gmail“ jį pridės po kiekvienu laišku pats.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-signature]
uses: [email-address]
skills: {email-signature: Nustatyti el. laiško parašą}
platforms: [android, iphone]
short:
  - Atidarykite „Gmail“. Viršuje kairėje paspauskite meniu, tada „Nustatymai“.
  - „Android“ telefone paspauskite savo adresą ir „Parašas mobiliesiems“. „iPhone“ telefone paspauskite „Parašo nustatymai“ ir įjunkite jungiklį.
  - Parašykite vardą ir telefono numerį, tada išsaugokite.
steps:
  - title: Kas tinka parašui?
    kind: read
    text: Parašas atsiras po kiekvienu laišku, kurį parašysite telefonu. Užtenka vienos ar dviejų eilučių.
    compare:
      - text: Jonas Petraitis, santechnikas, telefonas +370 600 00000
        why: Tinka. Žmogus iškart žinos, kas rašo ir kaip paskambinti.
        good: true
      - text: Jonas Petraitis, asmens kodas ir banko sąskaita
        why: Jų laiške nereikia. Laišką gali persiųsti ir kitiems.
        good: false
      - text: Ilgas eilėraštis ir trys nuotraukos
        why: Per ilga. Telefono numeris pasimes tarp eilučių.
        good: false
  - title: Atidarykite nustatymus
    kind: do
    away: true
    only: [android]
    text: Atidarykite „Gmail“. Viršuje kairėje paspauskite meniu (1), tada apačioje **Nustatymai** (2).
    image:
      src: media/shared/email/gmail-menu-android.svg
      alt: 'Du „Gmail“ ekranai. Pirmame – laiškų sąrašas, 1 – viršuje kairėje apibrėžtas meniu ženklas. Antrame – atidarytas meniu, 2 – apačioje apibrėžta eilutė su krumpliaračiu.'
      marked: [Nustatymai]
    tip: Nustatymų nematote? Slinkite meniu žemyn – jie pačioje apačioje.
  - title: Atidarykite nustatymus
    kind: do
    away: true
    only: [iphone]
    text: Atidarykite „Gmail“. Viršuje kairėje paspauskite meniu (1), tada apačioje **Nustatymai** (2).
    image:
      src: media/shared/email/gmail-menu-iphone.svg
      alt: 'Du „Gmail“ ekranai. Pirmame – laiškų sąrašas, 1 – viršuje kairėje apibrėžtas meniu ženklas. Antrame – atidarytas meniu, 2 – apačioje apibrėžta eilutė su krumpliaračiu.'
      marked: [Nustatymai]
    tip: Nustatymų nematote? Slinkite meniu žemyn – jie pačioje apačioje.
  - title: Parašykite parašą
    kind: do
    away: true
    only: [android]
    text: Paspauskite savo adresą, tada **Parašas mobiliesiems** (1). Parašykite vardą ir telefono numerį (2). Paspauskite **Gerai** (3).
    image:
      src: media/shared/email/signature-android.svg
      alt: 'Du ekranai. Pirmame – nustatymų sąrašas, 1 – apibrėžta viena eilutė. Antrame – nedidelis langas, 2 – apibrėžtas laukelis su dviem eilutėmis, 3 – apačioje dešinėje apibrėžtas mygtukas.'
      marked: [Parašas mobiliesiems, Gerai]
    tip: Turite kelis adresus? Parašą nustatykite tam, iš kurio rašote klientams.
  - title: Parašykite parašą
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite **Parašo nustatymai** (1). Įjunkite jungiklį (2) ir parašykite vardą bei telefono numerį (3). Viršuje kairėje paspauskite rodyklę (4) – parašas išsisaugos.
    image:
      src: media/shared/email/signature-iphone.svg
      alt: 'Du ekranai. Pirmame – nustatymų sąrašas, 1 – apibrėžta viena eilutė. Antrame 2 – apibrėžtas įjungtas jungiklis, 3 – laukelis su dviem eilutėmis, 4 – viršuje kairėje rodyklė atgal.'
      marked: [Parašo nustatymai]
    tip: Šis parašas atsiras laiškuose, kuriuos rašote „Gmail“ programėle telefone.
---
Norite pamatyti, kaip parašas atrodo? Parašykite laišką sau – jį gausite su parašu apačioje.

Laiškus rašote ir kompiuteriu? Ten parašas nustatomas atskirai: viršuje dešinėje paspauskite krumpliaratį, tada „Visų nustatymų peržiūra“. Skiltyje „Parašas“ sukurkite parašą ir puslapio apačioje paspauskite „Išsaugoti pakeitimus“.
