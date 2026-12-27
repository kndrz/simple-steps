---
# Telefono pamoka: įrašyti balsą sau (gydytojo patarimą, receptą, susitikimą). Ne mokinio tekstas.
# Kodėl ši pamoka: išklausyti lengviau nei užsirašyti; diktofonas yra kiekviename telefone, prisijungti nereikia.
# Ne 70 pamoka: ta siunčia balso žinutę pokalbyje, ši įrašo sau.
# Faktai (skaityta 2026-12-26):
# - „Samsung“: programa „Diktofonas“, „Įrašyti“, „Sustabdyti“, tada „Išsaugoti“ (samsung.com/lt pagalba
#   „Kaip įrašyti balso įrašus „Samsung“ telefone?“).
# - „Pixel“: programa „Garso įrašytuvas“, „Įrašyti“, baigus „Pristabdyti“ (pauzės ženklas), tada išsaugoti
#   (Google Pixel pagalba 16267367 hl=lt).
# - „iPhone“: programa „Balso pastabos“ (raudona garso banga juodame fone), raudonas mygtukas, raudonas kvadratėlis;
#   įrašas išsisaugo pats (Apple lt „Įrašykite garsą „iPhone“ programoje „Balso pastabos““, iph4d2a39a3b).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/recorder/).
id: 113-voice-note
status: published
order: 353
group: device
reviewed: 2026-12-26
unverified: "Įrašymo ir sustabdymo mygtukai aprašyti iš pagalbos puslapių, tikrame ekrane jų niekas nematė"
title: Įrašykite balsą telefonu
summary: Gydytojo patarimas, receptas ar susitikimas? Įrašykite telefonu ir išklausykite, kai reikės.
minutes: 3
recipe: how-to
level: start
teaches: [voice-note]
skills: {voice-note: Įrašyti balsą telefonu}
platforms: [android, iphone]
short:
  - Atidarykite programėlę „Diktofonas“ („Samsung“), „Garso įrašytuvas“ („Pixel“) ar „Balso pastabos“ („iPhone“).
  - Paspauskite raudoną apskritą mygtuką ir kalbėkite.
  - Baigę paspauskite sustabdymo mygtuką. „Android“ telefonas dar paprašys įrašą išsaugoti.
  - Įrašą rasite sąraše – paspauskite trikampį ir klausykitės.
steps:
  - title: Gydytojas pasakoja, kaip gerti vaistus
    kind: read
    text: |
      Jis kalba greitai, o jums reikės viską prisiminti namie.
    compare:
      - text: Bandyti viską įsiminti
        why: Namie pusės nebeprisiminsite.
        good: false
      - text: Skubiai užsirašinėti
        why: Kol rašote, praleidžiate kitą sakinį.
        good: false
      - text: Atsiklausti ir įrašyti telefonu
        why: Tinka. Namie išklausysite tiek kartų, kiek reikės.
        good: true
  - title: Įrašykite kelis žodžius
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę „Diktofonas“ („Samsung“) arba „Garso įrašytuvas“ („Pixel“). Paspauskite raudoną apskritą mygtuką (1) ir pasakykite kelis žodžius. Paspauskite sustabdymo mygtuką (2) ir išsaugokite.
    image:
      src: media/shared/recorder/rec-android.svg
      alt: 'Du telefono ekranai. 1 – kairiajame apibrėžtas raudonas apskritas mygtukas. 2 – dešiniajame, kur skaičiuojamas laikas ir matyti garso banga, apibrėžtas mygtukas su raudonu kvadratėliu.'
    tip: „Pixel“ telefone sustabdymo mygtukas – pauzės ženklas (dvi juostelės). Neradote programėlės? Programėlių sąraše ieškokite žodžio „diktofonas“ arba „įrašytuvas“.
  - title: Įrašykite kelis žodžius
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Balso pastabos“ (raudona garso banga juodame fone). Paspauskite raudoną apskritą mygtuką (1) ir pasakykite kelis žodžius. Paspauskite raudoną kvadratėlį (2) – įrašas išsisaugos pats.
    image:
      src: media/shared/recorder/rec-iphone.svg
      alt: 'Du telefono ekranai. 1 – kairiajame apibrėžtas raudonas apskritas mygtukas. 2 – dešiniajame, kur skaičiuojamas laikas ir matyti garso banga, apibrėžtas mygtukas su raudonu kvadratėliu.'
    tip: Neradote programėlės? Pradžios ekrano viduryje braukite pirštu žemyn ir įrašykite „balso pastabos“.
  - title: Paklausykite, ką įrašėte
    kind: do
    away: true
    text: Sąraše paspauskite savo įrašą, tada trikampį (1). Išgirsite savo žodžius.
    image:
      src: media/shared/recorder/rec-listen.svg
      alt: 'Telefono ekrane įrašų sąrašas, viršutinis įrašas pažymėtas. 1 – apačioje apibrėžtas mygtukas su trikampiu.'
    tip: Įrašą, kaip ir nuotrauką, galite nusiųsti kitam – paspauskite bendrinimo ženklą.
---
Įrašote kitą žmogų? Pirmiausia jo atsiklauskite – taip mandagu, o kai kur to reikalauja ir įstatymas.
