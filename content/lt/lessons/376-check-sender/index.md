---
# Saugumo pamoka: laiške matyti tik vardas, o kas iš tikrųjų rašo, rodo adresas. Kaip jį pamatyti „Gmail“ ir pranešti
#   apie apgaulę. Ne mokinio tekstas.
# Kodėl ši pamoka: „Gmail“ programėlė rodo tik siuntėjo vardą, o vardą įrašo pats siuntėjas – sukčiai įrašo banko ar
#   pašto vardą. Adresas po „@“ juos dažnai išduoda. 165 pamoka moko skaityti nuorodos adresą, 268 – kad adresą galima
#   suklastoti, 147 – apie šlamštą.
# Faktai (skaityta 2026-12-28):
# - „Gmail“ pagalba 8253 (lietuviškai): „Patikrinkite, ar el. pašto adresas ir siuntėjo vardas atitinka.“ Kompiuteryje:
#   atidaryti laišką, „Šalia „Atsakyti“ ... spustelėkite „Daugiau““, tada „Pranešti apie duomenų išviliojimą“.
# - „Gmail“ pagalba 9248680 (lietuviškai), „Android“: „El. laiško viršutiniame kairiajame kampe spustelėkite profilio
#   nuotrauką“; „iPhone“: „Viršuje kairėje palieskite profilio nuotrauką“, „Slinkite žemyn iki parinkties „Išsami
#   kontaktinė informacija““.
# - „Gmail“ pagalba 1311182 (lietuviškai): „Šalia siuntėjo vardo matysite jo el. pašto adresą, jei anksčiau nesate
#   gavę nuo jo el. laiškų.“
# - Telefono žingsnis „Pranešti apie šlamštą“ ir jo piešinys – iš 78 pamokos (media/shared/mail/unsub-spam.svg), kaip 268.
# Pavyzdiniai adresai – rezervuoti „.example“ vardai, kaip 165 pamokoje. Paveikslėliai – piešiniai be žodžių
#   (media/shared/sender/).
id: 376-check-sender
status: published
unverified: "„iPhone“ „Gmail“ kortelė nupiešta pagal „Android“ pagalbą; telefono meniu lietuviškai tikrame ekrane niekas nematė"
order: 645
group: safe
reviewed: 2026-12-28
title: Laiškas „iš banko“? Pažiūrėkite, koks adresas po vardu
summary: Siuntėjo vardą įrašo pats siuntėjas – ir sukčius. Paspauskite nuotrauką šalia vardo ir perskaitykite adresą. Keistas adresas išduoda apgaulę.
minutes: 3
recipe: how-to
level: everyday
teaches: [check-sender]
uses: [email-address, check-link]
skills: {check-sender: Pamatyti tikrąjį siuntėjo adresą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Siuntėjo vardą – „Bankas“, „Paštas“, „Kurjeris“ – įrašo pats siuntėjas. Svarbus ne vardas, o adresas.
  - Telefone paspauskite siuntėjo nuotrauką ar raidę – pamatysite adresą. Kompiuteryje jis parašytas šalia vardo.
  - Žiūrėkite, kas parašyta po „@“ – ten turi būti tikrosios įmonės pavadinimas.
  - Adresas keistas? Laiškas netikras – nieko jame nespauskite ir praneškite apie jį.
  - Adresas atrodo tikras? Vis tiek nuorodų nespauskite – programėlę ar svetainę atsidarykite patys.
steps:
  - title: Vardas ir adresas
    kind: read
    text: Vardą laiške gali įrašyti bet kas. Daugiau pasako adresas – žiūrėkite, kas po „@“. Kuris laiškas tikrai iš „bank.example“?
    compare:
      - text: '`Bankas <info@bank.example>`'
        why: Tinka – po „@“ parašyta „bank.example“.
        good: true
      - text: '`Bankas <info@bannk.example>`'
        why: Ne – „bannk“ su dviem „n“. Sukčiai pakeičia vieną raidę ir tikisi, kad nepastebėsite.
        good: false
      - text: '`Bankas <saugumas@bank.example.pagalba.example>`'
        why: Ne – adresas baigiasi „pagalba.example“. Kaip ir nuorodoje, svarbi pabaiga.
        good: false
    warning: Net tikrą adresą galima suklastoti. Laiške prašoma prisijungti ar mokėti? Nuorodų nespauskite – programėlę atsidarykite patys.
  - title: Telefone – paspauskite nuotrauką
    kind: do
    away: true
    only: [android, iphone]
    text: Atidarykite laišką „Gmail“ programėlėje. Viršuje kairėje paspauskite siuntėjo nuotrauką ar raidę (1). Atsidariusioje kortelėje perskaitykite adresą (2).
    image:
      src: media/shared/sender/card-phone.svg
      alt: 'Du telefonai. 1 – atidaryto laiško viršuje kairėje apibrėžta apvali siuntėjo nuotrauka. 2 – atsidariusioje kortelėje apibrėžta eilutė su voko ženklu ir „@“.'
    tip: Adreso kortelėje nematote? Slinkite žemyn iki eilutės „Išsami kontaktinė informacija“.
  - title: Kompiuteryje – adresas šalia vardo
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Atidarykite laišką „Gmail“ svetainėje. Šalia siuntėjo vardo pilkai parašytas adresas (1).
    image:
      src: media/shared/sender/address-computer.svg
      alt: 'Kompiuterio ekrane – atidarytas „Gmail“ laiškas. 1 – šalia paryškinto siuntėjo vardo apibrėžtas pilkas adresas kampiniuose skliaustuose, su „@“ viduryje.'
    tip: „Gmail“ adresą rodo, kai žmogus jums rašo pirmą kartą. Sukčiai dažniausiai taip ir rašo.
  - title: Adresas keistas? Praneškite
    kind: do
    away: true
    only: [android, iphone]
    text: Laiško nuorodų nespauskite. Viršuje paspauskite tris taškus (1), tada „Pranešti apie šlamštą“ (2).
    image:
      src: media/shared/mail/unsub-spam.svg
      alt: 'Du telefonai su laišku iš pilko siuntėjo. 1 – dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta eilutė.'
    tip: Laiškas atsidurs aplanke „Šlamštas“ ir po 30 dienų išsitrins pats.
  - title: Adresas keistas? Praneškite
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Laiško nuorodų nespauskite. Šalia mygtuko „Atsakyti“ spustelėkite tris taškus (1), tada **Pranešti apie duomenų išviliojimą** (2).
    image:
      src: media/shared/sender/report-computer.svg
      alt: 'Kompiuterio ekrane – atidarytas „Gmail“ laiškas. 1 – dešinėje, šalia atsakymo rodyklės, apibrėžti trys taškai. 2 – atsidariusiame meniu apibrėžta eilutė su kabliuko ženklu.'
      marked: [Pranešti apie duomenų išviliojimą]
---
Kaip perskaityti nuorodos adresą jos nepaspaudus, rodo pamoka [Pažiūrėkite, kur veda nuoroda, prieš paspausdami](lesson:165-check-link).
