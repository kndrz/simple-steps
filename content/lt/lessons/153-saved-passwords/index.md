---
# Įrenginio pamoka: rasti slaptažodį, kurį telefonas išsaugojo. Ne mokinio tekstas.
# Kodėl ši pamoka: naujas kompiuteris ar svetimas planšetinis klausia slaptažodžio, kurį telefonas įrašo pats, ir jo niekas
# neprisimena. Pamokos 3 (saugūs slaptažodžiai) ir 76 (pamiršote slaptažodį) šalia.
# Šaltiniai (skaityta 2026-12-26): „iPhone“ – programėlė „Passwords“ („iOS“ 18 ir naujesnė), atrakinti veidu, pirštu ar
# kodu, pasirinkti kategoriją ir svetainę; „iOS“ 17 ir senesnė – „Settings“ › „Passwords“ (https://support.apple.com/104955).
# „Android“ – „Google Password Manager“, taip pat passwords.google.com (https://support.google.com/accounts/answer/6208650);
# kelias nustatymuose skiriasi pagal gamintoją, todėl pamoka naudoja nustatymų paiešką (kaip 134 pamoka).
# Lietuviškai: „Visos paslaugos“ › „Automatinis pildymas ir slaptažodžiai“ (https://support.google.com/accounts/answer/3118621?hl=lt);
# „Apple“ „iOS“ 17 vadovas lietuviškai ekranus cituoja angliškai (https://support.apple.com/lt-lt/guide/iphone/iph3ee1dd6e7/17.0/ios/17.0).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/passwords/pw-*.svg).
id: 153-saved-passwords
status: published
order: 393
group: device
reviewed: 2026-12-26
unverified: "Žodžiai sutikrinti su „Apple“ ir „Google“ pagalba lietuviškai (2026-12-26); tikrame ekrane niekas nematė"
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
  - „iPhone“ telefone atidarykite programėlę „Slaptažodžiai“ (su raktu), paspauskite svetainę, tada taškelius.
  - „Android“ telefone nustatymų paieškoje įrašykite „slaptažodžiai“, paspauskite svetainę, tada akies ženklą.
  - Telefonas pirma paprašys patvirtinti, kad tai jūs – veidu, pirštu ar kodu.
  - Slaptažodžio niekam nesakykite telefonu – bankas ir „Google“ jo niekada neklausia.
steps:
  - title: Slaptažodis – tik jums
    kind: read
    text: |
      Telefonas saugo slaptažodžius, kuriuos įrašėte svetainėse ir programėlėse. Pažiūrėti juos galite tik jūs, kai patvirtinate, kad tai jūs.
    compare:
      - text: Pažiūrėti ir įrašyti kitame kompiuteryje
        why: Tinka. Jei svetimas įrenginys siūlo išsaugoti slaptažodį, nesutikite, o baigę atsijunkite.
        good: true
      - text: Perskaityti skambinančiam „banko darbuotojui“
        why: Ne. Tikras bankas slaptažodžio niekada neklausia – tai sukčiai.
        good: false
  - title: Raskite slaptažodžių tvarkyklę
    kind: do
    only: [android]
    away: true
    text: Atidarykite nustatymus ir viršuje paspauskite paiešką (1). Įrašykite „slaptažodžiai“ ir paspauskite „Google“ slaptažodžių tvarkyklę (2).
    image:
      src: media/shared/passwords/pw-android-find.svg
      alt: 'Du telefonai. 1 – nustatymų viršuje apibrėžtas paieškos laukelis. 2 – paieškos rezultatuose apibrėžta pirmoji eilutė su rakto ženklu.'
    tip: „Samsung“ telefone slaptažodžiai gali būti ir programėlėje „Samsung Pass“ – paieškoje įrašykite „Samsung Pass“. Nerandate tvarkyklės? Nustatymuose paspauskite „Google“, „Visos paslaugos“, tada „Automatinis pildymas ir slaptažodžiai“. Arba naršyklėje atidarykite [passwords.google.com](https://passwords.google.com) ir prisijunkite.
  - title: Parodykite slaptažodį
    kind: do
    only: [android]
    away: true
    sensitive: true
    text: Paspauskite svetainę ar programėlę (1) ir patvirtinkite, kad tai jūs. Tada paspauskite akies ženklą (2) – vietoje taškelių atsiras slaptažodis.
    image:
      src: media/shared/passwords/pw-android-show.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta antroji svetainės eilutė. 2 – kitame ekrane prie taškelių apibrėžtas akies ženklas.'
    tip: Įrašę slaptažodį kitame įrenginyje, uždarykite tvarkyklę.
    warning: Pirma įsitikinkite, kad niekas nemato jūsų ekrano.
  - title: Atidarykite programėlę „Slaptažodžiai“
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite piktogramą su raktu – „Slaptažodžiai“ (1). Patvirtinkite, kad tai jūs – veidu, pirštu ar kodu – ir paspauskite „Visi“ (2).
    image:
      src: media/shared/passwords/pw-iphone-find.svg
      alt: 'Du telefonai. 1 – pradžios ekrane apibrėžta tamsi piktograma su raktu. 2 – kitame ekrane apibrėžtas pirmasis langelis su raktu.'
    tip: Programėlės nerandate? Pradžios ekrane braukite žemyn ir įrašykite „Slaptažodžiai“. Senesnėje sistemoje („iOS“ 17) atidarykite „Settings“, tada „Passwords“.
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
Slaptažodžio nėra sąraše? „Samsung“ telefone patikrinkite ir „Samsung Pass“. Nėra ir ten? Susikurkite naują – kaip tai padaryti, rodo pamoka „Pamiršote slaptažodį? Susikurkite naują“.
