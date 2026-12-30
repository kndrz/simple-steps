---
# Įrenginio pamoka: adresatai saugomi „Google“ paskyroje arba „iCloud“, todėl naujame telefone jie atsiranda patys.
# Ne mokinio tekstas. 36 pamokos (nuotraukų atsarginė kopija) dvynė; šalia – 42 ir 63 pamokos.
# Facts checked 2026-12-26 (faktai patikrinti):
# - „Android“: „Įrenginio ir SIM kortelės kontaktų atsarginis kopijavimas ir sinchronizavimas“
#   (https://support.google.com/contacts/answer/9423168?hl=lt, angliškai ?hl=en, skaityta 2026-12-26):
#   įrenginio nustatymai › viršuje profilio nuotrauka › „Visos paslaugos“ (nėra – „Google“ › „Visos paslaugos“) ›
#   skiltis „Atsarginių kopijų kūrimas ir atkūrimas“ › „„Google“ kontaktų sinchronizavimas“ › pasirinkti paskyrą ›
#   „Peržiūrėti nustatymus“ › skiltyje „Sinchronizavimo parinktys“ įjungti „Automatiškai kurti tik įrenginyje
#   esančių ir SIM kortelės kontaktų atsargines kopijas“. Tik viena „Google“ paskyra; vaiko ir „Workspace“ paskyros
#   netinka. Išjungus jau išsaugoti kontaktai lieka paskyroje.
# - Kontaktai paskyroje matomi contacts.google.com; atkūrimas naujame telefone – „Google“ › „Nustatyti ir atkurti“ ›
#   „Atkurti kontaktus“ (https://support.google.com/contacts/answer/7199294?hl=lt&co=GENIE.Platform%3DAndroid,
#   skaityta 2026-12-26). Pamoka atkūrimo neveda: tai 63 pamokos darbas.
# - „iPhone“ („iOS 27“ vadovas lietuviškai, https://support.apple.com/lt-lt/guide/iphone/iphdfe5a59f5/ios, skaityta
#   2026-12-26): „Pasirinkite „Nustatymai“ > [jūsų vardas] > „iCloud“. Bakstelėkite „Rodyti viską“ šalia „Išsaugota
#   „iCloud“, tada įjunkite „Adresatai“.“ Angliškai https://support.apple.com/101336 („Set up and use iCloud
#   Contacts“: „Tap See All (or Show All), then turn on Contacts“).
# - Numatytoji paskyra naujiems adresatams: „Nustatymai“ › „Programos“ › „Adresatai“ › „Numatytoji paskyra“
#   (https://support.apple.com/lt-lt/guide/iphone/iph7edacccf9/ios, skaityta 2026-12-26).
# - Saugyklos planai sąmoningai neminimi; pirkti nieko nereikia.
# - Žodžiai iš oficialių pagalbos puslapių; tikrame telefone niekas nepatikrino (unverified). Kaip atrodo „Visos
#   paslaugos“ (skirtukas ar eilutė) ir „Rodyti viską“ vieta piešiniuose – iš aprašymų, ne iš ekrano.
# Pictures: piešiniai be žodžių, bendri visoms kalboms (media/shared/contacts/): idea.svg (sudužęs telefonas,
#   debesis su žmogumi, naujas telefonas su tais pačiais adresatais, nieko nežymi), android-open.svg, android-switch.svg,
#   android-check.svg (contacts.google.com – vienintelis žodis), iphone-open.svg, iphone-switch.svg.
id: 209-contacts-backup
status: published
order: 479
group: device
reviewed: 2026-12-26
unverified: "„Android“ žodžiai („Visos paslaugos“, „„Google“ kontaktų sinchronizavimas“, „Peržiūrėti nustatymus“, jungiklio pavadinimas) ir „iPhone“ („Rodyti viską“, „Adresatai“) – iš oficialių „Google“ ir „Apple“ pagalbos puslapių lietuviškai (2026-12-26); tikrame telefone niekas nepatikrino"
title: Išsaugokite adresatus paskyroje
summary: Pametėte telefoną ar perkate naują? Numeriai neišnyks, jei adresatai saugomi jūsų „Google“ ar „Apple“ paskyroje.
minutes: 4
recipe: how-to
level: confident
teaches: [contacts-backup]
skills: {contacts-backup: Išsaugoti adresatus paskyroje}
uses: [save-contact]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nustatymai**, paspauskite profilio nuotrauką viršuje, tada **Visos paslaugos** ir **„Google“ kontaktų sinchronizavimas**.
  - Paspauskite **Peržiūrėti nustatymus** ir įjunkite automatines atsargines kopijas.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite savo vardą, **„iCloud“**, **Rodyti viską** ir įjunkite jungiklį **Adresatai**.
  - Naujame telefone prisijunkite prie tos pačios paskyros – adresatai atsiras patys.
steps:
  - title: Kaip tai veikia
    kind: read
    text: Numeriai, išsaugoti tik telefone ar SIM kortelėje, dingsta kartu su juo. O paskyroje saugomi numeriai atsiras ir naujame telefone.
    image:
      src: media/shared/contacts/idea.svg
      alt: 'Iš kairės į dešinę: sudužęs telefonas su adresatų sąrašu, debesis su žmogaus ženklu ir naujas telefonas su tuo pačiu sąrašu.'
  - title: Raskite adresatų nustatymą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite profilio nuotrauką viršuje (1), **Visos paslaugos** (2), tada **„Google“ kontaktų sinchronizavimas** (3).
    image:
      src: media/shared/contacts/android-open.svg
      alt: 'Trys padidintos ekrano dalys. 1 – nustatymų viršuje apibrėžta profilio nuotrauka. 2 – „Google“ puslapyje apibrėžtas antrasis skirtukas. 3 – sąraše apibrėžta eilutė su adresatų knygelės ženklu.'
      marked: [Visos paslaugos, „Google“ kontaktų sinchronizavimas]
      unmarked: {Nustatymai: earlier}
    tip: Viršuje nėra profilio nuotraukos? Nustatymuose paspauskite eilutę „Google“, tada „Visos paslaugos“.
  - title: Raskite adresatų nustatymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite savo vardą (1), **„iCloud“** (2), tada **Rodyti viską** (3).
    image:
      src: media/shared/contacts/iphone-open.svg
      alt: 'Trys padidintos ekrano dalys. 1 – nustatymų viršuje apibrėžta eilutė su jūsų vardu. 2 – paskyros puslapyje apibrėžta eilutė su debesėliu. 3 – „iCloud“ puslapyje apibrėžtas mygtukas virš programėlių.'
      marked: [„iCloud“, Rodyti viską]
      unmarked: {Nustatymai: earlier}
    tip: Viršuje nėra vardo, tik „Prisijunkite“? Prisijunkite prie „Apple“ paskyros ir grįžkite čia.
  - title: Įjunkite atsargines kopijas
    kind: do
    only: [android]
    away: true
    text: Pasirinkite savo „Google“ paskyrą. Paspauskite **Peržiūrėti nustatymus** (1) ir įjunkite jungiklį **Automatiškai kurti tik įrenginyje esančių ir SIM kortelės kontaktų atsargines kopijas** (2).
    image:
      src: media/shared/contacts/android-switch.svg
      alt: 'Dvi padidintos ekrano dalys. 1 – po paskyros eilute apibrėžtas mygtukas. 2 – kitame ekrane apibrėžtas jungiklis pirmojoje eilutėje, dar išjungtas.'
      marked: [Peržiūrėti nustatymus, Automatiškai kurti tik įrenginyje esančių ir SIM kortelės kontaktų atsargines kopijas]
    tip: Jau įjungta? Adresatai jau saugomi paskyroje. Vaiko ar darbo paskyra čia netinka – pasirinkite savo asmeninę.
  - title: Įjunkite „iCloud“ adresatų saugojimą
    kind: do
    only: [iphone]
    away: true
    text: Sąraše įjunkite jungiklį **Adresatai**. Jau įjungta? Adresatai jau saugomi „iCloud“ saugykloje.
    image:
      src: media/shared/contacts/iphone-switch.svg
      alt: „iPhone“ programėlių sąrašas su jungikliais. Apibrėžtas jungiklis eilutėje su adresatų knygelės ženklu, dar išjungtas. Dešinėje ta pati eilutė padidinta.
      marked: [Adresatai]
    tip: 'Turite ir „Google“ paskyrą? Kur saugoti naujus adresatus, pasirinkite čia: „Nustatymai“ › „Programos“ › „Adresatai“ › „Numatytoji paskyra“. Norite pasitikrinti? Kompiuteryje atidarykite [icloud.com](https://www.icloud.com) ir prisijunkite – skiltyje „Adresatai“ matysite tuos pačius žmones.'
  - title: Pažiūrėkite, ar pavyko
    kind: do
    only: [android]
    open: {url: https://contacts.google.com, name: Google Contacts}
    text: Atidarykite contacts.google.com. Matote savo adresatų sąrašą (1)? Vadinasi, jie saugomi paskyroje.
    image:
      src: media/shared/contacts/android-check.svg
      alt: 'Telefono naršyklėje atidarytas contacts.google.com. 1 – apibrėžtas adresatų sąrašas; dešinėje jis padidintas.'
    tip: Prašoma prisijungti? Prisijunkite prie tos pačios „Google“ paskyros. Ką tik įjungėte? Palaukite kelias minutes ir atnaujinkite puslapį.
---
Telefone ištrintas adresatas dingsta ir iš paskyros.

Naujame telefone prisijunkite prie tos pačios „Google“ ar „Apple“ paskyros: adresatai atsiras patys.
