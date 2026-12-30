---
# Bendravimo pamoka: „Gmail“ atostogų atsakiklis. Ne mokinio tekstas.
# Kodėl ši pamoka: atostogos, ligoninė ar įtempta savaitė – klientai ir bendradarbiai gauna mandagų atsakymą su grįžimo
# data, o ne tylą. Įrašius paskutinę dieną, atsakiklis po jos išsijungia pats.
# Faktai (skaityta 2026-12-27, https://support.google.com/mail/answer/25922?hl=lt, visi trys skirtukai):
# - Kompiuteris: „Viršuje dešinėje spustelėkite „Nustatymai“ ir tada „Visų nustatymų peržiūra““; „Skirtuke „Bendrieji“
#   eikite į skiltį „Atostogų atsakiklis““; „Pasirinkite „Įjungti atostogų atsakiklį““; „Įveskite dienų seką, temą ir
#   pranešimą“; „Puslapio apačioje spustelėkite „Išsaugoti pakeitimus““.
# - „Android“: meniu › „Nustatymai“ › „Pasirinkite paskyrą“ › „Atostogų atsakiklis“ › „Viršuje perjunkite parinkties
#   „Atostogų atsakiklis“ jungiklį į padėtį „Įjungta““ › dienų seka, tema, pranešimas › „Atlikta“.
# - „iPhone“: meniu › „Nustatymai“ › skiltyje „Sukurti ir atsakyti“ – „Atostogų atsakiklis“ › jungiklis › dienų seka,
#   tema, pranešimas › viršuje dešinėje „Išsaugoti“.
# - „Automatinis atsakymas pradedamas siųsti 00:00 val. pradžios dieną ir baigiamas – 23:59 val. pabaigos dieną“;
#   po pranešimu galima pažymėti, kad atsakymas būtų siunčiamas tik kontaktams.
# Saugumo eilutė (viena, rami): nerašykite, kad namie nieko nėra.
# Paveikslėliai – piešiniai be žodžių (media/shared/email/gmail-menu-*.svg, gmail-settings-open.svg, vacation-*.svg).
id: 253-vacation-reply
status: published
order: 522
group: talk
reviewed: 2026-12-27
unverified: "Ekranai nupiešti pagal „Google“ pagalbą, ne pagal tikrą lietuvišką ekraną"
title: Išvykstate? Tegul paštas atsako pats
summary: Atostogos ar ligoninė? „Gmail“ kiekvienam, kas parašys, mandagiai praneš, kada grįšite.
minutes: 4
recipe: how-to
level: confident
teaches: [vacation-reply]
uses: [email-address]
skills: {vacation-reply: Įjungti automatinį atsakymą išvykstant}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Gmail“ nustatymuose raskite skiltį „Atostogų atsakiklis“ ir atsakiklį įjunkite.
  - Įrašykite pirmą ir paskutinę dieną, temą ir trumpą žinutę su grįžimo data.
  - Išsaugokite. Po paskutinės dienos atsakiklis išsijungs pats.
steps:
  - title: Ką parašyti atsakyme?
    kind: read
    text: Šį atsakymą gaus kiekvienas, kas jums parašys. Užtenka grįžimo datos ir to, kas padės skubiu atveju.
    compare:
      - text: Grįšiu sausio 12 d. Skubiu atveju skambinkite +370 600 00000.
        why: Tinka. Aišku, kada atsakysite ir kaip susisiekti skubiai.
        good: true
      - text: Visą savaitę būsiu Tenerifėje, namie nieko nėra.
        why: Atsakymą gauna ir nepažįstami. Nerašykite, kad namai tušti.
        good: false
      - text: Šiuo metu negaliu atsakyti.
        why: Neaišku, kada atsakysite. Parašykite grįžimo datą.
        good: false
  - title: Atidarykite nustatymus
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: Atsakiklį įjungsite „Gmail“ nustatymuose.
    there: Ten viršuje dešinėje spustelėkite krumpliaratį (1), tada **Visų nustatymų peržiūra** (2).
    image:
      src: media/shared/email/gmail-settings-open.svg
      alt: '„Gmail“ kompiuteryje. 1 – viršuje dešinėje apibrėžtas krumpliaratis. Dešinėje atsidariusiame skydelyje 2 – viršuje apibrėžtas mygtukas.'
      marked: [Visų nustatymų peržiūra]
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
  - title: Įjunkite atsakiklį
    kind: do
    only: [windows, mac, chromebook]
    text: Slinkite žemyn iki skilties „Atostogų atsakiklis“. Pasirinkite **Įjungti atostogų atsakiklį** (1). Įrašykite dienas, temą ir žinutę (2). Apačioje spustelėkite **Išsaugoti pakeitimus** (3).
    image:
      src: media/shared/email/vacation-computer.svg
      alt: 'Nustatymų puslapis. 1 – apibrėžtas antras pasirinkimas su mėlynu tašku. 2 – po juo apibrėžti laukeliai: dvi datos, tema ir žinutė. 3 – apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Įjungti atostogų atsakiklį, Išsaugoti pakeitimus]
    tip: Nežinote, kada grįšite? Paskutinės dienos nežymėkite, o grįžę atsakiklį išjunkite patys.
  - title: Įjunkite atsakiklį
    kind: do
    away: true
    only: [android]
    text: Paspauskite savo adresą, tada **Atostogų atsakiklis** (1). Įjunkite jungiklį (2). Įrašykite dienas, temą ir žinutę (3). Viršuje paspauskite **Atlikta** (4).
    image:
      src: media/shared/email/vacation-android.svg
      alt: 'Du ekranai. Pirmame – nustatymų sąrašas, 1 – apibrėžta viena eilutė. Antrame 2 – apibrėžtas dar išjungtas jungiklis, 3 – dvi datos, tema ir žinutė, 4 – viršuje dešinėje mygtukas.'
      marked: [Atostogų atsakiklis, Atlikta]
  - title: Įjunkite atsakiklį
    kind: do
    away: true
    only: [iphone]
    text: Paspauskite **Atostogų atsakiklis** (1). Įjunkite jungiklį (2). Įrašykite dienas, temą ir žinutę (3). Viršuje dešinėje paspauskite **Išsaugoti** (4).
    image:
      src: media/shared/email/vacation-iphone.svg
      alt: 'Du ekranai. Pirmame – nustatymų sąrašas, 1 – apibrėžta viena eilutė. Antrame 2 – apibrėžtas dar išjungtas jungiklis, 3 – dvi datos, tema ir žinutė, 4 – viršuje dešinėje mygtukas.'
      marked: [Atostogų atsakiklis, Išsaugoti]
---
Atsakiklis pradeda veikti pirmos dienos 00:00 ir baigia paskutinės dienos 23:59. Grįžote anksčiau? Išjunkite jį toje pačioje vietoje.

Norite, kad atsakymą gautų tik pažįstami? Po žinute pažymėkite, kad atsakymas būtų siunčiamas tik jūsų kontaktams.
