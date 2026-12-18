---
# Faktai patikrinti 2026-12-14 (ne besimokančiajam skirtas tekstas):
# - Žingsniai ir mygtukų pavadinimai (Pridėti plėtinį, Plėtiniai, Pašalinti iš „Chrome“,
#   Pašalinti): https://support.google.com/chrome_webstore/answer/2664769?hl=lt ir
#   https://support.google.com/chrome_webstore/answer/1050673?hl=lt
# - 6 žingsnis: pagalbos puslapis rašo „Pridėti prie „Chrome““, bet parduotuvės mygtukas rodo „Prid. į „Chrome““
#   (gyvas puslapis 2026-12-18 ir 4–5 žingsnių paveikslėliai); pamokoje – ekrano žodis. 5 žingsnio rūšiavimo
#   žodžiai („Rūšiuoti pagal“, „Nuo mažiausio iki didžiausio įvertinimo“) – iš gyvo atsiliepimų puslapio 2026-12-18.
# - 5 žingsnis: pagalbos puslapis nuorodą į atsiliepimus vadina „Atsiliepimai“, bet pačiame parduotuvės puslapyje
#   ji yra eilutė po žvaigždutėmis „… įvertinimai“ (matyta tikrame puslapyje 2026-12-15); pamokoje – ekrano žodis.
# - „Skaityti ir keisti visus jūsų duomenis visose svetainėse“, „Atšaukti“ – pačios „Chrome“ lietuviški žodžiai
#   („Chromium“ kodas: chrome/app/resources/generated_resources_lt.xtb, ui/strings/translations/ui_strings_lt.xtb).
# - Parduotuvės ženkleliai („Pripažintas leidėjas“ – tapatybė patvirtinta; „Redaktoriaus pasirinkimas“), kurių
#   leidėjas negali nusipirkti: https://support.google.com/chrome_webstore/answer/1050673?hl=lt
# - „Chrome“ išjungia plėtinį, kuriame yra kenkėjiška programa arba kuris pažeidžia parduotuvės taisykles:
#   https://support.google.com/chrome/answer/187443
# - „Edge“ (3 žingsnio patarimas): https://support.microsoft.com/lt-lt/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026
#   („Microsoft“ lietuviškas puslapis išverstas mašinos, todėl „Edge“ parduotuvės nuoroda aprašyta, o ne cituojama.)
# - Netikri DI plėtiniai (2 ir 5 žingsnių įspėjimai): du plėtiniai, atsisiųsti per 900 000 kartų, kopijavo pokalbius su DI
#   (2026 m. sausis): https://www.securityweek.com/chrome-extensions-with-900000-downloads-caught-stealing-ai-chats/
#   Daugiau kaip 30 plėtinių, bent 260 000 naudotojų, ėmė el. laiškus ir raktus; vienas turėjo parduotuvės ženklelį
#   (2026 m. vasaris): https://www.theregister.com/2026/02/12/30_chrome_extensions_ai/
# Paveikslėliai: 3–5 žingsniai – tikra „Chrome“ internetinė parduotuvė neprisijungus, kiekviena kalba atskirai
# (capture/20-browser-extensions.ts). Kiti – bežodžiai bendros naršyklės piešiniai (public/media/shared/browser/):
# idėjos ir pačios naršyklės langai. Rašant pamoką niekas nebuvo diegiama ir prie jokios paskyros nesijungta.
# Šalies faktų šioje pamokoje nėra.
id: 20-browser-extensions
status: published
order: 20
group: internet
reviewed: 2026-12-14
title: "Naršyklės plėtiniai: kaip įsidiegti saugiai"
summary: Mažos papildomos programos naršyklei. Ką jos mato, kaip plėtinį patikrinti prieš diegiant ir kaip jį pašalinti.
minutes: 15
recipe: stay-safe
level: confident
teaches: [browser-extension]
platforms: [windows, mac, chromebook]
short:
  - Plėtinys – maža papildoma programa kompiuterio naršyklėje. Internetui ar DI naudoti plėtinių nereikia.
  - Daugelis plėtinių gali skaityti kiekvieną jūsų atidarytą puslapį. Plėtinį diekite tik tada, kai žinote, kam jo reikia.
  - 'Diekite tik iš pačios naršyklės parduotuvės, ne iš reklamos ar iššokusio lango. Naršyklei „Chrome“ tai **„Chrome“ internetinė parduotuvė**.'
  - 'Prieš diegdami patikrinkite tris dalykus: kas jį sukūrė, ką apie jį rašo žmonės ir ką jis nori matyti.'
  - 'Nebenaudojate? Pašalinkite: mygtukas su dėlionės detale, trys taškai šalia pavadinimo, tada **Pašalinti iš „Chrome“**.'
explain:
  image: media/shared/explain/toolbox.svg
  alt: Ant grindų stovi mėlyna įrankių dėžė su plaktuku ir atsuktuvu. Iš vienos pusės stovi žmogus. Iš kitos kitas žmogus tiesia dar vieną įrankį – geltoną veržliaraktį.
  lines:
    - Naršyklė – jūsų įrankių dėžė. Plėtinys – įrankis iš kažkieno kito.
    - Geras įrankis sutaupo darbo. Bet darbą padarysite ir be jo.
    - 'Kitaip nei plaktukas, šis įrankis gali jus stebėti: daugelis skaito kiekvieną atidarytą puslapį.'
    - Imkite jį iš tikros parduotuvės, žiūrėkite, kas pagamino, ir išimkite nenaudojamus.
steps:
  - title: Kas yra plėtinys
    kind: read
    text: |
      Naršyklė – tai programa, kuria atidarote interneto svetaines. „Chrome“, „Edge“, „Firefox“ ir „Safari“ yra naršyklės.

      Plėtinys – maža papildoma programa, kurią pridedate prie naršyklės. Vienas blokuoja reklamas. Kitas tikrina rašybą arba verčia puslapius. Įdiegti plėtiniai slepiasi už mygtuko su dėlionės detale viršuje dešinėje.

      Plėtiniai skirti kompiuterio naršyklei. Todėl ši pamoka – kompiuteriui.
    image:
      src: media/shared/browser/extension.svg
      alt: Naršyklės langas. Puslapyje – didelė dėlionės detalė. Rodyklė nuo jos veda į mygtuką su dėlionės detale viršuje dešinėje, jis apibrėžtas.
    tip: Internetui, el. paštui ar DI naudoti plėtinių nereikia. Neturėti nė vieno – saugus pasirinkimas.
  - title: Ką plėtinys mato
    kind: read
    text: |
      Plėtinys veikia jūsų atidarytuose puslapiuose. Todėl daugelis plėtinių gali tuos puslapius skaityti ir keisti.

      Vadinasi, viską: ką skaitote, ką rašote, jūsų el. paštą, banko puslapį.

      Dauguma plėtinių sąžiningi. Kai kurie sukurti tam, kad vogtų. O sąžiningą plėtinį gali nupirkti naujas, nesąžiningas savininkas.
    image:
      src: media/shared/browser/extension-sees.svg
      alt: Interneto puslapis su banko kortele ir slaptažodžio laukeliu. Šalia – didelė dėlionės detalė su akimi. Punktyrinės linijos nuo akies veda į kortelę ir į slaptažodį.
    warning: 2026 m. paaiškėjo, kad netikri „DI asistentų“ plėtiniai kopijavo žmonių pokalbius ir el. laiškus. Juos buvo įsidiegę šimtai tūkstančių žmonių.
  - title: Parduotuvę atidarykite patys
    kind: do
    open: {url: https://chromewebstore.google.com, name: Chrome internetinė parduotuvė}
    text: |
      „Chrome“ plėtiniai gaunami vienoje vietoje – „Chrome“ internetinėje parduotuvėje. Ją valdo „Google“.

      Paspauskite **Atidaryti chromewebstore.google.com**: naujame skirtuke atsivers „Chrome“ internetinė parduotuvė.

      Niekada nediekite plėtinio iš reklamos ar iš el. laiško. Taip pat nediekite iš lango, kuris sako, kad privalote ką nors įsidiegti.
    image:
      src: third-party/lt/20-browser-extensions/3.webp
      alt: Naršyklės adreso eilutė su adresu chromewebstore.google.com, ji apibrėžta. Po ja – „Chrome“ internetinės parduotuvės pradžios puslapis.
      credit: Chrome yra Google LLC prekių ženklas.
    tip: Naudojate „Edge“? Viršuje dešinėje paspauskite tris taškus, tada **Plėtiniai**. Ten rasite nuorodą į „Edge“ parduotuvę. Tikrinkite taip pat, kaip aprašyta čia.
  - title: Pažiūrėkite, kas jį sukūrė
    kind: do
    text: |
      Parduotuvėje paspauskite bet kurį plėtinį, pavyzdžiui, „Google“ vertėją. Atsidarys jo puslapis. Po pavadinimu parašyta, kas jį siūlo. Paveikslėlyje vertėją siūlo „Google“.

      Ar tai ta įmonė, kurios tikėjotės? Plėtinį turi siūlyti įmonė, kurią žinote, o ne niekam nežinomas vardas.

      Mažas ženklelis su varnele šalia kūrėjo reiškia, kad „Google“ patikrino, kas tas kūrėjas.
    image:
      src: third-party/lt/20-browser-extensions/4.webp
      alt: Plėtinio „„Google“ vertėjas“ puslapis parduotuvėje. Po pavadinimu rodyklė rodo į apibrėžtą kūrėjo vardą „Google“ su mažu ženkleliu su varnele.
      credit: Chrome yra Google LLC prekių ženklas.
    tip: 'Patikimiausias kelias iki tikrojo plėtinio: atidarykite pačios įmonės svetainę ir spauskite jos nuorodą į parduotuvę.'
  - title: Paskaitykite, ką rašo žmonės
    kind: do
    text: |
      Tame pačiame puslapyje pažiūrėkite į žvaigždutes ir į naudotojų skaičių: paveikslėlyje jie apibrėžti. Tada paspauskite eilutę po žvaigždutėmis, kuri baigiasi žodžiu **įvertinimai**: į ją rodo rodyklė. Atsidarys atsiliepimai.

      Perskaitykite kelis blogiausius atsiliepimus: prie **Rūšiuoti pagal** pasirinkite **Nuo mažiausio iki didžiausio įvertinimo**. Iš jų matyti, kas būna negerai.

      Būkite atsargūs, jei visi atsiliepimai trumpi, vienodi ir parašyti per kelias dienas. Atsiliepimus galima nupirkti.
    image:
      src: third-party/lt/20-browser-extensions/5.webp
      alt: Tas pats plėtinio puslapis. Apibrėžta eilutė su žvaigždutėmis, naudotojų skaičiumi ir paskutinio atnaujinimo metais. Rodyklė rodo į nuorodą „įvertinimai“ po žvaigždutėmis.
      credit: Chrome yra Google LLC prekių ženklas.
    warning: Daug naudotojų ir ženklelis – geri požymiai, bet ne įrodymas. Vienas iš netikrų DI plėtinių turėjo parduotuvės ženklelį.
  - title: Perskaitykite, ko jis prašo
    kind: do
    text: |
      Paspauskite **Prid. į „Chrome“**. Atsidarys mažas langas, bet plėtinys dar nebus įdiegtas. Lange išvardyta, ką plėtinys galės daryti.

      Plačiausias leidimas – **Skaityti ir keisti visus jūsų duomenis visose svetainėse** (1). Su juo plėtinys mato viską, ką darote naršyklėje.

      Rašybos tikrinimui to reikia. Skaičiuotuvui – ne. Prašo daugiau, negu reikia? Spauskite **Atšaukti** (2), šviesų mygtuką.
    image:
      src: media/shared/browser/extension-asks.svg
      alt: Mažas langas su plėtinio pavadinimu, dviem eilutėmis, kurių kiekviena prasideda akimi, ir dviem mygtukais po jomis. 1 – apibrėžtos abi eilutės. 2 – apibrėžtas šviesus mygtukas.
    explain:
      diagram: compare
      left: {parts: [someone, {show: key, look: amber}], mark: tick}
      right: {parts: [someone, {show: key, look: amber, many: true}], mark: cross}
      alt: Dvi pusės. Kairėje meistras gauna vieną geltoną raktą – žalia varnelė. Dešinėje tas pats meistras gauna visą krūvą raktų – raudonas kryžiukas.
      lines:
        - Leidimas – tai raktas, kurį atiduodate.
        - Santechnikui reikia vonios rakto, o ne visų kambarių raktų.
        - '**Skaityti ir keisti visus jūsų duomenis visose svetainėse** – tai visas raktų ryšulys.'
        - Kai kuriems sąžiningiems įrankiams jo tikrai reikia. Nesuprantate, kam? Spauskite **Atšaukti**.
    tip: Sutinkate su sąrašu? Spauskite **Pridėti plėtinį**. Norėjote tik pažiūrėti? Spauskite **Atšaukti** – niekas nebus įdiegta.
  - title: Laikykite jį matomoje vietoje
    kind: do
    text: |
      Naujas plėtinys dažnai slepiasi už mygtuko su dėlionės detale viršuje dešinėje. Šis mygtukas vadinasi **Plėtiniai**. Paspauskite jį (1).

      Atsidarys jūsų plėtinių sąrašas. Šalia pavadinimo paspauskite smeigtuką (2).

      Dabar plėtinio mygtukas lieka šalia adreso eilutės. Spauskite jį, kai plėtinio prireiks.
    image:
      src: media/shared/browser/extension-pin.svg
      alt: Mygtukas su dėlionės detale viršuje dešinėje pažymėtas skaičiumi 1. Po juo atsidariusiame sąraše smeigtukas šalia pirmojo plėtinio apibrėžtas ir pažymėtas skaičiumi 2.
    tip: Nieko neįdiegėte? Tada nėra ko prisegti ar šalinti. Šį ir kitą žingsnį perskaitykite ateičiai.
  - title: Pašalinkite plėtinį
    kind: do
    text: |
      Vėl paspauskite mygtuką su dėlionės detale. Šalia plėtinio, kurį norite pašalinti, paspauskite tris taškus (1).

      Meniu pasirinkite **Pašalinti iš „Chrome“** (2). Tada patvirtinkite mygtuku **Pašalinti**.

      Plėtinio iškart nebelieka. Vėliau galėsite jį vėl įsidiegti iš parduotuvės.
    image:
      src: media/shared/browser/extension-remove.svg
      alt: Plėtinių sąrašas. Trys taškai šalia pirmojo plėtinio pažymėti skaičiumi 1. Atsidariusiame meniu eilutė su šiukšliadėže apibrėžta ir pažymėta skaičiumi 2.
    tip: Šį sąrašą peržiūrėkite du kartus per metus. Pašalinkite viską, ko nenaudojate arba neprisimenate įdiegę.
  - title: Ženklai, kad kažkas negerai
    kind: spot
    text: |
      Matote bent vieną iš šių ženklų? Tada plėtinio nediekite, o jau įdiegtą pašalinkite:

      1. Jo pavadinimas kopijuoja žinomą pavadinimą ir prideda žodį ar du.
      2. Puslapis ar langas ragina jį įsidiegti ir skubina.
      3. Jį įdiegus visur atsirado reklamų arba pasikeitė paieškos puslapis.

      „Chrome“ gali ir pati išjungti plėtinį ir parašyti, kad jis nesaugus. Palikite jį išjungtą ir pašalinkite.
    image:
      src: media/shared/browser/extension-flags.svg
      alt: 'Trys ženklai: 1 – du plėtiniai beveik vienodais pavadinimais, prie antrojo klaustukas; 2 – langas su įspėjimo ženklu ir atsisiuntimo mygtuku; 3 – puslapis, uždengtas mažais raudonais langais.'
    tip: Rašėte slaptažodį, kol naršyklėje buvo blogas plėtinys? Tą slaptažodį pakeiskite. Žr. [pamoką apie slaptažodžius](lesson:03-passwords).
---
Plėtinys naršyklei ką nors prideda: blokuoja reklamas, tikrina rašybą, verčia. Blogas plėtinys gali skaityti viską, ką darote internete. Ši pamoka parodo, kaip juos atskirti.

Reikės kompiuterio su naršykle „Chrome“. Žingsnius galima atlikti nieko neįdiegus: pažiūrėkite ir paspauskite **Atšaukti**.

Trečio, ketvirto ir penkto žingsnių paveikslėliai – tikra „Chrome“ internetinė parduotuvė. Kiti – paprasti piešiniai: tikrame ekrane žodžių daugiau, bet viskas yra tose pačiose vietose.
