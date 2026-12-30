---
# Saugumo pamoka: „Chrome“ užblokavo atsisiunčiamą failą kaip pavojingą ar įtartiną – palikti, kaip yra, ir vis tiek
#   nesisiųsti; patikrinti, ar įjungta „Chrome“ apsauga. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčių laiškai ir puslapiai iš anksto „įspėja“, kad naršyklė gali blokuoti, ir liepia failą
#   atsisiųsti vis tiek. Kaimynės: 141 (netikras „virusų“ puslapis), 04 (sukčiai), 300 („Windows“ apsauga).
# Faktai (skaityta 2026-12-28):
# - „Chrome“ pagalba 6261569 (lietuviškai ir angliškai): kai „Chrome“ užblokuoja atsisiuntimą, jūs apsaugoti ir nieko
#   daryti nereikia; „Ištrinti iš istorijos“ pašalina įspėjimą; nieko nedarius, po valandos jis pašalinamas iš istorijos
#   pats; rekomenduojama „Atšaukti atsisiuntimą“, ne „Atsisiųsti įtartiną failą“.
# - Užrašai iš „Chromium“ lietuviško vertimo (lt.pak; „Chrome“ naudoja tą patį): „Užblokuotas pavojingas
#   atsisiuntimas“, „Užblokuotas įtartinas atsisiuntimas“, „Ištrinti iš istorijos“, „Vis tiek atsisiųsti“,
#   „Atsisiųsti pavojingą failą“; nustatymai „Privatumas ir sauga“ › „Sauga“ › „Saugus naršymas“: „Sustiprinta
#   apsauga“, „Įprasta apsauga“, „Apsaugos nėra (nerekomenduojama)“.
# Paveikslėliai – piešiniai be žodžių (media/shared/chromedl/).
id: 452-dangerous-download
status: published
unverified: "užrašai paimti iš „Chromium“ lietuviško vertimo; ekranai nupiešti pagal pagalbą"
order: 721
group: safe
reviewed: 2026-12-28
title: „Chrome“ užblokavo pavojingą failą? Palikite, kaip yra
summary: Atsisiunčiant failą, „Chrome“ pranešė, kad jis pavojingas, ir jį užblokavo? Naršyklė jus apsaugojo – nieko daryti nereikia. Tik įspėjimo neapeikite.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [download-warning]
skills: {download-warning: Suprasti naršyklės įspėjimą apie pavojingą failą}
platforms: [windows, mac, chromebook]
short:
  - „Chrome“ užblokavo failą ir pranešė, kad jis pavojingas? Failas neatsisiųstas – kompiuteris saugus.
  - Nieko daryti nereikia. Įspėjimas po valandos dings pats, o spustelėję „Ištrinti iš istorijos“ jį pašalinsite iš karto.
  - Mygtuko „Vis tiek atsisiųsti“ nespustelėkite, net jei laiške ar puslapyje to prašoma.
  - Laukėte šio failo? Atsisiųskite jį iš įmonės ar įstaigos svetainės, kurios adresą įrašysite patys.
steps:
  - title: Kaip tai atrodo
    kind: read
    text: Norėjote atsisiųsti failą, bet viršuje dešinėje užsidegė raudonas atsisiuntimo ženklas. Sąraše matyti raudonas trikampis ir užrašas „Užblokuotas pavojingas atsisiuntimas“ arba „Užblokuotas įtartinas atsisiuntimas“ (1). „Chrome“ failo neatsisiuntė.
    image:
      src: media/shared/chromedl/blocked.svg
      alt: 'Naršyklė nešiojamajame kompiuteryje. Viršuje dešinėje – raudonas atsisiuntimo ženklas, po juo atidarytas sąrašas. 1 – apibrėžta eilutė su raudonu trikampiu ir raudonu brūkšniu.'
  - title: Ką daryti?
    kind: read
    text: Laiške rašoma, kad naršyklė gali įspėti, bet failą vis tiek reikia atsisiųsti.
    compare:
      - text: Vis tiek atsisiųsti failą
        why: Taip dažnai prašo sukčiai. Toks failas gali pavogti slaptažodžius ar užrakinti kompiuterį.
        good: false
      - text: Palikti failą užblokuotą
        why: Tinka. Laiškas gali būti apgaulė – paskambinkite siuntėjui numeriu, kurį žinote patys.
        good: true
  - title: Patikrinkite, ar apsauga įjungta
    kind: do
    away: browser
    text: Naršyklės „Chrome“ viršuje dešinėje spustelėkite tris taškus, tada „Nustatymai“. Kairėje spustelėkite **Privatumas ir sauga** (1), tada „Sauga“. Turi būti pažymėta **Įprasta apsauga** (2) arba „Sustiprinta apsauga“.
    image:
      src: media/shared/chromedl/protection.svg
      alt: 'Naršyklės nustatymai. 1 – kairėje apibrėžta sąrašo eilutė su skydo ženklu. 2 – dešinėje, tarp trijų pasirinkimų, apibrėžtas pažymėtas vidurinis.'
      marked: [Privatumas ir sauga, Įprasta apsauga]
    tip: Pažymėta „Apsaugos nėra“? Pasirinkite „Įprasta apsauga“ – kitaip „Chrome“ apie pavojingus failus neįspės.
---
Laukėte šio failo? Įspėjimo vis tiek neapeikite. Įrašykite įmonės ar įstaigos adresą patys ir atsisiųskite failą iš jų svetainės. „Chrome“ vėl blokuoja? Paskambinkite jiems sutartyje ar jų svetainėje nurodytu numeriu.

„Windows“ kompiuteryje dar [patikrinkite, ar jis apsaugotas nuo virusų](lesson:300-windows-security). Kaip atpažinti sukčių laiškus ir skambučius, rodo [pamoka apie sukčius](lesson:04-scams).
