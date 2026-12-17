---
id: 03-passwords
status: published
order: 3
group: safe
title: Saugūs slaptažodžiai
summary: Kaip sugalvoti slaptažodį, kurį sunku atspėti ir lengva prisiminti, ir kur jį laikyti.
minutes: 10
recipe: stay-safe
level: everyday
teaches: [strong-password]
# Facts checked 2026-12-14:
# - Three random words, long beats complex: UK NCSC, https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words
# - Writing passwords down is fine if kept safe, out of sight, away from the computer: UK NCSC,
#   https://www.ncsc.gov.uk/files/Using-passwords-protect-devices-data-infographic.pdf
# - Unique password per account, two-step verification: NKSC (Lithuania),
#   https://www.nksc.lt/doc/biuleteniai/2023-03-29%20Apie%20slaptazodzius.pdf
#   (NKSC also says not to save passwords in a browser; step 4's tip keeps saving to your own locked phone.)
short:
  - Ilgas geriau nei gudrus. Trys ar keturi nesusiję žodžiai iš eilės – jau stiprus slaptažodis.
  - El. paštui ir bankui – atskiri slaptažodžiai. To paties niekada nenaudokite dviejose vietose.
  - Užsirašyti slaptažodžius į sąsiuvinį namuose – gerai. Ant lapelio, priklijuoto prie ekrano, – ne.
  - Sąžiningi žmonės slaptažodžio neprašo. Nei bankas, nei policija, nei mes.
explain:
  image: media/shared/explain/own-keys.svg
  alt: Trys durys, kiekvienos turi savo, kitokį raktą. Kažkas nukopijavo vieną raktą ir atidarė trečias duris. Kitos dvejos durys lieka užrakintos ir pažymėtos žaliomis varnelėmis.
  lines:
    - Slaptažodis – tai raktas. El. paštas ir bankas – durys.
    - Jei visoms durims tinka vienas raktas, viena kopija atidaro visas.
    - Kiekvienoms durims savas raktas – vagis su kopija įeis tik pro vienas.
    - Kuo ilgesnis raktas, tuo sunkiau jį nukopijuoti.
steps:
  - title: Stiprus slaptažodis yra ilgas
    kind: read
    text: |
      Sukčiai slaptažodžių nespėlioja patys. Tai daro programos – milijonus bandymų per sekundę.

      Trumpą slaptažodį tokia programa atspėja greitai. Ilgo – ne. Todėl svarbiausia yra ilgis.

      Vardas, gimimo data ar „123456“ netinka. Juos programos išbando pirmiausia.
    image:
      src: media/shared/safety/password-length.svg
      alt: Du slaptažodžiai. Kairėje – trumpas, iš keturių ženklų, ir atrakinta spyna. Dešinėje – ilgas ir užrakinta spyna.
  - title: Sudėkite slaptažodį iš žodžių
    kind: do
    text: |
      Pasirinkite tris ar keturis žodžius, kurie tarpusavyje niekaip nesusiję. Sujunkite juos brūkšneliais.

      Pavyzdžiui: **kibiras-debesis-ratas-stalas**. Šio pavyzdžio nenaudokite – jį mato visi. Sugalvokite savo.

      Rašykite be lietuviškų raidžių (ą, č, ė, š, ž). Jas ne visur pavyksta įvesti.
    image:
      src: media/shared/safety/password-words.svg
      alt: Keturi piešinėliai – kibiras, debesis, ratas ir stalas – sujungti brūkšneliais. Rodyklė rodo į ilgą slaptažodį iš keturių dalių ir užrakintą spyną.
    tip: Svetainė prašo didžiosios raidės ir skaičiaus? Pirmą raidę parašykite didžiąją, o gale pridėkite skaičių.
  - title: Kiekvienai paskyrai – atskiras slaptažodis
    kind: read
    text: |
      Paskyra – tai jūsų vieta svetainėje ar programėlėje, prie kurios prisijungiate.

      Jei visur naudojate tą patį slaptažodį, užtenka, kad jis nutekėtų iš vienos svetainės. Tada juo atrakinamos visos jūsų paskyros.

      Svarbiausias – el. pašto slaptažodis. Per el. paštą galima pakeisti visų kitų paskyrų slaptažodžius.

      Pradėkite nuo dviejų: sugalvokite vieną slaptažodį el. paštui ir kitą – bankui.
    image:
      src: media/shared/safety/password-each.svg
      alt: Kairėje vienas raktas atrakina tris spynas – taip nedarykite. Dešinėje kiekviena spyna turi savo raktą.
  - title: Užsirašykite į sąsiuvinį
    kind: do
    text: |
      Visų slaptažodžių prisiminti nereikia. Užsirašykite juos ranka į sąsiuvinį. Šalia pažymėkite, kuriai paskyrai kuris skirtas.

      Sąsiuvinį laikykite namuose, toliau nuo kompiuterio. Nesinešiokite jo kartu su telefonu ar pinigine.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: Kairėje lapelis su slaptažodžiu priklijuotas prie ekrano – taip nedarykite. Dešinėje sąsiuvinis su slaptažodžiais laikomas namuose.
    tip: Telefonas gali pasiūlyti slaptažodį įsiminti. Savo telefone, kurį užrakinate kodu ar piršto atspaudu, galite sutikti. Svetimame įrenginyje – niekada.
    warning: Slaptažodžių nefotografuokite ir nesiųskite sau žinute ar el. laišku.
  - title: Įjunkite antrą užraktą
    kind: do
    text: |
      Svarbiausioms paskyroms įjunkite patvirtinimą dviem žingsniais. Tada jungiantis iš naujo įrenginio vien slaptažodžio (1) neužtenka. Dar reikia kodo, kuris ateina į jūsų telefoną (2).

      Net sužinojęs slaptažodį, svetimas žmogus be jūsų telefono neprisijungs.

      Pradėkite nuo el. pašto. Paskyros nustatymuose ieškokite skyriaus apie saugą.
    image:
      src: media/shared/safety/two-step.svg
      alt: Slaptažodis pažymėtas skaičiumi 1, telefonas su kodu – skaičiumi 2. Tik abu kartu atrakina spyną.
    explain:
      image: media/shared/explain/second-lock.svg
      alt: Durys su dviem spynomis. Kažkas laiko nukopijuotą raktą, ir pirma spyna atrakinta. Antra spyna lieka užrakinta, nes jos raktas – savininko telefone.
      lines:
        - Tai antras užraktas ant tų pačių durų.
        - Jo raktas kaskart naujas ir ateina tik į jūsų telefoną.
        - Vagis su jūsų slaptažodžiu atrakina pirmą užraktą – ir lieka už durų.
    tip: Nustatymuose tai gali vadintis „patvirtinimas dviem veiksmais“ arba „dviejų veiksnių autentifikavimas“. Tai tas pats.
    warning: Kodo iš žinutės niekam nesakykite. Jį įrašote tik patys ir tik ten, kur patys jungiatės.
  - title: Slaptažodžio niekas neturi prašyti
    kind: read
    text: |
      Bankas, policija, valstybės įstaigos ir ši svetainė slaptažodžio niekada neprašo. Nei telefonu, nei žinute, nei el. laišku.

      Slaptažodį rašote tik patys ir tik ten, kur patys atsidarėte svetainę ar programėlę.

      Kas nors prašo slaptažodžio ar kodo? Tai sukčius. Padėkite ragelį arba ištrinkite žinutę.
    image:
      src: media/shared/safety/call-asks-code.svg
      alt: Telefone – skambutis iš nepažįstamo numerio. Skambinantysis klausia slaptažodžio ir kortelės duomenų. Apibrėžtas raudonas mygtukas pokalbiui baigti.
    tip: Kaip atpažinti tokius skambučius ir žinutes, rodo [pamoka apie sukčius](lesson:04-scams).
  - title: Jei slaptažodį kas nors sužinojo
    kind: read
    text: |
      Pasakėte slaptažodį kitam žmogui arba įrašėte jį įtartinoje svetainėje? Pakeiskite jį tuoj pat.

      Pirmiausia keiskite el. pašto slaptažodį. Jei tą patį slaptažodį naudojote kitur, pakeiskite ir ten.

      Jei tai buvo banko slaptažodis ar kodas, iškart paskambinkite bankui.
    image:
      src: media/shared/safety/password-change.svg
      alt: Senas raktas su raudonu kryželiu, šalia – naujas raktas su žalia varnele ir užrakinta spyna.
---
Po šios pamokos turėsite du stiprius slaptažodžius ir žinosite, kur juos laikyti.
