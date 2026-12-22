---
id: 03-passwords
status: published
unverified: "5 ir 7 žingsniai remiasi „Google“ pagalbos puslapiais (atsakymai 185839 ir 41078, skaityta 2026-12-22), ne tikru ekranu prisijungus. Dar pamatyti: saugos puslapio eilutę „Patvirtinimas dviem veiksmais“ (pagalbos puslapis dabar sako „Įjungti patvirtinimą dviem veiksmais“) ir slaptažodžio puslapio mygtuką „Keisti slaptažodį“"
order: 3
group: safe
reviewed: 2026-12-20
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
#   2-Step Verification page turns it off (step 5 tip) and gives backup codes for a lost phone:
#   https://support.google.com/accounts/answer/1064203, https://support.google.com/accounts/answer/1187538
# - Read 2026-12-20 (hl=lt, hl=en): 185839 "Kaip prisijungiate prie „Google“" › patvirtinimas dviem veiksmais
#   (en 2-Step Verification); 41078 "spustelėkite Slaptažodis … Įveskite naują slaptažodį, tada pasirinkite
#   Keisti slaptažodį" (en Password, Change Password); its "Pakeiskite slaptažodį" link falls back to
#   https://myaccount.google.com/signinoptions/password (step 7's key: sign-in, then the password page).
#   Signed out, myaccount.google.com/security shows „Sauga … prisijunkite prie paskyros“ and the key
#   „Prisijunkite“ (en Sign in) (step 5).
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

      Pavyzdžiui: „kibiras-debesis-ratas-stalas“. Šio pavyzdžio nenaudokite – sugalvokite savo.

      Rašykite be lietuviškų raidžių (ą, č, ę, ė, į, š, ų, ū, ž).
    image:
      src: media/shared/safety/password-words.svg
      alt: Keturi piešinėliai – kibiras, debesis, ratas ir stalas – sujungti brūkšneliais. Rodyklė rodo į ilgą slaptažodį iš keturių dalių ir užrakintą spyną.
    tip: |
      Lietuviškų raidžių ne visur pavyksta įvesti.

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

      Sąsiuvinį laikykite namuose, toliau nuo kompiuterio.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: Kairėje lapelis su slaptažodžiu priklijuotas prie ekrano – taip nedarykite. Dešinėje sąsiuvinis su slaptažodžiais laikomas namuose.
    tip: Telefonas gali pasiūlyti slaptažodį įsiminti. Savo telefone, kurį užrakinate kodu ar piršto atspaudu, galite sutikti. Svetimame įrenginyje – niekada. Slaptažodžių nefotografuokite ir nesiųskite sau žinute ar el. laišku.
  - title: Įjunkite antrą užraktą
    kind: do
    open: {url: https://myaccount.google.com/security, name: Google}
    text: |
      „Gmail“? Paspauskite **Atidaryti myaccount.google.com**, tada **Prisijunkite**, jei yra. Kitas paštas? Spauskite **Padariau, toliau**.

      Paspauskite **Patvirtinimas dviem veiksmais** (1) ir vykdykite „Google“ nurodymus.
    image:
      src: media/shared/safety/two-step-page.svg
      alt: 'Kompiuteris ir telefonas, juose myaccount.google.com saugos puslapis: kompiuteryje meniu kairėje, telefone viršuje skirtukai. Abiejuose 1 žymi apibrėžtą pirmąją kortelės apie prisijungimą eilutę.'
      marked: [Patvirtinimas dviem veiksmais]
      unmarked: {Prisijunkite: earlier}
    explain:
      image: media/shared/explain/second-lock.svg
      alt: Durys su dviem spynomis. Kažkas laiko nukopijuotą raktą, ir pirma spyna atrakinta. Antra spyna lieka užrakinta, nes jos raktas – savininko telefone.
      lines:
        - Tai antras užraktas ant tų pačių durų.
        - Jo raktas kaskart naujas ir ateina tik į jūsų telefoną.
        - Vagis su jūsų slaptažodžiu atrakina pirmą užraktą – ir lieka už durų.
    tip: |
      Po to, jungiantis iš kito telefono ar kompiuterio, reikės ir kodo iš jūsų telefono. Pradėkite nuo el. pašto, paskui įjunkite ir kitoms svarbioms paskyroms.

      Neprisimenate „Gmail“ slaptažodžio? Lange, kuris jo prašo, yra nuoroda pamirštam slaptažodžiui atkurti. Puslapyje „Patvirtinimas dviem veiksmais“ šį patvirtinimą galima ir išjungti.

      Kitas el. paštas? Jo nustatymuose, skyriuje apie saugą, tai gali vadintis „patvirtinimas dviem veiksmais“ arba „dviejų veiksnių autentifikavimas“.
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
    tip: Kaip atpažinti tokius skambučius ir žinutes, rodo [pamoka apie sukčius](lesson:04-scams).
  - title: Pakeiskite slaptažodį
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/password, name: Google}
    text: |
      Slaptažodį kas nors sužinojo? Trumpas ar tas pats keliose vietose? Keiskite dabar.

      „Gmail“: paspauskite **Atidaryti myaccount.google.com** ir prisijunkite senu slaptažodžiu. Naują įveskite į abu laukelius, tada **Keisti slaptažodį**.
    image:
      src: media/shared/safety/password-page.svg
      alt: 'Kompiuteris ir telefonas, juose myaccount.google.com slaptažodžio puslapis: du laukeliai naujam slaptažodžiui, po jais abiejuose apibrėžtas mygtukas.'
      marked: [Keisti slaptažodį]
    tip: Prisijungdami įveskite dabartinį slaptažodį. Kitas el. paštas? Slaptažodį pakeisite jo nustatymuose, skyriuje apie saugą.
    warning: Banko slaptažodis ar kodas? Iškart skambinkite bankui.
---
Po šios pamokos turėsite du stiprius slaptažodžius ir žinosite, kur juos laikyti.
