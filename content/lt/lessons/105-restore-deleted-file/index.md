---
# Įrenginio pamoka: grąžinti netyčia ištrintą failą iš šiukšlinės kompiuteryje. Ne mokinio tekstas. 54 pamoka
# (ištrinta nuotrauka telefone) – kaimynė.
# Faktai (2026-12-26):
# - „Windows“: šiukšlinė lietuviškai – „Šiukšlinė“ („Microsoft“ pagalba lietuviškai, „Recover lost files on Windows“:
#   „atkurti iš šiukšlinės“, https://support.microsoft.com/lt-lt/windows/recover-lost-files-on-windows-10-61f5b28a-f5b8-3cc2-0f8e-a63cb4e1d4c4);
#   jos ženklas – darbalaukio viršuje kairėje; dešiniuoju pelės mygtuku failas › „Atkurti“ – žodis iš lietuviško
#   „Windows“ meniu, „Microsoft“ puslapis jo nemini, todėl unverified. Kad iš USB atmintinės ištrinti failai į
#   šiukšlinę nepatenka, šis puslapis nesako – tai bendrai žinomas „Windows“ elgesys, oficialaus šaltinio nerasta.
# - „Mac“: šiukšlinė (Trash) – doko dešiniajame gale; failas › „Put Back“ (macOS neturi lietuviškos sąsajos – 53 ir
#   57 pamokos; „Apple“ „Mac User Guide“, mchlp2919: „Retrieve useful files: Drag them out of the Trash“).
# - „Chromebook“ („Google“ pagalba lietuviškai, https://support.google.com/chromebook/answer/1700055?hl=lt):
#   „dauguma failų siunčiami tiesiai į šiukšliadėžę“, „Failai iš šiukšliadėžės visam laikui ištrinami po trisdešimt
#   dienų“, failas › „Atkurti iš šiukšliadėžės“, ištrinti – „Perkelti į šiukšliadėžę“. Programėlė „Failai“ (pagalba: „Atidarykite Failų programą“; 53 pamoka; docs/ui-labels.md).
# - Mokinys pirma ištrina nereikalingą failą iš atsisiuntimų (kaip 54 pamoka – nereikalingą nuotrauką), kad šiukšlinėje
#   tikrai būtų ką grąžinti. Aplankų pavadinimai – kaip 53 pamokoje. „Windows“ meniu ištrinti – šiukšliadėžės ženklas.
# - Šiukšlinė gali išsituštinti pati ir „Windows“ („Storage Sense“) bei „Mac“ („Remove items from the Trash after
#   30 days“), jei tai įjungta – todėl įžangoje „neatidėliokite“.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/restore/).
id: 105-restore-deleted-file
status: published
order: 345
group: device
reviewed: 2026-12-26
unverified: "„Windows“ meniu žodžio „Atkurti“ niekas nematė tikrame lietuviškame „Windows“"
title: Grąžinkite ištrintą failą kompiuteryje
summary: Netyčia ištrynėte dokumentą ar nuotrauką? Kompiuteryje failas tebėra šiukšlinėje – grąžinsite jį trimis spustelėjimais.
minutes: 3
recipe: how-to
level: everyday
teaches: [restore-file]
uses: [find-download]
skills: {restore-file: Grąžinti ištrintą failą}
platforms: [windows, mac, chromebook]
short:
  - Ištrintas failas pirmiausia patenka į šiukšlinę.
  - „Windows“ kompiuterio darbalaukyje atidarykite aplanką **Šiukšlinė**. Dešiniuoju pelės mygtuku spustelėkite failą ir pasirinkite **Atkurti**.
  - „Mac“ kompiuteryje šiukšlinė (**Trash**) – apatinės juostos gale. Dešiniuoju pelės mygtuku spustelėkite failą ir pasirinkite Grąžinti (**Put Back**).
  - „Chromebook“ kompiuteryje atidarykite programėlę **Failai**, kairėje – skiltį **Šiukšliadėžė**. Dešiniuoju pelės mygtuku spustelėkite failą ir pasirinkite **Atkurti iš šiukšliadėžės**.
  - Failas grįš į tą aplanką, iš kurio jį ištrynėte.
steps:
  - title: Kur dingsta ištrintas failas
    kind: read
    text: Netyčia ištrynėte sąskaitą ar nuotrauką? Ji dar nedingo.
    compare:
      - text: Prašyti, kad atsiųstų iš naujo
        why: Galima, bet ilgai, o jūsų pačių nuotraukos niekas neatsiųs.
        good: false
      - text: Ieškoti po visą kompiuterį
        why: Nerasite – failas jau ne savo aplanke.
        good: false
      - text: Atidaryti šiukšlinę
        why: Tinka. Ištrinti failai lieka ten, kol šiukšlinės neištuštinsite.
        good: true
  - title: Ištrinkite nereikalingą failą
    kind: do
    only: [windows]
    away: true
    text: Pirma ištrinkite failą, kurio nereikia, – tada turėsite ką grąžinti. Atidarykite aplanką **Atsisiuntimai**. Dešiniuoju pelės mygtuku spustelėkite seną failą (1) ir meniu viršuje pasirinkite šiukšliadėžės ženklą (2).
    image:
      src: media/shared/restore/restore-delete-windows.svg
      alt: 'Failų langas. 1 – sąraše apibrėžtas failas. 2 – atsidariusio meniu viršuje, ženklų eilėje, apibrėžtas raudonas šiukšliadėžės ženklas.'
      marked: [šiukšliadėžės ženklą]
      unmarked: {Atsisiuntimai: earlier}
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais. Atsisiuntimų neradote? Kur jie, rodo 53 pamoka.
  - title: Ištrinkite nereikalingą failą
    kind: do
    only: [mac]
    away: true
    text: Pirma ištrinkite failą, kurio nereikia, – tada turėsite ką grąžinti. Atidarykite aplanką **Downloads**. Dešiniuoju pelės mygtuku spustelėkite seną failą (1) ir pasirinkite Perkelti į šiukšlinę (**Move to Trash**) (2).
    image:
      src: media/shared/restore/restore-delete-mac.svg
      alt: 'Failų langas. 1 – sąraše apibrėžtas failas. 2 – atsidariusiame meniu apibrėžta raudona eilutė su šiukšliadėžės ženklu.'
      marked: [Move to Trash]
      unmarked: {Downloads: earlier}
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais. Atsisiuntimų neradote? Kur jie, rodo 53 pamoka.
  - title: Ištrinkite nereikalingą failą
    kind: do
    only: [chromebook]
    away: true
    text: Pirma ištrinkite failą, kurio nereikia, – tada turėsite ką grąžinti. Programėlėje **Failai** atidarykite aplanką **Atsisiuntimai**. Dešiniuoju pelės mygtuku spustelėkite seną failą (1) ir pasirinkite **Perkelti į šiukšliadėžę** (2).
    image:
      src: media/shared/restore/restore-delete-chromebook.svg
      alt: 'Failų langas. 1 – sąraše apibrėžtas failas. 2 – atsidariusiame meniu apibrėžta raudona eilutė su šiukšliadėžės ženklu.'
      marked: [Perkelti į šiukšliadėžę]
      unmarked: {Failai: earlier, Atsisiuntimai: earlier}
    tip: Neturite pelės? Jutiklinį pultą spustelėkite dviem pirštais. Atsisiuntimų neradote? Kur jie, rodo 53 pamoka.
  - title: Grąžinkite failą
    kind: do
    only: [windows]
    away: true
    text: Darbalaukyje du kartus spustelėkite piktogramą **Šiukšlinė** (1). Dešiniuoju pelės mygtuku spustelėkite ką tik ištrintą failą (2) ir pasirinkite **Atkurti** (3).
    image:
      src: media/shared/restore/restore-windows.svg
      alt: 'Kompiuterio darbalaukis. 1 – viršuje kairėje apibrėžtas šiukšlinės ženklas. 2 – lange apibrėžtas failas. 3 – šalia atsidariusiame meniu apibrėžta pirmoji eilutė.'
      marked: [Šiukšlinė, Atkurti]
    tip: Šiukšlinės darbalaukyje nematote? Ekrano apačioje spustelėkite paieškos laukelį ir parašykite „Šiukšlinė“.
  - title: Grąžinkite failą
    kind: do
    only: [mac]
    away: true
    text: Apatinės juostos gale spustelėkite šiukšlinę (1). Dešiniuoju pelės mygtuku spustelėkite ką tik ištrintą failą (2) ir pasirinkite Grąžinti (**Put Back**) (3).
    image:
      src: media/shared/restore/restore-mac.svg
      alt: 'Kompiuterio darbalaukis. 1 – apatinės juostos gale apibrėžtas šiukšlinės ženklas. 2 – lange apibrėžtas failas. 3 – atsidariusiame meniu apibrėžta eilutė.'
      marked: [Put Back]
    tip: Pelė be dešiniojo mygtuko? Laikydami nuspaustą Control, spustelėkite failą.
  - title: Grąžinkite failą
    kind: do
    only: [chromebook]
    away: true
    text: Atidarykite programėlę **Failai**. Kairėje spustelėkite skiltį **Šiukšliadėžė** (1). Dešiniuoju pelės mygtuku spustelėkite ką tik ištrintą failą (2) ir pasirinkite **Atkurti iš šiukšliadėžės** (3).
    image:
      src: media/shared/restore/restore-chromebook.svg
      alt: 'Failų langas. 1 – kairėje apačioje apibrėžta eilutė su šiukšliadėžės ženklu. 2 – apibrėžtas failas. 3 – atsidariusiame meniu apibrėžta pirmoji eilutė.'
      marked: [Šiukšliadėžė, Atkurti iš šiukšliadėžės]
      unmarked: {Failai: earlier}
  - title: Raskite grąžintą failą
    kind: do
    away: true
    text: Atidarykite atsisiuntimų aplanką. Failas vėl ten (1). Jo nereikia? Galite jį vėl ištrinti.
    image:
      src: media/shared/restore/restore-check.svg
      alt: 'Failų langas. 1 – sąraše apibrėžtas grąžintas failas. Šalia – žalia varnelė.'
    tip: Grąžinate kitą failą? Jis grįš į tą aplanką, iš kurio jį ištrynėte.
---
Šiukšlinę ištuštinote? Tada failo grąžinti nebepavyks. Neatidėliokite: „Chromebook“ kompiuteris pats ištuština šiukšliadėžę po 30 dienų. „Windows“ ir „Mac“ irgi gali taip daryti, jei tai įjungta. Iš USB atmintinės ištrinti failai į šiukšlinę nepatenka – juos trinkite atsargiai.
