---
# Saugumo pamoka: draugas „Messenger“ programėlėje rašo „Ar čia tu vaizdo įraše?“ ir siunčia nuorodą. Ne mokinio tekstas.
# Kodėl ši pamoka: žinutė ateina iš tikro draugo paskyros, todėl žmonės pasitiki ir spaudžia; nuoroda veda į netikrą
#   „Facebook“ prisijungimo puslapį, ir įrašytas slaptažodis atitenka sukčiams. Paskui ta pati žinutė siunčiama jau iš
#   naujos aukos paskyros visiems jos draugams.
# Faktai (skaityta 2026-12-28):
# - Sophos (Paul Ducklin, „Is it you in the video? Don't fall for this Messenger scam“,
#   https://www.sophos.com/en-us/blog/is-it-you-in-the-video-dont-fall-for-this-messenger-scam): draugo žinutė „Is it
#   you in the video“, vaizdo įrašo nėra; nuoroda per trumpinimo paslaugą veda į netikrą „Facebook“ prisijungimo
#   puslapį; patarimai: antras patvirtinimo veiksnys, draugo klausti kitu būdu, nespausti nuorodų, iškart pasikeisti
#   slaptažodį.
# - Techlicious (Josh Kirschner, 2021-05-25, https://www.techlicious.com/BLOG/FACEBOOK-IS-THIS-YOU-VIDEO-SCAM/): netikras
#   puslapis sako, kad įrašui pamatyti reikia prisijungti; patarimai: nespausti, pranešti draugui telefonu, įrašius
#   slaptažodį – iškart jį pakeisti, įjungti antrą patvirtinimo veiksnį; užvaldytą paskyrą atgauti per
#   facebook.com/hacked.
# - Vakarų Australijos „ScamNet“: žinutės būna įvairios („Is that you“, „look what I found“, „it's you“); patarimas –
#   susisiekti su draugu kitu būdu.
# - CERT-LT jau 2015 m. įspėjo apie „Facebook“ žinutes su nuoroda į vaizdo klipą, siunčiamas draugams (tv3.lt,
#   2015-02-11).
# „Facebook“ užrašų lietuviškai niekas nematė, todėl žingsniai jų necituoja.
# Paveikslėlis: naujas piešinys be žodžių media/shared/videolink/warn.svg.
# Šalia: 80 (antras patvirtinimo žingsnis), 76 (pamirštas slaptažodis), 12 (ar tai apgaulė).
id: 387-video-link-scam
status: published
order: 656
group: safe
reviewed: 2026-12-28
title: Žinutė „Ar čia tu vaizdo įraše?“ su nuoroda? Nespauskite
summary: Tokia žinutė dažnai siunčiama iš užvaldytos draugo paskyros. Nuoroda veda į netikrą prisijungimo puslapį, kuriame pavagiamas slaptažodis. Pirma paklauskite draugo kitu būdu.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [video-link-scam]
uses: [spot-scam]
skills: {video-link-scam: Atpažinti apgaulingą nuorodą draugo žinutėje}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - 'Draugas netikėtai siunčia nuorodą ir klausia: „Ar čia tu?“ Nespauskite.'
  - Paskambinkite draugui ir paklauskite – greičiausiai jo paskyra užvaldyta.
  - Paspaudėte, ir prašoma prisijungti prie „Facebook“? Uždarykite puslapį.
  - Jau įrašėte slaptažodį? Iškart jį pasikeiskite.
steps:
  - title: Žinutė iš draugo
    kind: read
    text: |
      Žinutė atėjo iš tikro draugo paskyros, bet greičiausiai rašė ne jis. Sukčiai užvaldo paskyrą ir tą pačią žinutę siunčia visiems draugams.
    example:
      got:
        from: Tomas
        text: 'Ar čia tu vaizdo įraše? **video-perziura.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Smalsu, kas tame įraše. Spausite nuorodą?
    compare:
      - text: Paspausti ir prisijungti – įdomu, koks įrašas
        why: Puslapis tik atrodo kaip „Facebook“. Įrašytas slaptažodis atitenka sukčiams, ir jie užvaldo jūsų paskyrą.
        good: false
      - text: Nespausti ir paklausti draugo kitu būdu
        why: Tinka. Paskambinkite jam – greičiausiai jis nieko nesiuntė.
        good: true
  - title: Įspėkite draugą
    kind: do
    away: true
    sensitive: true
    text: Nuorodos nespauskite. Paskambinkite draugui (1) arba parašykite jam kitoje programėlėje (2). Pasakykite, kad jo paskyra greičiausiai užvaldyta.
    image:
      src: media/shared/videolink/warn.svg
      alt: 'Du telefonai. 1 – kairėje, kontakto kortelėje, apibrėžtas žalias skambučio mygtukas. 2 – dešinėje, kitos programėlės pokalbyje, apibrėžta nauja žinutė su šauktuku.'
    tip: Pokalbį su nuoroda galite ištrinti. Draugui patarkite pasikeisti slaptažodį.
  - title: Jau įrašėte slaptažodį?
    kind: read
    text: |
      Iškart pasikeiskite „Facebook“ slaptažodį. Tą patį slaptažodį naudojate ir kitur? Pakeiskite ir ten.
    tip: Nebepavyksta prisijungti prie paskyros? Atidarykite [facebook.com/hacked](https://www.facebook.com/hacked) ir vykdykite nurodymus.
    warning: Sukčiai jau rašo jūsų draugams? Įspėkite juos kitu būdu, kad nespaustų nuorodų ir nesiųstų pinigų.
---
Tokios žinutės būna įvairios: „Žiūrėk, ką radau“, „Ar tai tavo nuotrauka?“, „Liūdna žinia…“. Ženklas tas pats: netikėta nuoroda, o atsidariusiame puslapyje prašoma prisijungti.

Antras patvirtinimo žingsnis apsaugo paskyrą net tada, kai slaptažodis pavogtas. Kaip jį įjungti el. paštui, rodo pamoka [„Apsaugokite el. paštą telefonu“](lesson:80-two-step).
