---
# Saugumo pamoka: valstybės įspėjimas apie pavojų telefone (korinis transliavimas). Ne mokinio tekstas.
# Kodėl ši pamoka: telefonas netikėtai garsiai suskamba ir rodo įspėjimą apie audrą, gaisrą ar oro pavojų. Vieni
#   išsigąsta, kiti palaiko jį reklama ar sukčių žinute ir uždaro neskaitę, dar kiti įspėjimus išjungia. Pamoka moko
#   įspėjimą perskaityti, vykdyti nurodymus ir patikrinti, ar įspėjimai įjungti.
# Faktai (skaityta 2026-12-28):
# - Alkas.lt (2024-04-17, „Paprastai ir aiškiai: kodėl įspėjamuosius pranešimus kartais gauna ne visi gyventojai“,
#   https://alkas.lt/2024/04/17/paprastai-ir-aiskiai-kodel-ispejamuosius-pranesimus-kartais-gauna-ne-visi-gyventojai,
#   cituojamas „Tele2“ ekspertas): valstybiniai įspėjimai siunčiami koriniu transliavimu visiems telefonams vietovėje,
#   ne SMS; juos naudoja PAGD; „Android“ (Samsung): Nustatymai > Saugumas ir pavojus > Belaidžiai nepaprastieji
#   įspėjimai > „Leisti įspėjimus“; „iPhone“: Nustatymai > Pranešimai > apačioje vyriausybės įspėjimų jungikliai.
# - „Google“ „Android“ pagalba (https://support.google.com/android/answer/9319337?hl=lt): Nustatymai > Pranešimai >
#   „Belaidžiu ryšiu siunčiami kritinės padėties įspėjimai“.
# - „Apple“ (https://support.apple.com/en-euro/102516): Nustatymai > Pranešimai > ekrano apačia; įspėjimas skamba
#   ypatingu, signalizacijai panašiu garsu; kai kurių vyriausybės įspėjimų išjungti negalima.
# - lt72.lt (PAGD): sistema tikrinama bent du kartus per metus 11.52 val. kartu su sirenomis, gyventojai informuojami
#   iš anksto. LRT (2025-12-18): per patikrinimą gyventojai raginti įjungti radiją ar televiziją ir vykdyti nurodymus.
#   Tai šalies faktai (country:).
# Paveikslėliai: nauji piešiniai be žodžių media/shared/publicwarn/.
# Šalia: 126 (pagalbos skambutis šoniniais mygtukais), 154 (skambučio garsas), 386 ir 195 (netikros žinutės).
id: 396-public-warning
status: published
unverified: "„Samsung“ meniu žodžiai paimti iš 2024 m. straipsnio, „Google“ – iš pagalbos puslapio, tikrame ekrane nematyti; „iPhone“ įspėjimų skilties pavadinimas lietuviškai nerastas, todėl neminimas"
order: 665
group: safe
reviewed: 2026-12-28
title: Telefonas garsiai suskambo ir rodo įspėjimą? Perskaitykite jį iki galo
summary: Apie audrą, potvynį ar kitą pavojų valstybė praneša visiems telefonams toje vietovėje. Perskaitykite įspėjimą ir vykdykite, kas jame parašyta.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [public-warning]
skills: {public-warning: Suprasti valstybės įspėjimą telefone}
platforms: [android, iphone]
short:
  - Garsus signalas ir langas su įspėjimu – tai valstybės pranešimas apie pavojų, siunčiamas visiems telefonams toje vietovėje.
  - Perskaitykite jį iki galo ir vykdykite nurodymus.
  - Daugiau sužinosite per radiją ar televiziją.
  - Įspėjimų neišjunkite. Telefono nustatymuose patikrinkite, ar jie įjungti.
country:
  step 1 tip: 'who sends public warnings in Lithuania (the Fire and Rescue Department) and when the system is tested (at least twice a year, at 11:52, announced in advance)'
  step 5 tip: 'where to hear more in Lithuania: LRT radio and television'
steps:
  - title: Kas tai?
    kind: read
    text: Valstybė gali išsiųsti įspėjimą apie audrą, potvynį, gaisrą ar kitą pavojų į visus vienos vietovės telefonus. Telefonas suskamba ypatingu, į sireną panašiu garsu (1), o ekrane atsiranda langas su įspėjimu (2).
    image:
      src: media/shared/publicwarn/what.svg
      alt: 'Telefonas, dešinėje nuo jo – garso bangos. 1 – apibrėžtos garso bangos. 2 – ekrane apibrėžtas langas su įspėjimo ženklu ir teksto eilutėmis.'
    tip: Lietuvoje įspėjimus siunčia Priešgaisrinės apsaugos ir gelbėjimo departamentas. Sistema tikrinama bent du kartus per metus, 11.52, ir apie tai pranešama iš anksto.
  - title: Ką daryti?
    kind: read
    text: |
      Vakare telefonas garsiai suskamba. Ekrane matote įspėjimą apie audrą ir patarimą likti namuose.
    compare:
      - text: Uždaryti langą neskaičius – gal tai reklama
        good: false
        why: Įspėjimai siunčiami, kai gresia pavojus. Neperskaitę nesužinosite, ką daryti.
      - text: Perskaityti iki galo ir vykdyti nurodymus
        good: true
        why: Tinka. Įspėjime parašyta, kas atsitiko ir ką daryti.
  - title: Patikrinkite, ar įspėjimai įjungti
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nustatymai**, paspauskite **Saugumas ir pavojus**, tada **Belaidžiai nepaprastieji įspėjimai** (1). Jungiklis **Leisti įspėjimus** (2) turi būti įjungtas.
    image:
      src: media/shared/publicwarn/android.svg
      alt: 'Du telefonai. 1 – kairėje, saugumo nustatymuose, apibrėžta eilutė su geltonu trikampiu ženklu. 2 – dešinėje viršuje apibrėžtas įjungtas jungiklis.'
      marked: [Belaidžiai nepaprastieji įspėjimai, Leisti įspėjimus]
      unmarked: {Nustatymai: earlier, Saugumas ir pavojus: earlier}
    tip: Tokios eilutės nėra? Programėlėje „Nustatymai“ paspauskite „Pranešimai“, tada „Belaidžiu ryšiu siunčiami kritinės padėties įspėjimai“.
  - title: Patikrinkite, ar įspėjimai įjungti
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir paspauskite **Pranešimai** (1). Slinkite į pačią apačią – ten esantys įspėjimų jungikliai (2) turi būti įjungti.
    image:
      src: media/shared/publicwarn/iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – kairėje, nustatymų sąraše, apibrėžta eilutė su raudonu varpelio ženklu. 2 – dešinėje, sąrašo apačioje, apibrėžti keli įjungti jungikliai.'
      marked: [Pranešimai]
      unmarked: {Nustatymai: earlier}
    tip: Kai kurių įspėjimų išjungti negalima – taip ir turi būti.
  - title: Gavote įspėjimą
    kind: read
    text: |
      Perskaitykite jį iki galo ir vykdykite nurodymus, pavyzdžiui, likite namuose ir uždarykite langus. Daugiau sužinosite per radiją ar televiziją.
    tip: Lietuvoje daugiau informacijos skelbia LRT radijas ir televizija.
    warning: Žinutėje apie pavojų prašoma sumokėti ar įrašyti duomenis? Tai sukčiai – valstybės įspėjime nei pinigų, nei duomenų neprašoma.
---
Šalia gyvena artimas žmogus, kuris galėjo įspėjimo nepamatyti? Paskambinkite jam ir perspėkite.

Prireikus skubios pagalbos, ją greitai iškviesite taip, kaip rodo pamoka [„Greitai iškvieskite pagalbą šoniniais mygtukais“](lesson:126-sos-call).
