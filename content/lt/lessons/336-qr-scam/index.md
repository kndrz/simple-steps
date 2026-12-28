---
# Saugumo pamoka: QR kodas ant stovėjimo automato ar netikėtame laiške ragina mokėti. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai ant tikrų kodų užklijuoja savus, o laiškuose siunčia kodą, kuris veda į netikrą mokėjimo
#   puslapį. 44 pamoka moko nuskaityti kodą ir perskaityti adresą; čia – kaip apgaulę atpažinti ir ką daryti.
# Faktai (skaityta 2026-12-28):
# - JAV Federalinė prekybos komisija (FTC), vartotojų įspėjimas, 2023-12-06: „If you see a QR code in an unexpected
#   place, inspect the URL before you open it“; „Don't scan a QR code in an email or text message you weren't
#   expecting, especially if it urges you to act immediately“; su įmone susisiekti telefonu ar svetaine, kuriais
#   pasitikite.
# - FTC, 2026-09-03 („See a QR code parked somewhere? Don't scan it…yet“): „People have reported scammers covering up
#   legit QR codes on parking meters with a QR code of their own“; „Make sure there are no spelling mistakes or
#   switched letters in the link before you click.“
# - Kamera parodo adresą prieš atidarydama (44 pamoka, „Apple“ ir „Android“ vadovai).
# 2 žingsnio laiškas ir praktikos situacijos – mūsų sugalvoti pavyzdžiai.
# Paveikslėliai – piešiniai be žodžių (media/shared/qrscam/; nuoroda su adresu – 44 pamokos media/shared/qr/qr-link.svg).
id: 336-qr-scam
status: published
order: 605
group: safe
reviewed: 2026-12-28
title: QR kodas ragina mokėti? Pirma patikrinkite
summary: Sukčiai užklijuoja savo QR kodą ant stovėjimo automato arba atsiunčia laiške. Štai kaip tokį atpažinti.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [qr-scam]
skills: {qr-scam: Atpažinti sukčių QR kodą}
uses: [scan-qr, spot-scam]
platforms: [android, iphone]
short:
  - Sukčiai užklijuoja savo QR kodą ant tikrojo – ant stovėjimo automato, įkrovimo stotelės ar kavinės staliuko.
  - Kodas užklijuotas kreivai ar ant kito kodo? Jo nenuskaitykite – mokėkite automate arba oficialioje programėlėje.
  - Laiškas, kurio nelaukėte, skubina sumokėti per QR kodą? Kodo nenuskaitykite, svetainę atsidarykite patys.
  - Nuskaitę pirma perskaitykite adresą. Kortelės duomenis rašykite tik puslapyje, kurį pažįstate.
steps:
  - title: Kodas ant kodo
    kind: spot
    text: 'Ant stovėjimo automato – QR kodas, kuriuo galima sumokėti. Du ženklai, kad jį užklijavo sukčiai: iš po jo kyšo kitas kodas (1), lipduko kampas atsilupęs (2).'
    image:
      src: media/shared/qrscam/sticker.svg
      alt: 'Stovėjimo automatas su ženklu P. Apačioje – įrėmintas QR kodas, ant jo kreivai užklijuotas kitas. 1 – iš po lipduko kyšo tikrojo kodo kampas. 2 – apibrėžtas atsilupęs lipduko kampas.'
  - title: Kodas netikėtame laiške
    kind: spot
    text: 'Laiško nelaukėte, o jis rašo: „Siunta sulaikyta. Sumokėkite per 24 valandas.“ Du ženklai: skubinimas (1) ir kodas, kurį reikia nuskaityti (2).'
    image:
      src: media/shared/qrscam/email.svg
      alt: 'Telefone atidarytas el. laiškas nuo nežinomo siuntėjo. 1 – apibrėžta raudona eilutė su įspėjimo ženklu ir laikrodžiu. 2 – po tekstu apibrėžtas didelis QR kodas.'
  - title: Kaip sumokėti saugiai?
    kind: read
    text: Kodas atrodo įtartinai arba laiškas atėjo netikėtai. Ką darote?
    compare:
      - text: Mokėti pačiame automate arba oficialioje programėlėje
        why: Saugu. Pinigai pateks ten, kur turi.
        good: true
      - text: Nuskaityti kodą ir greitai įvesti kortelės duomenis
        why: To sukčiai ir laukia. Kortelės duomenys atitektų jiems.
        good: false
      - text: Įmonės svetainę susirasti patiems ir mokėti ten
        why: Saugu. Jei skola ar siunta tikra, ją ten rasite ir be kodo.
        good: true
    warning: Jau įvedėte kortelės duomenis? Iškart skambinkite bankui ir užblokuokite kortelę.
  - title: Perskaitykite adresą
    kind: do
    away: true
    text: |
      Raskite QR kodą namie, pavyzdžiui, ant pakuotės. Nukreipkite į jį kamerą ir perskaitykite adresą nuorodoje (1). Kol neperskaitėte, nespauskite.
    image:
      src: media/shared/qr/qr-link.svg
      alt: 'Telefono kamera rodo QR kodą, po juo – nuoroda su gaublio ženklu ir adresu example.com. Dešinėje nuoroda padidinta ir apibrėžta (1).'
    tip: Adresas atrodo keistai – sukeistos raidės ar nepažįstamas pavadinimas? Uždarykite. Pažįstamą svetainę atsidarykite patys.
---
Kodas ant automato, plakato ar laiške pats savaime nepavojingas. Pavojinga, kai jis skubina mokėti, o jūs nespėjate pažiūrėti, kur jis veda. Kaip nuskaityti kodą, rodo pamoka [Nuskaitykite QR kodą](lesson:44-scan-qr).
