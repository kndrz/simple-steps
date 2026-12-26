---
# Telefono pamoka: įrašyti balsą sau (gydytojo patarimą, receptą, susitikimą). Ne mokinio tekstas.
# Kodėl ši pamoka: išklausyti lengviau nei užsirašyti; diktofonas yra kiekviename telefone, prisijungti nereikia.
# Ne 70 pamoka: ta siunčia balso žinutę pokalbyje, ši įrašo sau.
# Faktai (skaityta 2026-12-26):
# - „Samsung“: programa „Diktofonas“, „Įrašyti“, „Sustabdyti“, tada „Išsaugoti“ (samsung.com/lt pagalba
#   „Kaip įrašyti balso įrašus „Samsung“ telefone?“).
# - „Pixel“: programa „Recorder“, raudonas mygtukas, tada išsaugoti (Google Pixel pagalba).
# - „iPhone“: programa „Voice Memos“ (raudona garso banga juodame fone), raudonas mygtukas, raudonas kvadratėlis;
#   įrašas išsisaugo pats (Apple iPhone naudotojo vadovas, Voice Memos). Lietuviško pavadinimo niekas nematė, todėl
#   tekstas rodo ženklą.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/recorder/).
id: 113-voice-note
status: published
order: 353
group: device
reviewed: 2026-12-26
unverified: "iPhone diktofono programos ir „Pixel“ „Recorder“ lietuviškų pavadinimų niekas nematė; tekstas rodo ženklą"
title: Įrašykite balsą telefonu
summary: Gydytojo patarimas, receptas ar susitikimas? Įrašykite telefonu ir išklausykite, kai reikės.
minutes: 3
recipe: how-to
level: start
teaches: [voice-note]
skills: {voice-note: Įrašyti balsą telefonu}
platforms: [android, iphone]
short:
  - Atidarykite diktofono programą – ji yra telefone.
  - Paspauskite raudoną apskritą mygtuką ir kalbėkite.
  - Baigę paspauskite kvadratėlį. „Android“ dar paprašys išsaugoti.
  - Įrašą rasite sąraše – paspauskite trikampį ir klausykitės.
steps:
  - title: Gydytojas pasakoja, kaip gerti vaistus
    kind: read
    text: |
      Jis kalba greitai, o jums reikės viską prisiminti namie.
    compare:
      - text: Bandyti viską įsiminti
        why: Namie pusė bus pamiršta.
        good: false
      - text: Skubiai užsirašinėti
        why: Kol rašote, praleidžiate kitą sakinį.
        good: false
      - text: Paklausti ir įrašyti telefonu
        why: Tinka. Namie išklausysite tiek kartų, kiek reikės.
        good: true
  - title: Įrašykite kelis žodžius
    kind: do
    only: [android]
    away: true
    text: Atidarykite diktofoną („Samsung“ – „Diktofonas“, „Pixel“ – įrašymo programa „Recorder“). Paspauskite raudoną apskritą mygtuką (1) ir pasakykite kelis žodžius. Paspauskite kvadratėlį (2) ir patvirtinkite, kad išsaugotumėte.
    image:
      src: media/shared/recorder/rec-android.svg
      alt: 'Du telefono ekranai. 1 – kairiajame apibrėžtas raudonas apskritas mygtukas. 2 – dešiniajame, kur skaičiuojamas laikas ir matyti garso banga, apibrėžtas mygtukas su raudonu kvadratėliu.'
    tip: Neradote programos? Programų sąraše paieškoje įrašykite „diktofonas“ arba „recorder“.
  - title: Įrašykite kelis žodžius
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite diktofono programą (raudona garso banga juodame fone). Paspauskite raudoną apskritą mygtuką (1) ir pasakykite kelis žodžius. Paspauskite raudoną kvadratėlį (2) – įrašas išsisaugos pats.
    image:
      src: media/shared/recorder/rec-iphone.svg
      alt: 'Du telefono ekranai. 1 – kairiajame apibrėžtas raudonas apskritas mygtukas. 2 – dešiniajame, kur skaičiuojamas laikas ir matyti garso banga, apibrėžtas mygtukas su raudonu kvadratėliu.'
    tip: Neradote programos? Perbraukite pirštu žemyn per pradžios ekrano vidurį ir įrašykite „diktofonas“ arba „voice memos“.
  - title: Paklausykite, ką įrašėte
    kind: do
    away: true
    text: Sąraše paspauskite savo įrašą, tada trikampį (1). Išgirsite savo žodžius.
    image:
      src: media/shared/recorder/rec-listen.svg
      alt: 'Telefono ekrane įrašų sąrašas, viršutinis įrašas pažymėtas. 1 – apačioje apibrėžtas mygtukas su trikampiu.'
    tip: Įrašą galite nusiųsti kaip nuotrauką – per bendrinimo ženklą.
---
Įrašote kitą žmogų? Pirmiausia jo paklauskite – taip mandagu, o kai kur to reikalauja ir įstatymas.
