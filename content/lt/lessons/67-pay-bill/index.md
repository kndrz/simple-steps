---
# Paslaugų pamoka: sąskaita apmokama banko programėle. Ne mokinio tekstas.
# Kodėl ši pamoka: 29 pamokos šaltinis (Lietuvos banko apklausa, 2025) – žmonės eina į banko skyrių pagalbos su
# mobiliąja bankininkyste; sąskaitos apmokėjimas – kasdienis to atvejis.
# Faktai (2026-12-25; prisijungusio banko ekrano niekas nematė, todėl unverified:):
# - Lietuvos IBAN – „LT“ ir 18 skaitmenų, iš viso 20 ženklų (Lietuvos bankas, https://www.lb.lt/lt/iban-ir-finansu-istaigu-kodai;
#   „Lietuvos bankuose IBAN sąskaitos numerį sudaro 20 simbolių“, skaityta 2026-12-25).
# - Gavėjo patikra (Verification of Payee): nuo 2025 m. spalio euro zonos bankai, ir Lietuvos, palygina įrašytą
#   gavėjo vardą su sąskaitos savininku ir parodo „sutampa, beveik sutampa, nepavyko patikrinti, nesutampa“;
#   „nesutampa“ – galimas sukčiavimas (LRT, 2025-10-03, https://www.lrt.lt/en/news-in-english/19/2700749/;
#   Artea, https://www.artea.lt/en/private/daily-banking/payments/transfers-in-euro/verification-of-payee).
# - Įmokos kodas komunalinių paslaugų sąskaitose – bendrai žinoma praktika, ne konkretaus banko puslapis.
# - Mokėjimą patvirtinate „Smart-ID“ PIN2 ar banko programėlės kodu (29 pamokos šaltiniai).
# - QR kodo nuskaitymas mokėjimo formoje – ne kiekviename banke, todėl patarimas sąlyginis („yra kameros ženklas?“).
# - Laiškai apie „pasikeitusį“ sąskaitos numerį – žinoma sukčių schema; atsakas – skambinti įmonei žinomu numeriu.
# Kiekvieno banko programėlė kitokia, todėl žingsniai rodo vietą ir išvaizdą, o žodžiai – tik kabutėse patarime.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/bill/*.svg). Bankas – pastato ženklas.
id: 67-pay-bill
status: published
order: 296
group: services
reviewed: 2026-12-25
unverified: "Prisijungusio banko programėlės niekas nematė: visa eiga (mokėjimų ženklas, naujas mokėjimas, forma, QR ženklas, santrauka, gavėjo patikra, varnelė ir kvitas) nubraižyta bendrai, ne pagal vieną banką, todėl žingsniai rodo vietą ir išvaizdą, ne mygtuko žodį"
title: Sumokėkite sąskaitą banko programėle
summary: Gavote sąskaitą už elektrą ar internetą? Sumokėkite ją telefonu per kelias minutes, neidami į banką.
minutes: 4
recipe: how-to
level: everyday
sensitive: true
teaches: [pay-bill]
skills: {pay-bill: Sumokėti sąskaitą banko programėle}
uses: [confirm-on-phone]
platforms: [android, iphone]
short:
  - Sąskaitoje raskite gavėją, sąskaitos numerį, sumą ir mokėjimo paskirtį.
  - Banko programėlėje atidarykite mokėjimus ir pradėkite naują mokėjimą.
  - Įrašykite viską tiksliai kaip sąskaitoje, tada patikrinkite numerį ir sumą.
  - Patvirtinkite mokėjimą „Smart-ID“ PIN2 ar banko programėlės kodu.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 4: 'how a payment is confirmed: Smart-ID PIN2 or the bank app''s code'
  step 1 tip: what an account number looks like here and the payment code on household bills
  step 4 tip: 'how a payment is confirmed: Smart-ID PIN2 or the bank app''s code'
steps:
  - title: Ko reikės
    kind: read
    text: 'Pasiruoškite sąskaitą – popierinę ar atsiųstą el. paštu. Jums reikės keturių dalykų: gavėjo (1), jo sąskaitos numerio (2), sumos (3) ir to, ką įrašyti į paskirtį (4).'
    image:
      src: media/shared/bill/bill-parts.svg
      alt: 'Popierinė sąskaita. 1 – gavėjo pavadinimas, 2 – ilgas sąskaitos numeris, 3 – suma, 4 – kodas 123456. Apačioje – QR kodas.'
    tip: Lietuvoje sąskaitos numeris prasideda raidėmis LT ir turi 20 ženklų. Sąskaitoje už elektrą, vandenį ar šildymą dažnai yra įmokos kodas – jį įrašysite į paskirtį (4).
  - title: Pradėkite mokėjimą
    kind: do
    away: true
    text: Atidarykite banko programėlę ir prisijunkite. Apačioje paspauskite mokėjimų ženklą, pavyzdžiui, dvi rodykles (1). Tada paspauskite naujo mokėjimo mygtuką (2).
    image:
      src: media/shared/bill/bill-new.svg
      alt: 'Du telefonai su banko programėle. 1 – apatinėje juostoje apibrėžtas ženklas su dviem rodyklėmis. 2 – kitame ekrane viršuje apibrėžtas mėlynas mygtukas su pliusu.'
    tip: Kiekvieno banko programėlė atrodo šiek tiek kitaip. Ieškokite žodžių „Mokėjimai“, „Pervesti“ ar „Naujas mokėjimas“. Sąskaita atėjo žinute ar laišku su nuoroda „sumokėti“? Nuorodos nespauskite – mokėkite per savo banko programėlę.
  - title: Užpildykite formą
    kind: do
    away: true
    text: Įrašykite gavėją (1) ir jo sąskaitos numerį (2) – tiksliai kaip sąskaitoje. Tada įrašykite sumą (3) ir paskirtį ar įmokos kodą (4).
    image:
      src: media/shared/bill/bill-form.svg
      alt: 'Telefone mokėjimo forma su keturiais laukeliais, apibrėžti visi: 1 – gavėjas, 2 – sąskaitos numeris, 3 – suma, 4 – kodas. Apačioje mėlynas mygtukas.'
    tip: Prie laukelių yra kameros ženklas? Paspauskite jį ir nuskaitykite sąskaitos QR kodą – laukeliai užsipildys patys. Laiške ar žinutėje rašoma, kad sąskaitos numeris pasikeitė? Pirma paskambinkite įmonei jums žinomu numeriu.
  - title: Patikrinkite ir patvirtinkite
    kind: do
    away: true
    text: Paspauskite mėlyną mygtuką apačioje. Patikrinkite gavėjo pavadinimą, sąskaitos numerį ir sumą, tada vėl paspauskite mygtuką (1) ir patvirtinkite. Atsiras žalia varnelė, o po ja – kvitas (2).
    image:
      src: media/shared/bill/bill-confirm.svg
      alt: 'Du telefonai. 1 – mokėjimo santraukoje apibrėžtas mėlynas mygtukas apačioje. 2 – kitame ekrane po žalia varnele apibrėžtas mygtukas su dokumento ženklu.'
    warning: Bankas praneša, kad gavėjo pavadinimas nesutampa? Nemokėkite – paskambinkite įmonei jums žinomu numeriu.
    tip: Patvirtinkite „Smart-ID“ PIN2 ar banko programėlės kodu. Tvirtinkite tik mokėjimą, kurį ką tik pradėjote patys. Kvito reikia? Paspauskite jį ir išsaugokite. Mokėjimą rasite ir mokėjimų istorijoje.
---
Tą pačią sąskaitą mokate kas mėnesį? Daugelis programėlių leidžia išsaugoti gavėją, kad kitą kartą nereikėtų visko rašyti iš naujo.
