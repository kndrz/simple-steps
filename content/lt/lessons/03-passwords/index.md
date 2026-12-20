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
# - Google account, read 2026-12-18 (help pages, hl=lt and hl=en): Security & sign-in › "How you sign in to
#   Google" › 2-Step Verification (lt „patvirtinimą dviem veiksmais“, the lt page is machine translated) and
#   Password (lt Slaptažodis): https://support.google.com/accounts/answer/185839,
#   https://support.google.com/accounts/answer/41078. Steps 5 and 7 name them.
# - Read 2026-12-19 (hl=en): opening 2-Step Verification or Password "you might need to sign in"; the same
#   2-Step Verification page turns it off and gives backup codes for a lost phone (step 5 tip):
#   https://support.google.com/accounts/answer/1064203, https://support.google.com/accounts/answer/1187538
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
    away: none
    text: |
      Pasirinkite tris ar keturis žodžius, kurie tarpusavyje niekaip nesusiję. Sujunkite juos brūkšneliais.

      Pavyzdžiui: **kibiras-debesis-ratas-stalas**. Šio pavyzdžio nenaudokite – sugalvokite savo. Užsirašykite jį – kur laikyti, rodo 4 žingsnis.

      Rašykite be lietuviškų raidžių (ą, č, ę, ė, į, š, ų, ū, ž).
    image:
      src: media/shared/safety/password-words.svg
      alt: Keturi piešinėliai – kibiras, debesis, ratas ir stalas – sujungti brūkšneliais. Rodyklė rodo į ilgą slaptažodį iš keturių dalių ir užrakintą spyną.
    tip: |
      Pavyzdį mato visi, todėl jis nesaugus. Lietuviškų raidžių ne visur pavyksta įvesti. Užrašyto slaptažodžio prireiks, kai keisite tikrą slaptažodį ([7 žingsnis](lesson:03-passwords/7)).

      Svetainė prašo didžiosios raidės ir skaičiaus? Pirmą raidę parašykite didžiąją, o gale pridėkite skaičių.
  - title: Kiekvienai paskyrai – atskiras slaptažodis
    kind: read
    text: |
      Paskyra – jūsų vieta svetainėje ar programėlėje, į kurią prisijungiate.

      Vienas slaptažodis visur? Užtenka jį pavogti iš vienos svetainės, ir jis atrakina visas jūsų paskyras.

      Pradėkite nuo dviejų: vienas slaptažodis el. paštui, kitas – bankui ar kitai svarbiai paskyrai.
    image:
      src: media/shared/safety/password-each.svg
      alt: Kairėje vienas raktas atrakina tris spynas – taip nedarykite. Dešinėje kiekviena spyna turi savo raktą.
    tip: Svarbiausias – el. pašto slaptažodis. Per el. paštą galima pakeisti visų kitų paskyrų slaptažodžius. Į banką prisijungiate be slaptažodžio? Tada antrą sugalvokite kitai svarbiai paskyrai.
  - title: Užsirašykite į sąsiuvinį
    kind: do
    away: none
    text: |
      Užsirašykite slaptažodžius ranka į sąsiuvinį. Šalia pažymėkite, kuriai paskyrai kuris skirtas.

      Sąsiuvinį laikykite namuose, toliau nuo kompiuterio. Nesinešiokite jo kartu su telefonu ar pinigine.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: Kairėje lapelis su slaptažodžiu priklijuotas prie ekrano – taip nedarykite. Dešinėje sąsiuvinis su slaptažodžiais laikomas namuose.
    tip: Visų slaptažodžių prisiminti nereikia. Telefonas gali pasiūlyti slaptažodį įsiminti. Savo telefone, kurį užrakinate kodu ar piršto atspaudu, galite sutikti. Svetimame įrenginyje – niekada.
    warning: Slaptažodžių nefotografuokite ir nesiųskite sau žinute ar el. laišku.
  - title: Įjunkite antrą užraktą
    kind: do
    open: {url: https://myaccount.google.com/security, name: Google}
    text: |
      Turite „Gmail“? Paspauskite **Atidaryti myaccount.google.com**, tada eilutę **Patvirtinimas dviem veiksmais** (1). Jei „Google“ paprašys, įveskite „Gmail“ slaptažodį. Vykdykite nurodymus.

      Po to prisijungti reikės slaptažodžio ir kodo iš jūsų telefono.
    image:
      src: media/shared/safety/two-step-page.svg
      alt: 'Telefonas, jame myaccount.google.com saugos puslapis: viršuje skirtukai, žemiau kortelės. Šalia padidinta kortelė apie prisijungimą: 1 žymi pirmąją jos eilutę.'
    explain:
      image: media/shared/explain/second-lock.svg
      alt: Durys su dviem spynomis. Kažkas laiko nukopijuotą raktą, ir pirma spyna atrakinta. Antra spyna lieka užrakinta, nes jos raktas – savininko telefone.
      lines:
        - Tai antras užraktas ant tų pačių durų.
        - Jo raktas kaskart naujas ir ateina tik į jūsų telefoną.
        - Vagis su jūsų slaptažodžiu atrakina pirmą užraktą – ir lieka už durų.
    tip: |
      Kodo reikia, kai prisijungiate iš kito telefono ar kompiuterio. Net sužinojęs slaptažodį, svetimas žmogus be jūsų telefono neprisijungs. Pradėkite nuo el. pašto, paskui įjunkite ir kitoms svarbioms paskyroms.

      Neprisimenate „Gmail“ slaptažodžio? Lange, kuris jo prašo, yra nuoroda pamirštam slaptažodžiui atkurti. Puslapyje „Patvirtinimas dviem veiksmais“ rasite ir atsarginius kodus, jei pamestumėte telefoną. Užsirašykite juos į sąsiuvinį. Tame pačiame puslapyje patvirtinimą galima ir išjungti.

      Kitas el. paštas? Jo nustatymuose atsidarykite skyrių apie saugą. Ten tai gali vadintis „patvirtinimas dviem veiksmais“ arba „dviejų veiksnių autentifikavimas“. Tai tas pats.
    warning: Kodą įrašote tik patys – niekam jo nesakykite.
  - title: Slaptažodžio niekas neturi prašyti
    kind: read
    text: |
      Bankas, policija, valstybės įstaigos ir ši svetainė slaptažodžio niekada neprašo.

      Slaptažodį rašote tik patys ir tik ten, kur patys atsidarėte svetainę ar programėlę.

      Kas nors skambina ar rašo ir prašo slaptažodžio ar kodo? Tai sukčius. Padėkite ragelį arba ištrinkite žinutę.
    image:
      src: media/shared/safety/call-asks-code.svg
      alt: Telefone – skambutis iš nepažįstamo numerio. Skambinantysis klausia slaptažodžio ir kortelės duomenų. Apibrėžtas raudonas mygtukas pokalbiui baigti.
    tip: Slaptažodžio neprašo nei telefonu, nei žinute, nei el. laišku. Kaip atpažinti tokius skambučius ir žinutes, rodo [pamoka apie sukčius](lesson:04-scams).
  - title: Jei slaptažodį kas nors sužinojo
    kind: read
    text: |
      Pasakėte slaptažodį kitam žmogui ar įrašėte jį įtartinoje svetainėje? Pakeiskite jį tuoj pat. Taip pat pakeiskite trumpą slaptažodį ir tą, kurį naudojate keliose vietose.

      Pirmiausia – el. pašto slaptažodį.

      Jei tai buvo banko slaptažodis ar kodas, iškart paskambinkite bankui.
    image:
      src: media/shared/safety/password-change.svg
      alt: Senas raktas su raudonu kryželiu, šalia – naujas raktas su žalia varnele ir užrakinta spyna.
    tip: „Gmail“ slaptažodį pakeisite [„Google“ saugos puslapyje](https://myaccount.google.com/security), paspaudę **Slaptažodis**. Gali tekti prisijungti dar kartą.
---
Po šios pamokos turėsite du stiprius slaptažodžius ir žinosite, kur juos laikyti.
