---
# Įrenginio pamoka: rasti slaptažodį, kurį telefonas išsaugojo. Ne mokinio tekstas.
# Kodėl ši pamoka: naujas kompiuteris ar svetimas planšetinis klausia slaptažodžio, kurį telefonas įrašo pats, ir jo niekas
# neprisimena. Pamokos 3 (saugūs slaptažodžiai) ir 76 (pamiršote slaptažodį) šalia.
# Šaltiniai (skaityta 2026-12-26): „iPhone“ – programėlė „Passwords“ („iOS“ 18 ir naujesnė), atrakinti veidu, pirštu ar
# kodu, pasirinkti kategoriją ir svetainę; „iOS“ 17 ir senesnė – „Settings“ › „Passwords“ (https://support.apple.com/104955).
# „Android“ – „Google Password Manager“, taip pat passwords.google.com (https://support.google.com/accounts/answer/6208650);
# kelias nustatymuose skiriasi pagal gamintoją, todėl pamoka naudoja nustatymų paiešką (kaip 134 pamoka).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/passwords/pw-*.svg).
id: 153-saved-passwords
status: published
order: 393
group: device
reviewed: 2026-12-26
unverified: "Eiga paimta iš „Apple“ ir „Google“ pagalbos anglų kalba; lietuviškų užrašų tikrame ekrane niekas nematė"
title: Raskite slaptažodį, kurį išsaugojo telefonas
summary: Telefonas slaptažodį įrašo pats, o kitame įrenginyje jo reikia? Jį rasite telefone per minutę.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [saved-passwords]
skills: {saved-passwords: Rasti išsaugotą slaptažodį}
platforms: [android, iphone]
short:
  - „iPhone“ – programėlė „Slaptažodžiai“ (su raktu), tada svetainė ir taškeliai.
  - „Android“ – Nustatymų paieškoje įrašykite „slaptažodžiai“, tada svetainė ir akies ženklas.
  - Telefonas pirma paprašys atrakinti – veidu, pirštu ar kodu.
  - Slaptažodžio niekam nesakykite telefonu – bankas ir „Google“ jo niekada neklausia.
steps:
  - title: Slaptažodis – tik jums
    kind: read
    text: |
      Telefonas saugo slaptažodžius, kuriuos įrašėte svetainėse ir programėlėse. Pažiūrėti juos galite tik jūs, atrakinę telefoną.
    compare:
      - text: Pažiūrėti ir įrašyti kitame kompiuteryje
        why: Tinka. Tam slaptažodžiai ir saugomi.
        good: true
      - text: Perskaityti skambinančiam „banko darbuotojui“
        why: Ne. Tikras bankas slaptažodžio niekada neklausia – tai sukčiai.
        good: false
  - title: Raskite slaptažodžių tvarkyklę
    kind: do
    only: [android]
    away: true
    text: Atidarykite Nustatymus ir viršuje paspauskite paiešką (1). Įrašykite „slaptažodžiai“ ir paspauskite eilutę su rakto ženklu (2).
    image:
      src: media/shared/passwords/pw-android-find.svg
      alt: 'Du telefonai. 1 – Nustatymų viršuje apibrėžtas paieškos laukelis. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su rakto ženklu.'
    tip: Eilutė vadinasi „Google“ slaptažodžių tvarkyklė. Nerandate? Naršyklėje atidarykite [passwords.google.com](https://passwords.google.com) ir prisijunkite.
  - title: Parodykite slaptažodį
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Paspauskite svetainę ar programėlę (1) ir atrakinkite telefoną. Tada paspauskite akies ženklą (2) – vietoje taškelių atsiras slaptažodis.
    image:
      src: media/shared/passwords/pw-android-show.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta antroji svetainės eilutė. 2 – kitame ekrane prie taškelių apibrėžtas akies ženklas.'
    tip: Įrašę slaptažodį kitame įrenginyje, uždarykite tvarkyklę.
    warning: Pirma įsitikinkite, kad niekas nemato jūsų ekrano.
  - title: Atidarykite „Slaptažodžius“
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite programėlę su raktu – „Slaptažodžiai“ (1). Atrakinkite telefoną veidu, pirštu ar kodu ir paspauskite „Visi“ (2).
    image:
      src: media/shared/passwords/pw-iphone-find.svg
      alt: 'Du telefonai. 1 – pagrindiniame ekrane apibrėžta tamsi programėlė su raktu. 2 – kitame ekrane apibrėžtas pirmasis langelis su raktu.'
    tip: Programėlės nerandate? Pagrindiniame ekrane braukite žemyn ir įrašykite „Slaptažodžiai“. Senesnėje sistemoje – Nustatymai, „Slaptažodžiai“.
  - title: Parodykite slaptažodį
    kind: do
    only: [iphone]
    away: true
    sensitive: true
    text: Paspauskite svetainę ar programėlę (1). Tada paspauskite taškelius (2) – vietoje jų atsiras slaptažodis.
    image:
      src: media/shared/passwords/pw-iphone-show.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta antroji svetainės eilutė. 2 – kitame ekrane apibrėžti slaptažodžio taškeliai.'
    tip: Įrašę slaptažodį kitame įrenginyje, uždarykite programėlę.
    warning: Pirma įsitikinkite, kad niekas nemato jūsų ekrano.
---
Slaptažodžio nėra sąraše? Vadinasi, telefonas jo neišsaugojo. Sukurkite naują, kaip pamokoje „Pamiršote slaptažodį? Susikurkite naują“.
