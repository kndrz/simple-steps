---
# Kompiuterio pamoka: svetainėje spustelėjote mygtuką, bet niekas neatsidarė, nes „Chrome“ užblokavo naują
#   (iššokantįjį) langą. Kaip leisti jį vienai patikimai svetainei. Ne mokinio tekstas.
# Kodėl ši pamoka: banko, įstaigos ar parduotuvės svetainė mokėjimo, prisijungimo ar spausdinimo langą atidaro
#   atskirai, o „Chrome“ jį užblokuoja. Žmogus spaudžia vėl ir vėl, bet nieko nevyksta. Kaimynės: 452, 04.
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba 95472 (lietuviškai): adreso juostoje spustelėti užblokuoto iššokančiojo lango ženklą; norint
#   pamatyti langą vieną kartą – spustelėti jo nuorodą; visada leisti – „Visada leisti iššokančiuosius [svetainės]
#   langus ir peradresavimus“, tada „Atlikta“. „Ne visi iššokantieji langai yra skelbimai ar šlamštas.“
# - Ekrano žodžiai – iš „Chromium“ lietuviško vertimo: ženklas „Iššokantysis langas užblokuotas“; langelyje
#   „Šiame puslapyje iššokantieji langai buvo užblokuoti.“, „Visada leisti rodyti iššokančiuosius langus ir
#   peradresavimus iš $1“, „Toliau blokuoti“, mygtukas „Atlikta“.
# Paveikslėliai – piešiniai be žodžių (media/shared/popup/).
id: 461-allow-popup
status: published
unverified: "užrašai paimti iš „Chromium“ lietuviško vertimo; ekranai nupiešti pagal pagalbą"
order: 730
group: internet
reviewed: 2026-12-28
title: Svetainėje niekas neatsidaro? Leiskite jai atidaryti naują langą
summary: Spustelėjote svetainėje mygtuką, bet nieko neįvyko? Gali būti, kad „Chrome“ užblokavo naują langą. Leiskite naujus langus tik tai svetainei.
minutes: 3
recipe: how-to
level: everyday
teaches: [allow-popup]
skills: {allow-popup: Leisti patikimai svetainei atidaryti naują langą}
platforms: [windows, mac, chromebook]
short:
  - Spustelėjote svetainėje mygtuką, bet niekas neatsidarė? Pažiūrėkite į adreso eilutės dešinį kraštą.
  - Ten perbraukto lango ženklas? Vadinasi, „Chrome“ užblokavo naują langą, kurį svetainė norėjo atidaryti.
  - Spustelėkite ženklą, pažymėkite „Visada leisti…“ ir spustelėkite **Atlikta**. Tada svetainės mygtuką spustelėkite dar kartą.
  - Leiskite tik svetainei, kuria pasitikite. Pavyzdžiui, bankui, įstaigai ar parduotuvei, kurioje perkate.
steps:
  - title: Mygtukas neveikia?
    kind: read
    text: Parduotuvės svetainėje spustelėjote „Mokėti“, bet niekas neatsidarė. Ką daryti?
    compare:
      - text: Spustelėti mygtuką vėl ir vėl
        why: Nepadės. „Chrome“ kaskart užblokuos naują langą, kurį svetainė nori atidaryti.
        good: false
      - text: Pažiūrėti į adreso eilutę
        why: Tinka. Jei ten perbraukto lango ženklas, tą langą galite leisti.
        good: true
  - title: Spustelėkite ženklą
    kind: do
    away: browser
    text: Adreso eilutės dešinėje spustelėkite perbraukto lango ženklą (1). Atsidarys nedidelis langas, kuriame parašyta, kad iššokantieji langai buvo užblokuoti.
    image:
      src: media/shared/popup/blocked.svg
      alt: 'Naršyklė nešiojamajame kompiuteryje, joje parduotuvės puslapis su mėlynu mygtuku. 1 – adreso eilutės dešinėje apibrėžtas perbraukto lango ženklas.'
    tip: Ženklo nėra? Vadinasi, „Chrome“ nieko neužblokavo. Palaukite kelias sekundes ir pabandykite dar kartą.
  - title: Leiskite šiai svetainei
    kind: do
    away: browser
    text: Spustelėkite eilutę „Visada leisti rodyti iššokančiuosius langus ir peradresavimus iš…“ (1). Tada spustelėkite **Atlikta** (2).
    image:
      src: media/shared/popup/allow.svg
      alt: 'Tas pats puslapis, dešinėje atidarytas nedidelis langas. 1 – apibrėžta pirmoji iš dviejų pasirinkimo eilučių, ji pažymėta. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
      marked: [Atlikta]
    tip: Naujo lango nelaukėte? Palikite „Toliau blokuoti“. Taip „Chrome“ sulaiko ir apgaulingas reklamas.
  - title: Spustelėkite dar kartą
    kind: do
    away: browser
    text: Svetainėje dar kartą spustelėkite tą patį mygtuką (1). Dabar naujas langas atsidarys (2).
    image:
      src: media/shared/popup/again.svg
      alt: 'Tas pats puslapis. 1 – kairėje apibrėžtas mėlynas mygtukas. 2 – dešinėje apibrėžtas virš puslapio atsidaręs naujas langas su žaliu mygtuku.'
---
Ne visi nauji langai – reklamos. Bet jei svetainė jų rodo daug ir jūs jų nelaukėte, geriau uždarykite ją. Kaip atpažinti apgaulę, rasite [pamokoje apie sukčius](lesson:04-scams).
