---
# Pamoka: „Windows“ sustojo dėl klaidos – visas ekranas mėlynas ar juodas su baltu tekstu. Palaukti, kol kompiuteris
#   pasileis iš naujo; kartojasi – ištraukti naują įrenginį ir atnaujinti „Windows“. Ne mokinio tekstas.
# Kodėl ši pamoka: toks ekranas išgąsdina – žmonės traukia laidą iš lizdo, spaudo klavišus ar galvoja, kad kompiuteris
#   sugedo. Dažniausiai jis pasileidžia pats ir veikia toliau. Šalia – 141 (netikras „viruso“ puslapis su telefono
#   numeriu), 144 (atnaujinti kompiuterį), 449 („Word“ kopija po klaidos).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ pagalba lietuviškai „„Windows“ netikėto paleidimo iš naujo ir stabdymo kodo klaidų trikčių diagnostika“
#   (17075, atnaujinta 2026-10-04): pranešimas „Jūsų įrenginys susidūrė su problema ir jį reikia paleisti iš naujo“,
#   apačioje stabdymo kodas (pvz., MEMORY_MANAGEMENT); „juodas ekranas arba BSOD“ (mėlynas ekranas); „Windows“ bus
#   paleista iš naujo automatiškai; „Daugeliu atvejų … problema išsprendžiama paleidus iš naujo ir nereikia imtis jokių
#   papildomų veiksmų.“ Jei kartojasi: „Pašalinkite visą naują aparatūrą“, įdiegti naujinimus, palikti 10–15 % laisvos vietos.
# - Angliškame to paties straipsnio variante (atnaujinta 2026-11-26): naujose „Windows 11“ versijose ekranas juodas,
#   senesnėse – mėlynas.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/crash/; antrajame „do“ žingsnyje – 449 pamokos piešinys
#   media/shared/wordrec/pane.svg. Šalies faktų nėra.
id: 447-crash-screen
status: published
order: 716
group: device
reviewed: 2026-12-28
title: Visas ekranas tapo mėlynas ar juodas? Palaukite – kompiuteris pasileis iš naujo
summary: Ekranas staiga tapo mėlynas ar juodas, jame baltas tekstas apie problemą? Tai „Windows“ sustojo dėl klaidos. Nieko nespauskite – kompiuteris pasileis iš naujo pats.
minutes: 2
recipe: how-to
level: everyday
teaches: [crash-screen]
skills: {crash-screen: 'Žinoti, ką daryti, kai „Windows“ sustoja dėl klaidos'}
uses: [update-computer]
platforms: [windows]
short:
  - Visas ekranas mėlynas ar juodas, jame baltas tekstas? „Windows“ sustojo dėl klaidos.
  - Nieko nespauskite – kompiuteris pasileis iš naujo pats.
  - Paskui atidarykite programą, kurioje dirbote, ir patikrinkite, ar darbas išliko.
  - Klaida kartojasi? Ištraukite neseniai prijungtą įrenginį ir atnaujinkite „Windows“.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Visas ekranas staiga tapo mėlynas ar juodas. Jame baltomis raidėmis parašyta: „Jūsų įrenginys susidūrė su problema ir jį reikia paleisti iš naujo“ (1). Tai „Windows“ sustojo dėl klaidos.
    image:
      src: media/shared/crash/screen.svg
      alt: 'Du kompiuterių ekranai: kairysis mėlynas, dešinysis juodas. Abiejuose balto teksto eilutės. 1 – apibrėžtos dešiniojo ekrano viršutinės eilutės.'
  - title: Ką darote?
    kind: read
    text: |
      Rašote laišką, ir ekranas staiga tampa toks. Ką darote?
    compare:
      - text: Ištraukiu kompiuterio laidą iš lizdo
        why: Ne. Kompiuteris tvarkosi pats – leiskite jam baigti.
        good: false
      - text: Palaukiu, kol kompiuteris pasileis iš naujo
        why: Tinka. Dažniausiai po to viskas veikia, ir nieko daugiau daryti nereikia.
        good: true
  - title: Palaukite
    kind: do
    away: none
    text: Nieko nespauskite. Kompiuteris surinks informaciją apie klaidą ir pasileis iš naujo pats (1).
    image:
      src: media/shared/crash/wait.svg
      alt: 'Kairėje – kompiuteris su juodu klaidos ekranu. Rodyklė į dešinę. Dešinėje – tas pats kompiuteris, ekrane „Windows“ ženklas. 1 – apibrėžti po juo besisukantys taškai.'
  - title: Patikrinkite, ar darbas išliko
    kind: do
    away: true
    text: Kompiuteriui pasileidus, atidarykite programą, kurioje dirbote. „Word“ kairėje parodys išsaugotas kopijas (1) – spustelėkite naujausią (2).
    image:
      src: media/shared/wordrec/pane.svg
      alt: '„Word“ langas. 1 – kairėje apibrėžtas siauras sąrašas su dviem failais. 2 – apibrėžtas viršutinio failo laikas.'
    tip: Ko programa nespėjo išsaugoti, gali tekti parašyti iš naujo.
  - title: Klaida kartojasi?
    kind: do
    away: none
    text: Ekranas pasirodo vėl ir vėl? Ištraukite neseniai prijungtą įrenginį (1) – spausdintuvo laidą, kamerą ar USB atmintinę.
    image:
      src: media/shared/crash/unplug.svg
      alt: 'Nešiojamasis kompiuteris. 1 – apibrėžta iš šono ištraukiama USB atmintinė.'
    tip: Tada atnaujinkite „Windows“. Nepadėjo? Nufotografuokite klaidos ekraną telefonu ir neškite kompiuterį į taisyklą – apačioje parašytas klaidos kodas padės meistrui.
---
Kaip atnaujinti „Windows“, rodo pamoka [„Atnaujinkite kompiuterį“](lesson:144-update-computer).

„Word“ užsidarė nespėjus išsaugoti? Padės pamoka [„„Word“ užsidarė, o dokumento neišsaugojote? Atidarykite „Word“ vėl“](lesson:449-word-recover).

Mėlyname naršyklės lange rodomas telefono numeris ir liepiama skambinti? Tai apgavystė – tikras „Windows“ klaidos ekranas telefono numerio nerodo. Kaip tokį langą uždaryti, rodo pamoka [„Puslapyje rašoma, kad kompiuteryje virusas? Uždarykite jį“](lesson:141-fake-virus-page).
