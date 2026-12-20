---
id: 04-scams
status: published
order: 4
group: safe
title: Sukčiai Lietuvoje – kaip juos atpažinti
summary: Netikros SMS apie siuntinius, skambučiai „iš banko“ ar „iš Sodros“ ir „artimasis pateko į bėdą“. Kaip atpažinti ir ką daryti.
minutes: 15
recipe: stay-safe
level: start
teaches: [spot-scam]
# Facts checked 2026-12-14 (Lithuania):
# - Hang up, share no data, call the bank yourself on its official number; 112 for fraud; typical patterns
#   (fake officials, "safe account", app installs, investment and romance scams): Lietuvos bankas, police and
#   the banks' association, campaign "Padėk ragelį",
#   https://www.lb.lt/lt/naujienos/pradedama-kampanija-padek-rageli-raginama-nesuteikti-sukciams-progos
# - Report to the police on epolicija.lt or 112, keep the evidence: https://policija.lrv.lt/lt/naujienos/pranesk-apie-sukciavima/
# - Fake messages and websites: NKSC, phone 1843, https://www.nksc.lt/pranesti.html
# - Sodra and VMI do not ask for money, card data or codes by SMS:
#   https://sodra.lt/naujienos/melagingos-zinutes-apie-skola-sodrai-nespauskite-nuorodu-telefone
#   https://www.vmi.lt/evmi/gavau-itartina-pranesima-is-vmi
# - Fake parcel SMS in the name of Lietuvos paštas and DPD:
#   https://www.lrt.lt/naujienos/verslas/4/2978226/ispeja-gyventojus-sukciai-masiskai-siuncia-zinutes-apie-tariamai-sulaikytas-siuntas
# - Smart-ID: PIN1 signs in, PIN2 confirms payments and signatures; nobody ever needs your PINs; cancel a
#   request you did not start: https://www.smart-id.com/help/faq/pin-codes/smart-id-asks-for-a-pin-code-without-you-initiating-the-authorisation/
# - Smart-ID PINs cannot be changed; if someone else may know them, delete the Smart-ID account and make a new
#   one (read 2026-12-19): https://www.smart-id.com/help/faq/pin-codes/pin-codes-are-permanent-and-can-t-be-changed/
# - Phone app words (read 2026-12-19, step 4 tip): iPhone keypad „Įtraukti numerį“ › „Sukurti naują adresatą“
#   (iOS 27 CallsDialer ADD_NUMBER, ADD_TO_NEW, via applelocalization.com); Android (AOSP Dialer, Google Phone)
#   „Kurti naują kontaktą“ (search_shortcut_create_new_contact, values-lt). Samsung's own Phone app not checked.
short:
  - Žinutė skubina, gąsdina ar žada pinigų? Sustokite. Tai pagrindinis sukčių ženklas.
  - Nespauskite nuorodų netikėtose žinutėse apie siuntinius, baudas ar užblokuotas sąskaitas.
  - Bankas, policija ar „Sodra“ niekada neprašo pasakyti slaptažodžių, kodų ar Smart-ID PIN – nei telefonu, nei žinute.
  - Abejojate? Padėkite ragelį, patys susiraskite oficialų numerį ir paskambinkite juo.
  - Jau sumokėjote ar pasakėte kodą? Tuoj pat skambinkite savo bankui, tada – policijai.
explain:
  image: media/shared/explain/stranger-at-door.svg
  alt: Žmogus stovi savo atvirame tarpduryje ir laiko raktą. Lauke nepažįstamasis su kepure atnešė siuntinį ir tiesia ranką į raktą. Tarp jų – raudonas kryžiukas.
  lines:
    - Sukčius – tai nepažįstamasis prie jūsų durų su siuntiniu, kurio neužsisakėte.
    - 'Jis skuba ir pirmiausia nori kokios nors smulkmenos: mokėjimo, kortelės numerio, kodo.'
    - Kepurė ir siuntinys nieko neįrodo. Jų gali gauti bet kas.
    - Rakto neduokite. Uždarykite duris ir paskambinkite įmonei numeriu, kurį susiradote patys.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  title: scams in Lithuania
  summary: calls "from Sodra", the social insurance office
  short 3: Sodra and the Smart-ID PIN codes
  short 5: who to call
  step 2 tip: the companies and offices whose names scammers use in Lithuania
  step 7 tip: Smart-ID and its PIN1 and PIN2 codes
  step 8 tip: 'where to report a scam in Lithuania: 112, epolicija.lt, the cyber security centre 1843'
  step 8 warning: Smart-ID PINs told to someone
steps:
  - title: Trys ženklai, kad tai sukčiai
    kind: read
    text: |
      Sukčiai rašo ir skambina visiems. Beveik visada juos išduoda trys dalykai:

      1. Skubina: „tuoj pat“, „per 24 valandas“.
      2. Gąsdina ar vilioja: bauda, užblokuota sąskaita, laimėjimas, grąžinami pinigai.
      3. Prašo pinigų, kortelės duomenų, kodo ar paspausti nuorodą.

      Pamatėte bent vieną ženklą? Sustokite.
    image:
      src: media/shared/safety/scam-signs.svg
      alt: 'Trys ženklai: 1 – laikrodis (skubina), 2 – įspėjamasis trikampis (gąsdina arba vilioja), 3 – kortelė ir slaptažodis (prašo duomenų).'
  - title: Netikra žinutė apie siuntinį
    kind: spot
    text: |
      Žinutė, kurios nelaukėte: „Jūsų siuntinys sulaikytas. Sumokėkite 1,99 € per 24 valandas“.

      Ženklai: nepažįstamas siuntėjas (1), skubus terminas (2) ir nuoroda (3).

      Laukiate siuntinio? Patys atsidarykite kurjerio programėlę ar svetainę.
    image:
      src: media/shared/safety/scam-message.svg
      alt: Telefone – žinutė. Skaičiumi 1 pažymėtas nepažįstamas siuntėjas, 2 – eilutė su laikrodžiu, 3 – mėlyna nuoroda su raudonu kryželiu šalia.
    tip: |
      Tai dažniausia apgavystė. Netikra svetainė paprašys kortelės duomenų. Tokia pati žinutė gali ateiti ir banko ar elektros tiekėjo vardu. Taisyklė ta pati.

      Lietuvoje sukčiai dažnai rašo „Lietuvos pašto“, DPD, „Sodros“ ar VMI vardu. Nė viena iš jų žinute neprašo kortelės duomenų ar kodų.
    warning: Nuorodos nespauskite – ji veda į netikrą svetainę.
  - title: Skambutis „iš banko“ ar „iš policijos“
    kind: spot
    text: |
      Kažkas skambina „iš banko“ ar „iš policijos“. Esą iš jūsų sąskaitos dingsta pinigai.

      Prašo kodų, liepia pervesti pinigus į „saugią sąskaitą“ ar įdiegti programėlę.

      Tikras bankas ir policija taip nedaro. Padėkite ragelį.
    image:
      src: media/shared/safety/call-asks-code.svg
      alt: Telefone – skambutis iš nepažįstamo numerio. Skambinantysis klausia slaptažodžio ir kortelės duomenų. Apibrėžtas raudonas mygtukas pokalbiui baigti.
    tip: Padėti ragelį nėra nemandagu. Skambinantysis gali prisistatyti ir tyrėju arba sakyti, kad jūsų vardu imama paskola.
    warning: Sukčiai moka parodyti net tikrą banko numerį ar jūsų išsaugotą banko vardą.
  - title: Išsisaugokite tikrą banko numerį
    kind: do
    away: true
    text: |
      Pasiruoškite dabar, kol niekas neskubina. Numerį imkite iš kortelės kitos pusės ar oficialios banko svetainės.

      Programėlėje „Telefonas“ įveskite jį, bet neskambinkite. Paspauskite naujo kontakto mygtuką („iPhone“: **Įtraukti numerį**). Išsaugokite jį vardu „Mano bankas“.
    image:
      src: media/shared/safety/save-number.svg
      alt: Mokėjimo kortelės kita pusė, joje apibrėžtas banko telefono numeris. Rodyklė rodo į telefoną, kuriame šis numeris įvestas. Po numeriu apibrėžtas naujo kontakto mygtukas (žmogaus ženklas su pliusu).
      marked: [Įtraukti numerį]
    tip: |
      „iPhone“ telefone paspauskite **Įtraukti numerį**, tada **Sukurti naują adresatą**. „Android“ telefone paspauskite **Kurti naują kontaktą**. Kai kuriuose telefonuose žodžiai šiek tiek kitokie. Numerį rasite ir banko sutartyje.

      Abejojate, ar skambino tikrai bankas? Padėję ragelį, paskambinkite jam patys šiuo numeriu. Neskambinkite numeriu, kurį padiktavo skambinęs žmogus arba kuris parašytas žinutėje.
  - title: „Mama, sugedo mano telefonas“
    kind: spot
    text: |
      Žinutė iš nepažįstamo numerio: neva sugedo jūsų vaiko ar draugo telefonas ir jam skubiai reikia pinigų.

      Kitas variantas – skambutis: artimasis esą pateko į avariją ir reikia sumokėti gydytojui ar pareigūnui.

      Prieš ką nors darydami, paskambinkite artimajam jo senuoju numeriu.
    image:
      src: media/shared/safety/scam-relative.svg
      alt: Kairėje nepažįstamas siuntėjas žinute prašo pinigų – taip nedarykite. Dešinėje – skambutis artimajam jo tikruoju numeriu.
    tip: Dažniausiai artimasis atsilieps ir nieko apie tai nežinos. Šeimoje galite susitarti dėl slapto žodžio. Kas jo nežino, tas ne jūsų artimasis.
  - title: Pasiūlymas, kuris per geras
    kind: spot
    text: |
      Reklama žada didelį pelną be rizikos. Žinutė sveikina laimėjus prizą. Naujas pažįstamas internete po kelių savaičių paprašo paskolinti. Tai sukčiai.

      Parduodate daiktą, o „pirkėjas“ atsiunčia nuorodą kortelės duomenims? Irgi sukčius: pinigams gauti užtenka sąskaitos numerio.
    image:
      src: media/shared/safety/scam-offer.svg
      alt: Žvejybos kabliukas su monetomis vietoj masalo. Šalia – dovanų dėžė ir raudonas kryželis.
    tip: Kortelės kodų ir slaptažodžių pinigams gauti niekada nereikia.
  - title: Prašymas patvirtinti, kurio nelaukėte
    kind: spot
    text: |
      Programėlė telefone prašo PIN kodo, nors niekur nesijungėte ir nieko nemokėjote?

      Kodo neveskite. Prašymą atšaukite. Taip pat darykite, jei skambinantysis liepia kodu „patvirtinti“ ar „atšaukti“ mokėjimą.
    image:
      src: media/shared/safety/confirm-request.svg
      alt: Telefone – langas PIN kodui įvesti, šalia – didelis klaustukas. Apibrėžtas atšaukimo mygtukas su kryželiu.
    tip: Lietuvoje tai dažniausiai „Smart-ID“ programėlė. PIN1 skirtas prisijungti, PIN2 – mokėjimui patvirtinti ar dokumentui pasirašyti. Jų neprašo nei bankas, nei policija, nei „Smart-ID“.
    warning: Įvedę PIN kodą, leisite kitam žmogui prisijungti ar mokėti jūsų vardu.
  - title: Jei jau sumokėjote ar pasakėte kodą
    kind: read
    text: |
      Taip nutinka ir atsargiems žmonėms. Dabar svarbiausia – greitis.

      1. Tuoj pat paskambinkite bankui („Mano bankas“).
      2. Praneškite policijai.
      3. Pakeiskite slaptažodžius – pirmiausia banko ir el. pašto.

      Žinučių netrinkite – tai įrodymas.
    image:
      src: media/shared/safety/act-fast.svg
      alt: 'Trys žingsniai: 1 – skambutis bankui, 2 – skambutis policijai, 3 – senas raktas pakeičiamas nauju.'
    tip: Bankas gali sustabdyti mokėjimą ir užblokuoti kortelę. Lietuvoje policijai skambinkite 112 arba praneškite svetainėje [epolicija.lt](https://www.epolicija.lt). Apie netikras žinutes ir svetaines galima pranešti Nacionaliniam kibernetinio saugumo centrui telefonu 1843.

      „Smart-ID“ PIN kodų pakeisti negalima, todėl paskyrą reikia susikurti iš naujo.
    warning: Pasakėte „Smart-ID“ PIN? Ištrinkite tą paskyrą ir susikurkite naują.
---
Sukčiai nėra kvaili, ir apgauti galima bet ką. Ši pamoka parodo, kaip jie veikia ir ką tada daryti.
