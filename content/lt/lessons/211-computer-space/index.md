---
# Kompiuterio pamoka: atlaisvinti vietos diske. Ne mokinio tekstas. 33 pamoka (vieta telefone) – dvynė, 105 pamoka
# (failas iš šiukšlinės) ir 53 pamoka (atsisiuntimai) – kaimynės.
# Kodėl ši pamoka: diskas pilnas, todėl nebetelpa naujinimai ir nauji failai.
# Faktai (visi puslapiai atidaryti ir perskaityti 2026-12-26):
# - „Windows“, „Vietos diske atlaisvinimas“ (https://support.microsoft.com/lt-lt/windows/free-up-drive-space-in-windows-85529ccb-c365-490d-b548-831022bc9b32,
#   „Windows 10“ ir „Windows 11“, be datos): kai trūksta vietos, kompiuteris gali lėtėti ir nebeįdiegti naujinimų; didžiausi
#   failai paprastai būna vaizdo įrašų, muzikos, nuotraukų ir atsisiuntimų aplankuose; „Rikiuoti pagal“ › „Dydį“; ištrynus
#   failus, reikia ištuštinti šiukšlinę, tik tada atsilaisvina vieta.
# - „Windows“, „Disko vietos valdymas“ (https://support.microsoft.com/lt-lt/windows/manage-drive-space-with-storage-sense-654f6ada-7bfc-45e5-966b-e24aded96ad5):
#   „Pradžia“ › „Parametrai“ › „Sistema“ › „Saugykla“ › „Laikinieji failai“ › „Pašalinti failus“ (puslapis taip šalina ankstesnę
#   „Windows“ versiją; tas pats sąrašas skirtas visiems laikiniesiems failams).
# - „Atsisiuntimai“ laikinųjų failų sąraše: „Microsoft“ pagalbos puslapio, kuris tai sakytų, neradome. „Microsoft“ klausimų
#   svetainėje (https://learn.microsoft.com/en-us/answers/questions/6085962/how-to-delete-extra-files-in-laptop-computer, rašo
#   naudotojai): „Be careful with the Downloads option. It may delete your downloaded assignments, PDFs, pictures“. Todėl
#   žingsnis sako „jei“, o eilutės įrašytos į unverified.
# - „Windows“ šiukšlinė: dešiniuoju pelės mygtuku šiukšlinė darbalaukyje › „Ištuštinti šiukšlinę“, failai dingsta visam laikui
#   (https://support.microsoft.com/lt-lt/onenote/delete-onenote-notebook-from-your-windows-computer).
# - „Mac“ (https://support.apple.com/en-us/102624, 2026-10-16): „Apple“ meniu › „System Settings“ › „General“ › „Storage“; trinti
#   failus iš „Downloads“; vieta atsilaisvina tik ištuštinus šiukšlinę. Laikinuosius failus „macOS“ išvalo pati, kai prireikia
#   vietos (https://support.apple.com/guide/mac-help/optimize-storage-space-sysp4ee93ca4/mac); „System Data“ tvarko „macOS“, jos
#   turinio pačiam tvarkyti negalima (https://support.apple.com/guide/mac-help/find-and-delete-files-on-your-mac-syspf5a64aa6/27/mac/27).
#   Šiukšlinė: „Empty“ lango viršuje dešinėje › „Empty Trash“, ištuštinus nieko nebegrąžinsi
#   (https://support.apple.com/guide/mac-help/delete-files-and-folders-on-mac-mchlp1093/mac).
# - „Chromebook“ (https://support.google.com/chromebook/answer/1061547?hl=lt): laikas › „Nustatymai“ › „Sistemos nuostatos“ ›
#   „Saugyklos tvarkymas“; pritrūkus vietos, atsisiųsti failai gali būti ištrinti automatiškai; failus galima perkelti į
#   „Google“ diską. „Perkelti į šiukšliadėžę“: https://support.google.com/chromebook/answer/1700055?hl=lt. Mygtukas „Ištuštinti
#   šiukšliadėžę dabar“ – iš pačios sistemos eilučių (chromium.googlesource.com, ui_chromeos_strings_lt.xtb, 4176286497474237543).
# - Failų langas ir „Failai“ – kaip 53 pamokoje. „Windows“ meniu šiukšliadėžės ženklas – kaip 105 pamokoje.
# macOS neturi lietuviškos sąsajos, todėl jos žodžiai – angliški, skliaustuose (docs/style/lt.md).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/space/): kelias į saugyklą, atsisiuntimai su dideliu
# failu ir šiukšlinė kiekviename kompiuteryje, „Windows“ laikinųjų failų sąrašas su dviem varnelėmis, kurias reikia nuimti,
# o 1 klausimui – aplankas, kuriame vieno failo dydžio brūkšnys daug ilgesnis.
id: 211-computer-space
status: published
order: 481
group: device
reviewed: 2026-12-26
unverified: "„Windows“ ir „Chromebook“ žodžiai – iš „Microsoft“ ir „Google“ pagalbos bei sistemos eilučių, tikrame ekrane jų niekas nematė; kad laikinųjų failų sąraše būna „Atsisiuntimai“ ir „Šiukšlinė“, oficiali pagalba nemini; nematyta ir mygtuko „Ištuštinti šiukšliadėžę dabar“ vieta"
title: Atlaisvinkite vietos kompiuteryje
summary: Kompiuteris praneša, kad diskas pilnas? Pažiūrėkite, kas užima vietą, ištrinkite didelius nereikalingus failus ir ištuštinkite šiukšlinę.
minutes: 5
recipe: how-to
level: everyday
teaches: [computer-space]
uses: [find-download]
skills: {computer-space: Atlaisvinti vietos kompiuteryje}
platforms: [windows, mac, chromebook]
short:
  - '„Windows“ kompiuteryje atidarykite programą **Parametrai**, tada skiltis **Sistema**, **Saugykla**, **Laikinieji failai**. Nuimkite varneles prie eilučių „Atsisiuntimai“ ir „Šiukšlinė“, tada spustelėkite **Pašalinti failus**.'
  - 'Laikinuosius failus „Mac“ išvalo pats. Kas užima vietą, rodo sistemos nustatymai (**System Settings**): bendrieji (**General**), tada saugykla (**Storage**).'
  - „Chromebook“ kompiuteryje atidarykite programą **Nustatymai**, tada skiltis **Sistemos nuostatos**, **Saugyklos tvarkymas**.
  - Atsisiuntimų aplanke ištrinkite didelius failus, kuriuos atpažįstate ir kurių nebereikia.
  - Pabaigoje peržiūrėkite šiukšlinę ir ją ištuštinkite. Tik tada ištrinti failai atlaisvins vietą.
explain:
  diagram: flow
  parts:
    - {show: files, look: blue}
    - {show: trash, look: amber}
    - {show: house, mark: tick}
  alt: 'Iš kairės į dešinę: mėlyni failai, geltona šiukšliadėžė ir namas su žalia varnele.'
  lines:
    - Ištrintas failas – kaip daiktas, įmestas į šiukšlių dėžę namuose.
    - Kol dėžės neišnešate, daiktas tebėra namuose ir užima vietą.
    - Todėl jį dar galite išsiimti. Išnešę dėžę – nebe.
steps:
  - title: Ką galima trinti?
    kind: read
    text: Diskas pilnas, todėl nebetelpa nauji failai ir naujinimai. Trinkite tik tai, ką atpažįstate ir ko nebereikia.
    compare:
      - text: Atsisiųstas filmas, kurį jau pažiūrėjote
        why: Tinka. Filmai dideli, tad vienas ištrintas atlaisvina daug vietos.
        good: true
      - text: Nepažįstamas failas iš aplanko „Windows“ arba „System“
        why: Palikite. Šie aplankai priklauso pačiam kompiuteriui.
        good: false
      - text: „Valymo“ programa iš reklamos
        why: Nereikia. Kas užima vietą, parodo pats kompiuteris, o programa užimtų dar daugiau.
        good: false
  - title: Pažiūrėkite, kas užima vietą
    kind: do
    only: [windows]
    away: true
    text: Apačioje spustelėkite „Windows“ ženklą, tada krumpliaratį **Parametrai**. Kairėje spustelėkite **Sistema** (1), dešinėje – **Saugykla** (2). Matysite, kas užima daugiausia vietos.
    image:
      src: media/shared/space/storage-windows.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su ekrano ženklu. 2 – dešinėje apibrėžta eilutė su disko ženklu.'
      marked: [Sistema, Saugykla]
      unmarked: {Parametrai: earlier}
    tip: Krumpliaračio nematote? Tame pačiame lange parašykite „Parametrai“ ir paspauskite Enter.
  - title: Ištrinkite laikinuosius failus
    kind: do
    only: [windows]
    away: true
    text: Spustelėkite **Laikinieji failai** (1). Jei prie eilutės „Atsisiuntimai“ ar „Šiukšlinė“ yra varnelė (2), nuimkite ją, nes ten gali būti jūsų failų. Kitų varnelių nedėkite. Spustelėkite **Pašalinti failus** (3).
    image:
      src: media/shared/space/temp-windows.svg
      alt: 'Du langai. 1 – kairiajame apibrėžta eilutė su laikrodžiu. 2 – dešiniajame apibrėžtos dvi eilutės su varnelėmis: su rodykle žemyn ir su šiukšliadėže. 3 – virš jų apibrėžtas mėlynas mygtukas.'
      marked: [Laikinieji failai, Pašalinti failus]
    tip: Eilutės „Laikinieji failai“ nematote? Slinkite puslapį žemyn.
  - title: Ištrinkite didelius atsisiųstus failus
    kind: do
    only: [windows]
    away: true
    text: Apačioje spustelėkite geltoną aplanką, kairėje – **Atsisiuntimai** (1). Dešiniuoju pelės mygtuku spustelėkite didelį failą, kurį atpažįstate ir kurio nebereikia (2). Pasirinkite **šiukšliadėžės ženklą** arba „Naikinti“ (3).
    image:
      src: media/shared/space/downloads-windows.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. 2 – apibrėžtas failas su kino juosta ir ilgiausiu brūkšniu. 3 – atsidariusio meniu viršuje apibrėžtas šiukšliadėžės ženklas.'
      marked: [Atsisiuntimai, šiukšliadėžės ženklą]
    tip: Didžiausius failus norite matyti viršuje? Dešiniuoju pelės mygtuku spustelėkite tuščią vietą, tada „Rikiuoti pagal“ ir „Dydį“. Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais.
  - title: Pabaigoje ištuštinkite šiukšlinę
    kind: do
    only: [windows]
    away: true
    text: Laikydami nuspaustą „Windows“ klavišą, paspauskite D – matysite darbalaukį. Du kartus spustelėkite **Šiukšlinė** (1). Nėra nieko reikalingo? Ištuštinę failų nebegrąžinsite. Uždarykite langą, šiukšlinę spustelėkite dešiniuoju mygtuku, pasirinkite **Ištuštinti šiukšlinę** (2) ir patvirtinkite.
    image:
      src: media/shared/space/bin-windows.svg
      alt: 'Kompiuterio darbalaukis. 1 – viršuje kairėje apibrėžta pilna šiukšlinė. 2 – atsidariusiame meniu apibrėžta eilutė su šiukšliadėžės ženklu.'
      marked: [Šiukšlinė, Ištuštinti šiukšlinę]
    tip: Radote reikalingą failą? Pirma jį [grąžinkite](lesson:105-restore-deleted-file).
  - title: Atidarykite nustatymus
    kind: do
    only: [mac]
    away: true
    text: Ekrano viršuje kairėje spustelėkite obuolį (1), tada – sistemos nustatymus (**System Settings**) (2).
    image:
      src: media/shared/space/settings-mac.svg
      alt: 'Ekrano viršus. 1 – kairėje apibrėžtas obuolys. 2 – po juo atsidariusiame meniu apibrėžta eilutė.'
      marked: [System Settings]
    tip: Obuolio nematote? Nuveskite pelės žymeklį į patį ekrano viršų.
  - title: Pažiūrėkite, kas užima vietą
    kind: do
    only: [mac]
    away: true
    text: Kairėje spustelėkite bendruosius nustatymus (**General**) (1), dešinėje – saugyklą (**Storage**) (2). Matysite, kas užima daugiausia vietos. Laikinuosius failus „Mac“ išvalo pats, kai prireikia vietos.
    image:
      src: media/shared/space/storage-mac.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su krumpliaračiu. 2 – dešinėje apibrėžta eilutė su disko ženklu.'
      marked: [General, Storage]
    tip: Daug vietos užima „System Data“? Tai paties kompiuterio failai, juos tvarko jis pats.
  - title: Ištrinkite didelius atsisiųstus failus
    kind: do
    only: [mac]
    away: true
    text: Apatinėje juostoje spustelėkite dviejų spalvų veidą, tada atsisiuntimus (**Downloads**) (1). Dešiniuoju pelės mygtuku spustelėkite didelį failą, kurį atpažįstate ir kurio nebereikia (2). Perkelkite jį į šiukšlinę (**Move to Trash**) (3).
    image:
      src: media/shared/space/downloads-mac.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. 2 – apibrėžtas failas su kino juosta ir ilgiausiu brūkšniu. 3 – atsidariusiame meniu apibrėžta eilutė su šiukšliadėžės ženklu.'
      marked: [Downloads, Move to Trash]
    tip: Pelė be dešiniojo mygtuko? Laikydami nuspaustą Control, spustelėkite failą.
  - title: Pabaigoje ištuštinkite šiukšlinę
    kind: do
    only: [mac]
    away: true
    text: Vieta atsilaisvins tik dabar. Apatinės juostos gale spustelėkite šiukšlinę (1). Ar joje nėra nieko reikalingo? Ištuštinę failų nebegrąžinsite. Spustelėkite ištuštinimo mygtuką (**Empty**) (2) ir patvirtinkite (**Empty Trash**) (3).
    image:
      src: media/shared/space/bin-mac.svg
      alt: 'Šiukšlinės langas. 1 – apatinės juostos gale apibrėžta šiukšlinė. 2 – lango viršuje dešinėje apibrėžtas mygtukas. 3 – mažame lange apibrėžtas raudonas mygtukas.'
      marked: [Empty, Empty Trash]
    tip: Radote reikalingą failą? Pirma jį [grąžinkite](lesson:105-restore-deleted-file).
  - title: Atidarykite nustatymus
    kind: do
    only: [chromebook]
    away: true
    text: Apačioje dešinėje spustelėkite laiką (1). Atsidariusiame lange spustelėkite krumpliaratį **Nustatymai** (2).
    image:
      src: media/shared/space/settings-chromebook.svg
      alt: 'Ekrano kampas. 1 – apačioje dešinėje apibrėžtas laikas 10:42. 2 – virš jo atsidariusiame lange apibrėžtas krumpliaratis.'
      marked: [Nustatymai]
  - title: Pažiūrėkite, kas užima vietą
    kind: do
    only: [chromebook]
    away: true
    text: Spustelėkite **Sistemos nuostatos** (1), tada **Saugyklos tvarkymas** (2). Matysite, kas užima vietą. Kai jos labai trūksta, „Chromebook“ gali pats ištrinti atsisiųstus failus. Reikalingus laikykite „Google“ diske.
    image:
      src: media/shared/space/storage-chromebook.svg
      alt: 'Nustatymų langas. 1 – kairėje apibrėžta eilutė su krumpliaračiu. 2 – dešinėje apibrėžta eilutė su disko ženklu.'
      marked: [Sistemos nuostatos, Saugyklos tvarkymas]
    tip: Nerandate? Nustatymų viršuje esančiame paieškos laukelyje įrašykite „saugykla“.
  - title: Ištrinkite didelius atsisiųstus failus
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ spustelėkite **Atsisiuntimai** (1). Dešiniuoju pelės mygtuku spustelėkite didelį failą, kurį atpažįstate ir kurio nebereikia (2). Pasirinkite **Perkelti į šiukšliadėžę** (3).
    image:
      src: media/shared/space/downloads-chromebook.svg
      alt: 'Failų langas. 1 – kairėje apibrėžta eilutė su rodykle žemyn. 2 – apibrėžtas failas su kino juosta ir ilgiausiu brūkšniu. 3 – atsidariusiame meniu apibrėžta eilutė su šiukšliadėžės ženklu.'
      marked: [Atsisiuntimai, Perkelti į šiukšliadėžę]
    tip: Kur „Failai“? Apačioje kairėje spustelėkite apskritimą ir raskite programą su aplanko piktograma. Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais.
  - title: Pabaigoje ištuštinkite šiukšliadėžę
    kind: do
    only: [chromebook]
    away: true
    text: Programoje „Failai“ spustelėkite **Šiukšliadėžė** (1). Ar joje nėra nieko reikalingo? Ištuštinę failų nebegrąžinsite. Spustelėkite **Ištuštinti šiukšliadėžę dabar** (2) ir patvirtinkite.
    image:
      src: media/shared/space/bin-chromebook.svg
      alt: 'Failų langas. 1 – kairėje apačioje apibrėžta eilutė su šiukšliadėžės ženklu. 2 – viršuje dešinėje apibrėžtas mygtukas.'
      marked: [Šiukšliadėžė, Ištuštinti šiukšliadėžę dabar]
    tip: Radote reikalingą failą? Pirma jį [grąžinkite](lesson:105-restore-deleted-file).
---
Vietos vis dar trūksta? Peržiūrėkite ir vaizdo įrašų bei nuotraukų aplankus. Failus, kuriuos norite pasilikti, galite perkelti į USB atmintinę.
