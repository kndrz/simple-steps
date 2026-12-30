---
# Pamoka: telefonas po paleidimo iš naujo prašo SIM PIN arba jau PUK kodo. Ne mokinio tekstas.
# Kodėl ši pamoka: žmonės painioja SIM PIN su ekrano kodu, spėlioja ir visam laikui užblokuoja kortelę.
# Šaltiniai (puslapiai atidaryti ir perskaityti 2026-12-26):
# - SIM PIN nėra ekrano kodas („Samsung“, https://www.samsung.com/hk_en/support/mobile-devices/what-is-puk-code/): „only required
#   when you turn on your device, which is different from the screen lock“. „Google“ („Pixel“, SIM kortelės apsauga PIN kodu,
#   https://support.google.com/pixelphone/answer/15146908?hl=lt): „Bus prašoma įvesti SIM kortelės PIN kodą, kai bus įjungtas
#   įrenginys“; saugo, kad svetimas nevaldytų telefono numerio. „Apple“ (https://support.apple.com/lt-lt/118228, tekstas
#   angliškas): po paleidimo iš naujo SIM užsirakina, būsenos juostoje – „Locked SIM“; PIN reikia „for phone calls and
#   cellular-data usage“. Apie „Wi-Fi“ ten neparašyta, todėl pamoka sako tik „gali veikti“.
# - Nespėlioti („Apple“, https://support.apple.com/lt-lt/150214, tekstas angliškas): „Never try to guess a SIM PIN or Personal
#   Unlocking Key (PUK) code. The wrong guess can permanently lock your SIM card or eSIM“; skambinti operatoriui, kuris davė SIM.
# - Trys PIN klaidos, PUK iš 8 skaitmenų, 10 PUK klaidų ir kortelę teks keisti („Bitė“, https://www.bite.lt/skubi-pagalba).
#   Ten pat: kodai „SIM kortelės pakuotėje arba kortelės laikiklyje“, savitarnoje „Mano BITĖ“ arba paskambinus; įvedus PUK
#   naujas PIN sugalvojamas ir suvedamas du kartus; PIN galioja, „kol jūs … nepakeičiate jo nauju“.
# - Dar „Bitė“ (https://www.bite.lt/profai/kaip-nuimti-pin): kodą operatorius pasako patvirtinus tapatybę, numerio savininkui.
# - „Tele2“ (https://tele2.lt/pagalba/sos/iranga-sim-kortele/ka-daryti-jei-uzblokavau-korteles-pin-puk-kodus): po trijų klaidų
#   blokuojama, PUK – „Mano TELE2“ arba klientų aptarnavime, naujas PIN „iš keturių ar daugiau skaitmenų“.
# - „Telia“: pagalbos puslapis („Kaip „Mano Telia“ savitarnoje pasižiūrėti PIN ir PUK kodus…“) atsidarė be teksto; iš jo imtas
#   tik savitarnos vardas, matytas paieškos rezultatuose.
# - „Vodafone“ Čekijoje (https://www.vodafone.cz/pece/en/my-number/pin-and-puk/pin-and-puk-codes/): tie patys skaičiai (3, 10,
#   8 skaitmenys); savitarna gali prašyti kodo SMS žinute; PUK ant kortelės gali dengti pilkas sluoksnis.
# - Skambintojas prašo kodo („O2“, https://www.o2.co.uk/help/safety-and-security/fraud-scams-and-unwanted-calls/scam-calls-and-messages):
#   „we’d never call you and ask for one-time passcodes, passwords, PINs“, abejojant – padėti ragelį ir paskambinti patiems.
# SIM PIN įjungti ar išjungti pamoka nemoko ir spėti praktikai neprašo.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/sim/), ne vieno gamintojo ekranai: which-code.svg
#   (SIM PIN ir ekrano kodo langai), tries.svg (trys klaidos, užrakinta SIM; 10 klaidų, perbraukta SIM), card.svg (plastikinė
#   kortelė su išimtos SIM vieta ir kodais), puk.svg (PUK, tada naujas PIN), at-home.svg (lapelis ir stalčius namuose),
#   ask-pin.svg (SIM PIN langas be žymų, klausimui). Kodai juose sugalvoti.
id: 221-sim-pin
status: published
unverified: "tikrame telefone SIM PIN ir PUK langų niekas nematė: jie nubraižyti bendrai, „Android“ ir „iPhone“ langai bei jų mygtukai gali atrodyti kitaip; ar užrakinus SIM veikia „Wi-Fi“, šaltiniai tiesiai nesako; „Telia“ pagalbos puslapio teksto perskaityti nepavyko"
order: 490
group: device
reviewed: 2026-12-26
title: Telefonas prašo SIM PIN arba PUK kodo
summary: Paleistas iš naujo telefonas gali paprašyti kodo, kurio neatsimenate. Nespėliokite – sužinokite, kur jis užrašytas.
minutes: 4
recipe: stay-safe
level: everyday
teaches: [sim-pin]
skills: {sim-pin: 'Rasti SIM kortelės PIN ir PUK kodus ir jų neužblokuoti'}
platforms: [android, iphone]
sensitive: true
short:
  - Telefonas jau užrakintas? Skaitykite šią pamoką kitame įrenginyje.
  - SIM PIN nėra ekrano kodas. Telefonas jo prašo tik tada, kai jį įjungiate ar paleidžiate iš naujo.
  - Nespėliokite. Po trijų klaidų paprastai reikia PUK kodo, o spėliodami ir jį, kortelę galite prarasti visam laikui.
  - Abu kodai būna ant plastikinės kortelės, iš kurios išimta SIM. Jos neturite? Kodus rasite operatoriaus savitarnoje arba sužinosite jam paskambinę.
  - Raskite tą kortelę šiandien ir laikykite namuose. Skambinančiam nepažįstamajam kodų nesakykite.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 tip: the country's mobile operators and the names of their self-service sites
steps:
  - title: Kurio kodo prašo telefonas?
    kind: spot
    text: Paleistas iš naujo telefonas gali prašyti dviejų skirtingų kodų. SIM PIN (1) saugo jūsų telefono numerį. Šį kodą atpažinsite iš žodžio „SIM“. Ekrano kodą (2) naudojate kasdien. Vienas kito jie nepakeičia.
    image:
      src: media/shared/sim/which-code.svg
      alt: 'Du telefonai. 1 – pirmojo viršuje apibrėžtas SIM kortelės ženklas su spyna, po juo vieta keturiems skaitmenims. 2 – antrojo viršuje vien spyna, apibrėžta vieta ekrano kodui.'
    tip: Telefonas laukia kodo jau dabar? Skaitykite kitame įrenginyje. Atrakinus ekraną, „Wi-Fi“ gali veikti ir su užrakinta SIM.
  - title: Nespėliokite
    kind: read
    text: Nežinote SIM PIN? Nebandykite atspėti. Paprastai po trijų klaidų SIM kortelė užsiblokuoja. Tada telefonas prašo PUK – 8 skaitmenų kodo, kuris ją atblokuoja.
    image:
      src: media/shared/sim/tries.svg
      alt: 'Kairėje trys kryželiai, po jais SIM kortelė su spyna. Rodyklė į dešinę: skaičius 10 su kryželiu, po juo perbraukta SIM kortelė.'
    warning: 'PUK irgi nespėliokite: dažniausiai po 10 klaidų kortelė užsiblokuoja visam laikui.'
    tip: Kortelė jau nebeveikia? Paprašykite operatoriaus naujos.
  - title: Raskite kodus šiandien
    kind: do
    away: none
    text: Suraskite plastikinę kortelę, iš kurios išimta SIM (1). Ant jos arba kartu gautuose popieriuose būna PIN ir PUK (2). Neradote ar turite eSIM? Ieškokite operatoriaus savitarnoje arba skambinkite jam iš kito telefono.
    image:
      src: media/shared/sim/card.svg
      alt: 'Plastikinė kortelė. 1 – kairėje apibrėžta tuščia vieta, iš kurios išimta SIM. 2 – dešinėje apibrėžti du kodai: keturių ir aštuonių skaitmenų.'
    tip: Savitarnos vadinasi „Mano Telia“, „Mano Bitė“ ir „Mano Tele2“. Prisijungiant prie savitarnos siunčiamas SMS kodas? Užrakinta SIM jo negaus, todėl skambinkite. Operatorius paprašys patvirtinti, kas esate.
  - title: Kai telefonas prašo kodo
    kind: read
    text: Jei telefonas prašo PIN, įrašykite rastąjį. Jei prašo PUK, įrašykite jį (1), tada sugalvokite naują 4 skaitmenų PIN ir įrašykite jį du kartus (2). Kodas netiko? Daugiau nebandykite, skambinkite operatoriui.
    image:
      src: media/shared/sim/puk.svg
      alt: 'Du telefonai su SIM kortelės ženklu. 1 – pirmajame apibrėžta vieta aštuoniems PUK skaitmenims. 2 – antrajame apibrėžta vieta keturiems naujo PIN skaitmenims.'
    tip: 'Kada nors keitėte PIN? Tada kodas ant plastikinės kortelės nebetinka: galioja jūsų sugalvotas.'
  - title: Užsirašykite ir laikykite namuose
    kind: do
    away: none
    text: Užsirašykite SIM PIN ir PUK (1). Lapelį ir plastikinę kortelę laikykite namuose (2), ne prie telefono. Skambina nepažįstamas žmogus ir prašo šių kodų? Nesakykite – padėkite ragelį.
    image:
      src: media/shared/sim/at-home.svg
      alt: '1 – ant lapelio su SIM kortelės ženklu apibrėžti du kodai. Rodyklė į namą: 2 – apibrėžta spintelė, į kurios stalčių įdėtas lapelis.'
    tip: Dėl kodo operatoriui skambinkite patys. Numerį imkite iš jo svetainės ar sąskaitos.
---
Kol telefonas veikia, skirkite kelias minutes ir raskite savo SIM kortelės kodus. Jei jis jau užrakintas, skaitykite šią pamoką kitame įrenginyje.
