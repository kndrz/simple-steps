---
# Naršyklės pamoka: rasti prieš kelias dienas matytą puslapį naršymo istorijoje. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės matytą receptą ar skelbimą ieško iš naujo ir neranda. Naršyklė jį prisimena, o istorijoje
#   galima ieškoti žodžiu. Šalia – 103 ir 110 (ką tik uždarytas skirtukas), 130 (istorijos trynimas), 89 (inkognito).
# Faktai (skaityta 2026-12-27):
# - „Chrome“ „Android“ (pagalba 95589, lietuviškai): „Viršuje dešinėje palieskite „Daugiau“ ir tada „Istorija“.“;
#   „Jei adreso juosta yra apačioje, perbraukite aukštyn adreso juostoje. Palieskite „Istorija“.“; „Jei norite ieškoti
#   konkrečios informacijos, viršuje dešinėje palieskite „Ieškoti“.“
# - „Chrome“ kompiuteryje (ta pati pagalba): „Daugiau“ › „Istorija“ › „Istorija“; paieškos juosta su didinamuoju
#   stiklu. Klavišai („Chrome“ pagalba 157179): „Open the History page in a new tab“ – „Ctrl + h“ („Windows“,
#   „Linux“), „⌘ + y“ („Mac“). „Chromebook“ naršyklė – ta pati „Chrome“, todėl žingsnis bendras su „Windows“.
# - „iPhone“ („Safari“, „iOS 26“): kompaktiškoje juostoje ⋯ › žymės › laikrodžio skirtukas; kitais išdėstymais –
#   knygos ženklas › laikrodis („iOSHacker“, 2025-08-25, atnaujinta 2026-10-05; „The Mac Observer“, 2026-03-22).
#   Paieškos laukas istorijos sąrašo viršuje („OSXDaily“, 2017-06-21; skaitytojo pastaba 2019 m.: matyti tik
#   patraukus sąrašą žemyn).
# - Inkognito lange istorija neišsaugoma (89 pamoka).
# Paveikslėliai – piešiniai be žodžių (media/shared/findhistory/; „Android“ istorijos atidarymas – 110 pamokos
#   media/shared/tabback/tabback-open-android.svg; klaviatūros perpieštos iš 103 pamokos).
id: 328-browser-history
status: published
unverified: "„iPhone“ istorijos paieškos laukelio „iOS 26“ ekrane niekas nematė; eiga paimta iš straipsnių anglų kalba"
order: 597
group: internet
reviewed: 2026-12-27
title: Matėte puslapį prieš kelias dienas? Raskite jį istorijoje
summary: Naršyklė prisimena, ką atidarėte. Įrašykite žodį iš to puslapio – ir jis vėl prieš akis, ieškoti iš naujo nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [find-in-history]
skills: {find-in-history: Rasti matytą puslapį naršymo istorijoje}
uses: [private-window]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Android“ telefone „Chrome“ naršyklėje paspauskite tris taškus, tada **Istorija**, ir viršuje – didinamąjį stiklą.
  - „iPhone“ telefone „Safari“ naršyklėje paspauskite knygos ženklą, tada laikrodį. Paieškos laukelis – sąrašo viršuje.
  - Kompiuteryje, laikydami nuspaustą Ctrl, paspauskite H („Mac“ – laikydami nuspaustą Cmd, paspauskite Y).
  - Įrašykite žodį iš to puslapio ir paspauskite rastą puslapį.
steps:
  - title: Vakar matėte, šiandien nerandate
    kind: read
    text: Vakar radote gerą receptą, bet puslapį uždarėte. Kaip jį vėl rasti?
    compare:
      - text: Ieškoti iš naujo internete
        why: Užtruksite, ir tas pats puslapis gali nebeiškilti.
        good: false
      - text: Ieškoti naršyklės istorijoje
        why: Tinka. Naršyklė prisimena kiekvieną atidarytą puslapį.
        good: true
      - text: Numoti ranka
        why: Gaila – puslapis tebėra istorijoje.
        good: false
  - title: Atidarykite istoriją
    kind: do
    only: [android]
    away: browser
    text: „Chrome“ naršyklės viršuje dešinėje paspauskite tris taškus (1), tada **Istorija** (2).
    image:
      src: media/shared/tabback/tabback-open-android.svg
      alt: 'Du telefonai, šalia kiekvieno padidinta jo dalis. 1 – padidintoje viršutinėje juostoje dešinėje apibrėžti trys taškai. 2 – padidintame meniu apibrėžta eilutė su laikrodžio ženklu.'
      marked: [Istorija]
    tip: Adreso eilutė telefono apačioje? Perbraukite ją aukštyn ir paspauskite **Istorija**.
  - title: Ieškokite pagal žodį
    kind: do
    only: [android]
    away: browser
    text: Viršuje dešinėje paspauskite didinamąjį stiklą (1). Įrašykite žodį iš to puslapio, pavyzdžiui, „blynai“, ir paspauskite rastą puslapį (2).
    image:
      src: media/shared/findhistory/search-android.svg
      alt: 'Du telefonai su naršyklės istorija. 1 – kairėje, viršuje dešinėje, apibrėžtas didinamasis stiklas. 2 – dešinėje, po įrašytu žodžiu, apibrėžtas pirmasis rastas puslapis.'
  - title: Atidarykite istoriją
    kind: do
    only: [iphone]
    away: browser
    text: „Safari“ naršyklės apačioje paspauskite knygos ženklą (1). Atsidariusio lango viršuje paspauskite laikrodį (2).
    image:
      src: media/shared/findhistory/open-iphone.svg
      alt: 'Du telefonai. 1 – kairėje, po puslapiu, tarp penkių ženklų apibrėžta atversta knyga. 2 – dešinėje, iškilusio lango viršuje, iš trijų ženklų apibrėžtas laikrodis.'
    tip: Apačioje tik adreso eilutė? Paspauskite tris taškus, tada eilutę su knygos ženklu.
  - title: Ieškokite pagal žodį
    kind: do
    only: [iphone]
    away: browser
    text: Sąrašo viršuje paspauskite paieškos laukelį (1). Jo nematote? Patraukite sąrašą žemyn. Įrašykite žodį iš to puslapio ir paspauskite rastą puslapį (2).
    image:
      src: media/shared/findhistory/search-iphone.svg
      alt: 'Naršyklės istorija telefone. 1 – viršuje apibrėžtas paieškos laukelis su įrašytu žodžiu. 2 – po juo apibrėžtas pirmasis rastas puslapis.'
  - title: Atidarykite istoriją
    kind: do
    only: [windows, chromebook]
    away: none
    text: Išbandykite čia pat. Laikydami nuspaustą Ctrl, paspauskite H (1). Atsidarys naršyklės istorija.
    image:
      src: media/shared/findhistory/keys-windows.svg
      alt: 'Klaviatūra. 1 – apibrėžti du klavišai: Ctrl apačioje kairėje ir klavišas su raide H.'
    tip: Neatsidarė? Viršuje dešinėje spustelėkite tris taškus, tada **Istorija** ir dar kartą **Istorija**.
  - title: Atidarykite istoriją
    kind: do
    only: [mac]
    away: none
    text: Išbandykite čia pat. Laikydami nuspaustą Cmd, paspauskite Y (1). Atsidarys naršyklės istorija.
    image:
      src: media/shared/findhistory/keys-mac.svg
      alt: '„Mac“ klaviatūra. 1 – apibrėžti du klavišai: Cmd apačioje su keturlapiu ženklu ir klavišas su raide Y.'
    tip: Neatsidarė? Ekrano viršuje, meniu juostoje, spustelėkite **Istorija** ir pasirinkite visą istoriją.
  - title: Ieškokite pagal žodį
    kind: do
    only: [windows, mac, chromebook]
    away: browser
    text: Viršuje esančiame paieškos laukelyje įrašykite žodį iš to puslapio (1). Spustelėkite rastą puslapį (2).
    image:
      src: media/shared/findhistory/search-computer.svg
      alt: 'Naršyklės istorija kompiuterio ekrane. 1 – viršuje apibrėžtas paieškos laukelis su įrašytu žodžiu. 2 – po juo apibrėžtas pirmasis rastas puslapis.'
---
Neprisimenate jokio žodžio? Istorija surūšiuota pagal dienas: slinkite iki dienos, kai matėte puslapį, ir peržiūrėkite pavadinimus. Puslapių, atidarytų inkognito lange, istorijoje nebus.

Kompiuteriu ar telefonu naudojatės ne vieni? Istoriją mato visi, kurie atidaro tą pačią naršyklę. Kaip ją ištrinti, parodo [130 pamoka](lesson:130-delete-history).
