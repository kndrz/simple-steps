---
# Saugumo pamoka: „Android“ telefone patikrinti, ar įjungta „Google Play Protect“. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės bijo virusų ir iš reklamų diegia „valymo“ ar „antivirusines“ programėles, nors telefone jau
# yra apsauga, kuri tikrina programėles. 300 pamoka (kompiuteris, „Windows“ sauga) – tas pats kompiuteriui.
# Faktai (skaityta 2026-12-27): „Google Play“ pagalba lietuviškai (https://support.google.com/googleplay/answer/2812853?hl=lt):
# „Google Play Protect“ tikrina programas ir įrenginius, ar nėra žalingos elgsenos, ir periodiškai nuskaito įrenginį;
# „Atidarykite „Google Play“ parduotuvės programą“, „Viršuje dešinėje palieskite profilio piktogramą“, „Palieskite
# Play Protect ir tada „Nustatymai““ (krumpliaratis viršuje dešinėje), „Įjunkite arba išjunkite parinktį Nuskaityti
# programas naudojant „Play Protect““. Radusi žalingą programą, ji gali atsiųsti pranešimą („palieskite pranešimą,
# tada – Pašalinti“), išjungti programą ar ją pašalinti. „Valymo“ programėlės iš reklamų – patarimas, ne „Google“ žodžiai.
# Šalia: 34 (įdiegti programėlę), 141 (netikras pranešimas apie virusą), 300 („Windows“ sauga, PR 471).
# Paveikslėliai – piešiniai be žodžių (media/shared/playprotect/): „Google Play“ su profilio meniu; „Play Protect“
# ekranas ir nustatymai su jungikliu.
id: 344-play-protect
status: published
order: 613
group: safe
reviewed: 2026-12-27
title: Bijote virusų „Android“ telefone? Patikrinkite „Play Protect“
summary: Telefone jau yra apsauga – „Google Play Protect“. Ji tikrina programėles ir įspėja apie pavojingas. Patikrinkite, ar ji įjungta.
minutes: 2
recipe: how-to
level: everyday
teaches: [play-protect]
uses: [install-app]
skills: {play-protect: Patikrinti „Play Protect“ apsaugą}
platforms: [android]
short:
  - Atidarykite „Google Play“ ir viršuje dešinėje paspauskite savo profilio piktogramą.
  - Paspauskite **Play Protect**, tada krumpliaratį viršuje dešinėje.
  - Jungiklis **Nuskaityti programas naudojant „Play Protect“** turi būti įjungtas.
  - „Valymo“ ar „antivirusinių“ programėlių iš reklamų nediekite – apsauga jau yra.
steps:
  - title: Apsauga jau telefone
    kind: read
    text: „Android“ telefone jau yra apsauga „Google Play Protect“. Ji tikrina programėles ir įspėja, radusi pavojingą. Reklama siūlo „išvalyti virusus“? Dažniausiai tai apgaulė.
    compare:
      - text: Įdiegti „valymo“ programėlę iš reklamos
        why: Dažnai pati tokia programėlė rodo reklamas ar renka duomenis.
        good: false
      - text: Patikrinti, ar įjungta „Play Protect“
        why: Tinka. Ši apsauga jau yra telefone ir nieko nekainuoja.
        good: true
  - title: Atidarykite „Play Protect“
    kind: do
    away: true
    text: Atidarykite „Google Play“. Viršuje dešinėje paspauskite savo profilio piktogramą (1), tada **Play Protect** (2).
    image:
      src: media/shared/playprotect/open.svg
      alt: 'Du telefonai. Kairėje – programėlių parduotuvė, 1 – viršuje dešinėje apibrėžta apvali profilio piktograma. Dešinėje – meniu, 2 – apibrėžta eilutė su skydo ženklu.'
      marked: [Play Protect]
  - title: Patikrinkite jungiklį
    kind: do
    away: true
    text: Viršuje dešinėje paspauskite krumpliaratį (1). Jungiklis **Nuskaityti programas naudojant „Play Protect“** (2) turi būti įjungtas.
    image:
      src: media/shared/playprotect/switch.svg
      alt: 'Du telefonai. Kairėje – ekranas su žaliu skydu, 1 – viršuje dešinėje apibrėžtas krumpliaratis. Dešinėje – nustatymai, 2 – apibrėžtas įjungtas mėlynas jungiklis.'
      marked: [Nuskaityti programas naudojant „Play Protect“]
---
Radusi pavojingą programėlę, „Play Protect“ atsiųs pranešimą. Paspauskite jį, tada **Pašalinti**. Kartais apsauga pati išjungia ar pašalina pavojingą programėlę.

Programėles diekitės tik iš „Google Play“. Kaip tai daryti saugiai, rodo pamoka [„Įsidiekite programėlę“](lesson:34-install-app).
