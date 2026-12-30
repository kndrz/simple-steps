---
id: 03-passwords
status: published
unverified: "3 žingsnis remiasi „Google“ pagalbos puslapiu (atsakymas 41078, skaityta 2026-12-20): slaptažodžio puslapio ir mygtuko „Keisti slaptažodį“ prisijungus niekas nematė. Neprisijungus 3 žingsnio adresas atidaro „Google“ prisijungimo puslapį (skaityta 2026-12-24)"
order: 3
group: safe
reviewed: 2026-12-24
title: Saugūs slaptažodžiai
summary: Kaip sugalvoti slaptažodį, kurį sunku atspėti ir lengva prisiminti, ir kur jį laikyti.
minutes: 5
recipe: stay-safe
level: everyday
sensitive: true
teaches: [strong-password]
# Facts checked 2026-12-14:
# - Three random words, long beats complex: UK NCSC, https://www.ncsc.gov.uk/collection/top-tips-for-staying-secure-online/three-random-words
# - Writing passwords down is fine if kept safe, out of sight, away from the computer: UK NCSC,
#   https://www.ncsc.gov.uk/files/Using-passwords-protect-devices-data-infographic.pdf
# - Unique password per account: NKSC (Lithuania),
#   https://www.nksc.lt/doc/biuleteniai/2023-03-29%20Apie%20slaptazodzius.pdf
#   (NKSC also says not to save passwords in a browser; step 2's tip keeps saving to your own locked phone.)
# - Google account, read 2026-12-18 and 2026-12-20 (help pages, hl=lt and hl=en): 41078 "spustelėkite
#   Slaptažodis … Įveskite naują slaptažodį, tada pasirinkite Keisti slaptažodį" (en Password, Change
#   Password); "you might need to sign in"; its "Pakeiskite slaptažodį" link falls back to
#   https://myaccount.google.com/signinoptions/password (step 3's key):
#   https://support.google.com/accounts/answer/41078
# - Read live 2026-12-24 (a phone-sized browser, lt-LT, signed out): step 3's key opens Google's sign-in
#   page („Prisijungti“, „Naudokite „Google“ paskyrą“, „Kitas“), which goes on to the password page once
#   signed in. The password page itself was not seen: unverified: stays.
# Translating: the example passwords in step 1 and the test are everyday words of your language, written
# with plain letters; the first one in step 1 is a first name and a year.
short:
  - Ilgas slaptažodis geresnis už gudrų. Trys ar keturi nesusiję žodžiai iš eilės – jau stiprus slaptažodis.
  - El. paštui ir bankui – atskiri slaptažodžiai. To paties niekada nenaudokite dviejose vietose.
  - Užsirašyti slaptažodžius į sąsiuvinį namuose – gerai. Ant lapelio, priklijuoto prie ekrano, – ne.
  - Pradėkite nuo el. pašto slaptažodžio. Per el. paštą galima pakeisti visus kitus.
explain:
  image: media/shared/explain/own-keys.svg
  alt: Trejos durys, kiekvienos turi savo, kitokį raktą. Kažkas nukopijavo vieną raktą ir atidarė trečias duris. Kitos dvejos durys lieka užrakintos ir pažymėtos žaliomis varnelėmis.
  lines:
    - Slaptažodis – tai raktas. El. paštas ir bankas – durys.
    - Jei visoms durims tinka vienas raktas, viena kopija atidaro visas.
    - Kiekvienoms durims savas raktas – vagis su kopija įeis tik pro vienas.
    - Kuo ilgesnis raktas, tuo sunkiau jį nukopijuoti.
steps:
  - title: Kuris slaptažodis geresnis?
    kind: read
    text: |
      Ilgas slaptažodis geresnis už gudrų.
    compare:
      - text: Rasa1975
        why: Vardas ir metai – atspėti lengva.
        good: false
      - text: kibiras-debesis-ratas-stalas
        why: Keturi nesusiję žodžiai – atspėti sunku, prisiminti lengva.
        good: true
      - text: Kibiras-debesis-ratas-stalas7
        why: Tinka, kai svetainėje prašoma didžiosios raidės ir skaičiaus.
        good: true
  - title: Sugalvokite savo
    kind: do
    away: none
    text: |
      Sugalvokite tris ar keturis nesusijusius žodžius ir sujunkite juos brūkšneliais, be lietuviškų raidžių. Slaptažodį užsirašykite į sąsiuvinį, kurį laikote namie.
    image:
      src: media/shared/safety/password-notebook.svg
      alt: Kairėje lapelis su slaptažodžiu priklijuotas prie ekrano – taip nedarykite. Dešinėje sąsiuvinis su slaptažodžiais laikomas namuose.
    tip: Pavyzdžio žodžių nenaudokite – sugalvokite savo. Telefonas siūlo slaptažodį išsaugoti? Savo telefone, užrakintame kodu ar piršto atspaudu, galite sutikti.
  - title: Pakeiskite el. pašto slaptažodį
    kind: do
    open: {url: https://myaccount.google.com/signinoptions/password, name: Google}
    text: |
      Mygtukas žemiau atidaro puslapį, kuriame keičiamas „Gmail“ slaptažodis. Jei jūsų el. paštas kitas, slaptažodį pakeiskite jo nustatymuose.
    there: Ten prisijunkite, du kartus įrašykite sugalvotą slaptažodį ir spauskite **Keisti slaptažodį**.
    image:
      src: media/shared/safety/password-page.svg
      alt: 'Kompiuteris ir telefonas, juose myaccount.google.com slaptažodžio puslapis: du laukeliai naujam slaptažodžiui, po jais abiejuose apibrėžtas mygtukas.'
      marked: [Keisti slaptažodį]
    tip: Prisijungiate dar senuoju slaptažodžiu. Kito el. pašto nustatymuose slaptažodis būna skyriuje apie saugą. Banko slaptažodį ar kodą kas nors žino? Skambinkite bankui.
---
Po šios pamokos turėsite stiprų el. pašto slaptažodį ir žinosite, kur jį laikyti.
