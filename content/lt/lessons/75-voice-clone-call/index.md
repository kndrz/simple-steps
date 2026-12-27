---
# Saugumo pamoka: „artimasis“ skambina nukopijuotu balsu ir prašo pinigų. Ne mokinio tekstas.
# Iš PR #12 (ten – 23 pamoka, 2026-12-19), perrašyta 2026-12-25 pagal „See, Do, Your own, Test“: 7 žingsniai
# (read, spot ×3, do, do, read) → 3. Ženklų piešinius pakeitė pokalbio pavyzdys (call:), mokėjimo žingsnis tapo
# 1 žingsnio warning, liko vienas piešinys (media/shared/safety/call-relative.svg, dabar su numeriais 1 ir 2).
# Faktai patikrinti 2026-12-25:
# - Balsui nukopijuoti užtenka trumpo internete paskelbto garso ar vaizdo įrašo; šeimos slaptas žodis ar klausimas,
#   kurio atsakymą žino tik artimieji, ne vaiko ar augintinio vardas, ne gimimo data, nieko, ką galima rasti
#   socialiniuose tinkluose; abejojate – baikite pokalbį ir paskambinkite artimajam patys numeriu, kurį turite:
#   LRT, 2026-07-30 (KTU Kibernetinio saugumo kompetencijų centro vadovas, Policijos departamentas),
#   https://www.lrt.lt/en/news-in-english/19/3005258/ai-powered-scams-appear-in-lithuania-how-not-to-fall-victim
# - Pakliuvote sukčiams: nutraukite bendravimą ir nedelsdami kreipkitės į savo banką, kai kuriais atvejais mokėjimą
#   dar galima sustabdyti; praneškite teisėsaugai: https://www.lb.lt/lt/pakliuvau-sukciams-ka-daryti (atnaujinta
#   2026-07-30).
# - Nukentėjus pranešti policijai per epolicija.lt: https://policija.lrv.lt/lt/naujienos/pranesk-apie-sukciavima/
#   (atnaujinta 2026-04-23); 112 – kaip 12 pamokoje (pinigų atvažiuoja „draugas“: nusikaltimas vyksta dabar).
# Pokalbis, žmonės ir suma išgalvoti. Netikras žinutes ir skambučius „iš banko“ moko 4 pamoka, DI vaizdo įrašus
# reklamose – 30.
id: 75-voice-clone-call
status: published
order: 35
group: safe
reviewed: 2026-12-25
title: Skambina „artimasis“ ir prašo pinigų
summary: Sukčiai gali nukopijuoti artimojo balsą. Kaip tokį skambutį atpažinti ir dėl ko su šeima susitarti iš anksto.
minutes: 5
recipe: stay-safe
level: everyday
teaches: [family-code-word]
skills: {family-code-word: Susitarti su šeima dėl slapto žodžio}
uses: [spot-scam, copy-paste]
platforms: [android, iphone]
short:
  - Balsą galima nukopijuoti iš trumpo įrašo internete. Pažįstamas balsas dar neįrodo, kad skambina artimasis.
  - Skambina ir skubiai prašo pinigų? Padėkite ragelį ir paskambinkite artimajam patys, numeriu iš savo kontaktų.
  - Susitarkite su šeima dėl slapto žodžio. Kas jo nežino, tas ne jūsų artimasis.
  - Jau sumokėjote? Tuoj pat skambinkite savo bankui, paskui – policijai.
explain:
  diagram: compare
  left: {parts: [stranger, door-closed], mark: cross}
  right: {parts: [someone, {show: key-round, look: amber}, door-open], mark: tick}
  alt: Kairėje – nepažįstamasis prie uždarų durų ir raudonas kryžiukas. Dešinėje – artimas žmogus su geltonu raktu prie atvirų durų ir žalia varnelė.
  lines:
    - Balsas telefone – kaip pažįstamas beldimas į duris.
    - Tokį beldimą gali išmokti ir svetimas.
    - Šeimos slaptas žodis – raktas, kurį turi tik savi.
    - Kas rakto neturi, tas ne savas, kad ir kaip pažįstamai belstų.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 warning: the police number, 112
  step 1 tip: 'where to report a scam that cost money in Lithuania: epolicija.lt'
steps:
  - title: Skambina „sūnus“
    kind: read
    text: |
      Balsas – lygiai kaip sūnaus, bet jį galima nukopijuoti iš trumpo įrašo internete. Skuba, prašo tylėti, pinigų atvažiuos svetimas? Padėkite ragelį.
    example:
      call:
        - them: Mama, čia aš! Patekau į avariją, šiandien reikia 3000 €, kitaip mane sulaikys.
        - me: Palauk, aš tau perskambinsiu.
        - them: Ne, neskambink, telefonas tuoj išsijungs! Pinigų atvažiuos mano draugas. Tik niekam nesakyk.
    warning: Jau sumokėjote? Tuoj pat skambinkite savo bankui, paskui – policijai, numeriu 112.
    tip: Bankas kartais dar gali sustabdyti mokėjimą, todėl skambinkite iškart. Skambučių ir žinučių netrinkite. Lietuvoje policijai galite pranešti ir svetainėje epolicija.lt.
  - title: Patikrinkite artimųjų numerius
    kind: do
    away: true
    sensitive: true
    text: |
      Atidarykite telefono kontaktus. Patikrinkite, ar ten yra visų artimųjų numeriai (1). Jei kas nors jų balsu prašys pinigų, padėkite ragelį ir skambinkite iš čia – mygtuku su rageliu (2).
    image:
      src: media/shared/safety/call-relative.svg
      alt: 'Du telefonai. 1 – kontaktų sąraše apibrėžtas artimo žmogaus vardas su širdele. Rodyklė veda į jo puslapį, kuriame apibrėžtas skambinimo mygtukas su rageliu – 2.'
    tip: Numerio nėra? Įrašykite jį dabar, kol nieko neatsitiko. Artimasis neatsiliepia? Skambinkite kitam šeimos nariui.
  - title: Susitarkite dėl šeimos žodžio
    kind: do
    away: true
    sensitive: true
    text: |
      Atidarykite pokalbį su artimaisiais programėlėje, kuria jau naudojatės („Messenger“, „Viber“, „WhatsApp“ ar kita). Įklijuokite šią žinutę ir išsiųskite.
    prompt: Susitarkime dėl šeimos slapto žodžio. Jei kas nors paskambins mano balsu ir prašys pinigų, paklauskite šio žodžio. Tik tai neturi būti vardas ar gimimo data – juos sukčiai randa internete. Patį žodį sugalvokime susitikę.
    image:
      src: media/shared/phone/paste.svg
      alt: 'Telefone pirštas laikomas ant tuščio teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Skaitote kompiuteriu? Atidarykite šią pamoką telefone arba parašykite žinutę savais žodžiais. Telefone nukopijuokite žinutę, palaikykite pirštą ant laukelio ir spauskite **Įklijuoti**. Paskambinęs „artimasis“ žodžio nežino ar išsisukinėja? Padėkite ragelį.
---
Pažįstamas balsas dar nėra įrodymas. Slaptas žodis ir jūsų pačių skambutis – yra.
