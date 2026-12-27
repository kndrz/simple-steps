---
# Nauja pamoka: atšaukti mokamą programėlės prenumeratą, kurios nebereikia. Ne mokinio tekstas.
# Kodėl ši pamoka: nemokamas bandomasis laikotarpis pats virsta mokamu, o ištrynus programėlę mokėjimai nesustoja.
# Faktai (2026-12-25):
# - „Android“: „Play“ parduotuvėje viršuje dešinėje paspausti profilio nuotrauką, tada „Mokėjimai ir prenumeratos“
#   (https://support.google.com/googleplay/answer/9281767?hl=lt); prenumeratose pasirinkti prenumeratą, paliesti
#   „Atšaukti prenumeratą“ ir vadovautis instrukcijomis; „pašalinus programą prenumerata nebus atšaukta“; atšaukus
#   ja galima naudotis laikotarpį, už kurį jau sumokėta; atšauktą prenumeratą galima atnaujinti mygtuku
#   „Prenumeruoti iš naujo“ – iš jo matyti, kad atšaukta (https://support.google.com/googleplay/answer/7018481?hl=lt).
#   Meniu eilutės „Prenumeratos“ ir priežasties klausimo žodžių lietuviškame ekrane niekas neperskaitė.
# - „iPhone“: „Nustatymai“ › savo vardas › „Prenumeratos“ › prenumerata › „Cancel Subscription“ (gali tekti
#   slinkti žemyn); mygtuko nėra arba rodomas raudonas pranešimas apie pabaigą – prenumerata jau atšaukta;
#   bandomąjį laikotarpį atšaukti likus bent 24 val. iki pabaigos; sąraše nėra – galbūt pirkta iš kitos bendrovės
#   ar kita paskyra; šeimos nario prenumeratą atšaukti gali tik jis (https://support.apple.com/lt-lt/118428).
#   „Apple“ lietuviškame puslapyje mygtukai angliški, todėl žingsnyje „Atšaukti prenumeratą“ – kabutėse.
#   „Prenumeratos“ – iOS 26 eilutė (AppleAccountIntents · Subscriptions, applelocalization.com).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/subscriptions/): „Play“ parduotuvė su
# apibrėžta profilio nuotrauka ir meniu su kortelės ženklu; prenumeratų sąrašas ir prenumeratos puslapis su
# mygtuku apačioje; „iPhone“ nustatymai su vardo kortele ir paskyros puslapis su dviejų rodyklių ženklu;
# prenumeratų sąrašas ir prenumeratos puslapis su raudona eilute apačioje; 1 klausimui – banko išrašas, kuriame
# ta pati programėlė ir ta pati suma kartojasi kas mėnesį.
id: 90-cancel-subscription
status: published
order: 322
group: life
reviewed: 2026-12-25
unverified: "Žodžiai – iš „Google“ ir „Apple“ pagalbos puslapių; atšaukimo mygtukų lietuviškame ekrane niekas neperskaitė"
title: Atšaukite nebereikalingą prenumeratą
summary: Programėlė kas mėnesį nuskaičiuoja pinigus, nors jos nebenaudojate? Prenumeratą atšauksite per kelias minutes – ištrinti programėlę neužtenka.
minutes: 3
recipe: how-to
level: everyday
teaches: [cancel-subscription]
uses: [install-app]
skills: {cancel-subscription: Atšaukti programėlės prenumeratą}
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite „Play“ parduotuvę, viršuje dešinėje paspauskite savo nuotrauką, tada **Mokėjimai ir prenumeratos**.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, viršuje paspauskite savo vardą, tada **Prenumeratos**.
  - Paspauskite prenumeratą, kurios nebereikia, tada „Atšaukti prenumeratą“.
  - Ištrinta programėlė prenumeratos neatšaukia. Tuo, už ką jau sumokėjote, naudositės iki laikotarpio pabaigos.
steps:
  - title: Kas sustabdo mokėjimus?
    kind: read
    text: |
      Už prenumeratą pinigai nuskaičiuojami kas mėnesį ar kas metus – tol, kol ją atšauksite.
    compare:
      - text: Nebeatidaryti programėlės
        why: Mokestis nuskaičiuojamas vis tiek.
        good: false
      - text: Ištrinti programėlę
        why: Programėlės nebėra, o prenumerata ir mokestis lieka.
        good: false
      - text: Atšaukti prenumeratą
        why: Tinka. Mokėjimai sustos, o programėle naudositės iki sumokėto laiko pabaigos.
        good: true
  - title: Atidarykite prenumeratas
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Play“ parduotuvę. Viršuje dešinėje paspauskite savo nuotrauką (1), tada **Mokėjimai ir prenumeratos** (2) ir „Prenumeratos“.
    image:
      src: media/shared/subscriptions/subs-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – „Play“ parduotuvės viršuje dešinėje apibrėžta apvali profilio nuotrauka. 2 – atsidariusiame meniu apibrėžta eilutė su kortelės ženklu.'
      marked: [savo nuotrauką, Mokėjimai ir prenumeratos]
    tip: Vietoj nuotraukos – jūsų vardo raidė? Paspauskite ją. Telefonas anglų kalba? „Payments & subscriptions“, tada „Subscriptions“.
  - title: Atšaukite prenumeratą
    kind: do
    only: [android]
    away: true
    text: Paspauskite prenumeratą, kurios nebereikia (1). Apačioje paspauskite **Atšaukti prenumeratą** (2). Paklaus priežasties? Pasirinkite bet kurią ir patvirtinkite.
    image:
      src: media/shared/subscriptions/subs-cancel-android.svg
      alt: 'Du telefonai. 1 – prenumeratų sąraše apibrėžta pirmoji prenumerata su mėlyna programėlės piktograma. 2 – prenumeratos puslapio apačioje apibrėžtas mygtukas.'
      marked: [Atšaukti prenumeratą]
    tip: Matote „Prenumeruoti iš naujo“? Prenumerata jau atšaukta. Sąraše jos nėra? Galbūt mokate bendrovei tiesiogiai – jos pavadinimą rasite banko išraše.
  - title: Atidarykite prenumeratas
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai** ir viršuje paspauskite savo vardą (1), tada **Prenumeratos** (2).
    image:
      src: media/shared/subscriptions/subs-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų viršuje apibrėžta kortelė su apvalia nuotrauka ir vardu. 2 – paskyros puslapyje apibrėžta eilutė su dviejų rodyklių ženklu.'
      marked: [savo vardą, Prenumeratos]
      unmarked: {Nustatymai: earlier}
    tip: Prenumeratą užsakė šeimos narys? Atšaukti ją gali tik jis – savo telefone.
  - title: Atšaukite prenumeratą
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite prenumeratą, kurios nebereikia (1). Apačioje paspauskite „Atšaukti prenumeratą“ (2) – gali tekti paslinkti žemyn. Patvirtinkite.
    image:
      src: media/shared/subscriptions/subs-cancel-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – prenumeratų sąraše apibrėžta pirmoji prenumerata su mėlyna programėlės piktograma. 2 – prenumeratos puslapio apačioje apibrėžta raudona eilutė.'
    tip: Mygtukas gali vadintis ir „Cancel Subscription“. Jo nėra, o apačioje raudonai parašyta data? Jau atšaukta. Sąraše prenumeratos nėra? Galbūt mokate bendrovei tiesiogiai.
---
Nemokamą bandomąjį laikotarpį atšaukite bent dieną prieš jo pabaigą – kitaip prenumerata pati taps mokama.
