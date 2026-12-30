---
# Kompiuterio pamoka: užpildyti PDF formą kompiuteryje ir ją išsaugoti. Ne mokinio tekstas.
# Kodėl ši pamoka: įstaigos siunčia formas PDF; pradedantieji spausdina, pildo ranka ir skenuoja arba prirašo
# formą, o išsaugoti pamiršta. 129 pamoka (skenavimas) ir 131 pamoka (ZIP) – greta, siuntimas – 51 pamoka.
# Faktai (skaityta 2026-12-26):
# - „Windows“: PDF atsidaro „Microsoft Edge“; laukeliai pildomi spustelėjus, išsaugoma diskelio ženklu viršuje
#   (https://www.microsoft.com/en-us/edge/learning-center/how-to-use-pdf-reader-in-microsoft-edge); jis įrašo ant viršaus,
#   todėl mokome šalia esantį „Įrašyti kaip“ (diskelis su pieštuku).
# - „Mac“: PDF atsidaro „Preview“; File › Save įrašo ant viršaus, todėl File › Export as PDF… (angliškai, kaip 107 pamokoje).
# - „Chromebook“: PDF atsidaro programoje „Galerija“; „Save“ viršuje dešinėje
#   (https://support.google.com/chromebook/answer/12453461). Lietuviško mygtuko žodžio nematėme – aprašomas.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/pdf/).
id: 132-fill-pdf
status: published
order: 372
group: life
reviewed: 2026-12-26
unverified: "„Edge“ mygtuko „Įrašyti kaip“ ir „Chromebook“ programos „Galerija“ mygtuko „Išsaugoti“ lietuviškai tikrame ekrane niekas nematė"
title: Užpildykite PDF formą kompiuteryje
summary: Gavote PDF formą? Užpildykite ją tiesiai kompiuteryje ir išsaugokite – spausdinti nereikia.
minutes: 3
recipe: how-to
level: everyday
teaches: [fill-pdf]
skills: {fill-pdf: Užpildyti PDF formą}
uses: [type-text]
platforms: [windows, mac, chromebook]
short:
  - Dukart spustelėkite PDF – jis atsidarys.
  - Spustelėkite laukelį ir rašykite. Į kitą laukelį pereisite klavišu Tab.
  - Baigę išsaugokite failą nauju pavadinimu, su pavarde – jį ir siųsite.
  - Atidarykite naująjį failą ir patikrinkite, ar įrašai liko.
steps:
  - title: Gavote PDF formą
    kind: read
    text: |
      Seniūnija atsiuntė prašymo formą PDF formatu. Ją reikia užpildyti ir grąžinti.
    compare:
      - text: Išspausdinti, užpildyti ranka ir nuskenuoti
        why: Ilgai truks, o ranka rašytą tekstą sunkiau perskaityti.
        good: false
      - text: Užpildyti tiesiai kompiuteryje
        why: Tinka. Spustelite laukelį ir rašote.
        good: true
  - title: Užpildykite laukelius
    kind: do
    away: true
    sensitive: true
    text: Dukart spustelėkite PDF failą. Spustelėkite pirmą laukelį (1) ir rašykite. Į kitą laukelį pereisite klavišu Tab arba jį spustelėję.
    image:
      src: media/shared/pdf/pdf-fill.svg
      alt: 'Atidarytas dokumentas su keturiais melsvais laukeliais. 1 – apibrėžtas pirmasis laukelis su tekstu ir mirksinčiu brūkšneliu.'
    tip: Atsiųstą PDF rasite aplanke „Atsisiuntimai“ („Mac“ – „Downloads“) – kaip jį rasti, rodo 53 pamoka. Įdiegta „Adobe Acrobat Reader“? Tada PDF atsidarys šioje programoje – pildoma lygiai taip pat.
  - title: Išsaugokite
    kind: do
    only: [windows]
    away: true
    sensitive: true
    text: Viršuje dešinėje spustelėkite **Įrašyti kaip** (1) – diskelį su pieštuku. Palikite aplanką „Atsisiuntimai“, prie failo pavadinimo pridėkite savo pavardę ir spustelėkite „Įrašyti“.
    image:
      src: media/shared/pdf/pdf-save-windows.svg
      alt: 'Atidarytas dokumentas. Viršuje dešinėje du diskelio ženklai, 1 – apibrėžtas antrasis, su pieštuku.'
      marked: [Įrašyti kaip]
    tip: Atsidarė „Adobe Acrobat Reader“? Viršuje kairėje spustelėkite „Menu“, tada „Save as“ – ši programa lietuviškai nekalba.
  - title: Išsaugokite
    kind: do
    only: [mac]
    away: true
    sensitive: true
    text: Viršuje spustelėkite **File** (1), tada **Export as PDF** (2). Prie failo pavadinimo pridėkite savo pavardę, palikite tą patį aplanką ir spustelėkite „Save“.
    image:
      src: media/shared/pdf/pdf-save-mac.svg
      alt: 'Viršutinė meniu juosta, 1 – apibrėžta antra eilutės dalis. 2 – atsidariusiame meniu apibrėžta viena eilutė.'
      marked: [File, Export as PDF]
    tip: „Mac“ įrašo ir į senąjį failą – siųskite tą su pavarde.
  - title: Išsaugokite
    kind: do
    only: [chromebook]
    away: true
    sensitive: true
    text: Viršuje dešinėje spustelėkite rodyklę šalia mėlyno mygtuko „Išsaugoti“ (1). Išsaugokite nauju pavadinimu – prie jo pridėkite savo pavardę.
    image:
      src: media/shared/pdf/pdf-save-chromebook.svg
      alt: 'Atidarytas dokumentas. Viršuje dešinėje mėlynas mygtukas, 1 – apibrėžta rodyklė jo dešinėje pusėje.'
    tip: Paspaudus patį mėlyną mygtuką, tuščia forma bus perrašyta.
  - title: Atidarykite naują failą
    kind: do
    away: true
    sensitive: true
    text: Aplanke, kur išsaugojote, dukart spustelėkite naują failą su pavarde (1). Įrašai turi būti likę.
    image:
      src: media/shared/pdf/pdf-reopen.svg
      alt: 'Failų langas su dviem dokumentais. 1 – apibrėžtas antrasis, su mėlynomis eilutėmis.'
    tip: Atsidaro tuščias? Tikriausiai atidarėte senąjį failą iš laiško. Ieškokite to su pavarde.
---
Spustelite, o laukelio nėra? Tai nuskenuotas lapas, ne forma. Tada išspausdinkite, užpildykite ranka ir nuskenuokite telefonu. Kaip išsiųsti užpildytą formą, rodo 51 pamoka.
