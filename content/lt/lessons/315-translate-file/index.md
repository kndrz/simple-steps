---
# Interneto pamoka: „Google“ vertėjas kompiuteryje išverčia visą dokumentą (PDF, „Word“ ir kt.). Ne mokinio tekstas.
# Kodėl ši pamoka: sutartis iš darbdavio užsienyje, prietaiso instrukcija ar oficialus laiškas ateina faile kita kalba;
# kopijuoti dalimis ilgai, o vertėjas išverčia visą failą iš karto.
# Faktai (skaityta 2026-12-27): „Google“ vertėjo pagalba (2534559, kompiuteris; lietuviškos versijos nėra): „Documents“,
# pasirinkti kalbas, „Browse your computer“, failas, „Translate“, „Download translation“; .docx, .pdf, .pptx, .xlsx iki
# 10 MB, PDF iki 300 puslapių; tekstas paveikslėliuose ir skenuotuose PDF puslapiuose neverčiamas; mažuose ekranuose ir
# telefone neveikia. Lietuviški žodžiai iš translate.google.com puslapio (hl=lt): skirtukai „Tekstas“, „Vaizdai“,
# „Dokumentai“, „Svetainės“, mygtukas „Naršyti failus“, „Versti“ (svetainių skirtuke); „Atsisiųsti vertimą“ niekas
# nematė. Šalia: 152 (puslapis savo kalba), 40 (nuotrauka ir DI), 11 (prieš pasirašant sutartį), 53 (atsisiųstas failas).
# Paveikslėliai – piešiniai be žodžių (media/shared/translatedoc/): skirtukai ir kalbos; failo pasirinkimas ir
# vertimas; atsisiuntimas.
id: 315-translate-file
status: published
order: 584
group: internet
reviewed: 2026-12-27
unverified: "„Dokumentai“, „Naršyti failus“ ir „Versti“ – iš lietuviško „Google“ vertėjo puslapio; „Atsisiųsti vertimą“ tikrame ekrane niekas nematė"
title: Dokumentas kita kalba? Išverskite visą failą
summary: Sutartis, instrukcija ar laiškas atėjo PDF ar „Word“ faile kita kalba? „Google“ vertėjas kompiuteryje išvers visą failą iš karto.
minutes: 3
recipe: how-to
level: confident
teaches: [translate-file]
uses: [find-download]
skills: {translate-file: 'Išversti visą dokumentą, parašytą kita kalba'}
platforms: [windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti translate.google.com** ir viršuje spustelėkite **Dokumentai**.
  - Pasirinkite kalbas, spustelėkite **Naršyti failus** ir pasirinkite failą.
  - Spustelėkite **Versti**, tada **Atsisiųsti vertimą**.
  - Vertime gali būti klaidų. Svarbų dokumentą parodykite žmogui, kuris moka tą kalbą.
open: {url: https://translate.google.com, label: translate.google.com, name: Google}
steps:
  - title: Kodėl visą failą
    kind: read
    text: Užsienio darbdavys atsiuntė sutartį – keliolika puslapių anglų kalba, PDF faile. Kaip ją perskaityti lietuviškai?
    compare:
      - text: Kopijuoti tekstą dalimis į vertėją
        why: Galima, bet ilgai, o lentelės ir skyriai susimaišo.
        good: false
      - text: Išversti visą failą iš karto
        why: Tinka. Gausite visą dokumentą lietuviškai.
        good: true
  - title: Atidarykite vertėją
    kind: do
    open: {url: https://translate.google.com, label: translate.google.com, name: Google}
    text: Atsidarys „Google“ vertėjas.
    there: Viršuje spustelėkite **Dokumentai** (1).
    image:
      src: media/shared/translatedoc/tabs.svg
      alt: 'Vertėjo puslapis naršyklėje. 1 – viršuje apibrėžtas trečias skirtukas su dokumento ženklu.'
      marked: [Dokumentai]
  - title: Pasirinkite kalbas
    kind: do
    text: Kairėje pasirinkite dokumento kalbą (1), dešinėje – lietuvių (2).
    image:
      src: media/shared/translatedoc/langs.svg
      alt: 'Vertėjo puslapis. 1 – kairėje apibrėžtas kalbų sąrašas. 2 – dešinėje apibrėžtas antras kalbų sąrašas.'
    tip: Reikiamos kalbos nematote? Spustelėkite rodyklę šalia ir parašykite kalbos pavadinimą.
  - title: Įkelkite failą
    kind: do
    text: Spustelėkite **Naršyti failus** (1) ir kompiuteryje pasirinkite failą. Tada spustelėkite **Versti** (2).
    image:
      src: media/shared/translatedoc/upload.svg
      alt: 'Vertėjo puslapis. 1 – kairėje, rėmelyje su dokumento ženklu, apibrėžtas mėlynas mygtukas. Rodyklė į dešinę: kortelė su raudonu failo ženklu, 2 – apibrėžtas mėlynas mygtukas.'
      marked: [Naršyti failus, Versti]
    tip: Dokumentų su asmens kodu ar banko duomenimis geriau neįkelkite – failas siunčiamas „Google“ bendrovei.
  - title: Atsisiųskite vertimą
    kind: do
    text: Kai vertimas bus paruoštas, spustelėkite **Atsisiųsti vertimą** (1). Failas atsiras atsisiuntimų aplanke.
    image:
      src: media/shared/translatedoc/download.svg
      alt: 'Vertėjo puslapis. Kortelė su raudonu failo ženklu ir žalia juostele. 1 – dešinėje apibrėžtas platus mėlynas mygtukas.'
      marked: [Atsisiųsti vertimą]
---
Verčiami .docx, .pdf, .pptx ir .xlsx failai iki 10 MB, o PDF – iki 300 puslapių. Tekstas nuotraukose ir skenuotuose puslapiuose lieka neišverstas.

Vertime gali būti klaidų. Prieš pasirašydami svarbią sutartį, parodykite ją žmogui, kuris moka tą kalbą, arba paklauskite DI. Kaip klausti, rodo pamoka [„Prieš pasirašydami sutartį paklauskite DI“](lesson:11-explain-document). Kaip rasti atsisiųstą vertimą, rodo pamoka [„Raskite atsisiųstą failą“](lesson:53-find-download).
