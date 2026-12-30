---
# El. pašto pamoka: archyvuotas „Gmail“ laiškas ne ištrintas – kaip archyvuoti, rasti ir grąžinti. Ne mokinio tekstas.
# Kodėl ši pamoka: perbraukus laišką telefone, jis dingsta iš gautųjų, ir žmogus mano, kad jį ištrynė. Laiškas tik
#   archyvuotas: jis laukia skiltyje „Visi laiškai“. 302 pamoka moko apie šiukšlinę, 114 – apie paiešką.
# Faktai (skaityta 2026-12-28):
# - „Gmail“ pagalba 6576 (lietuviškai), kompiuteris: „Pažymėkite laukelį šalia pranešimo“, „Viršuje spustelėkite
#   „Archyvuoti““; rasti – „Kairėje spustelėkite Daugiau“ › „Visi laiškai“ (arba paieškoje in:archive); grąžinti –
#   pažymėti laiško laukelį ir „Viršuje spustelėkite „Perkelti į gautuosius““.
# - Ta pati pagalba, „Android“: palaikyti laišką › „Archyvuoti“ viršuje; perbraukimo veiksmai – „Gautųjų tinkinimas“ ›
#   „El. laiškų perbraukimo veiksmai“; rasti – meniu › „Visi laiškai“; grąžinti – palaikyti laišką › „Daugiau“ (viršuje
#   dešinėje) › „Perkelti į gautuosius“.
# - „Gmail“ apačioje trumpam rodo mygtuką „Anuliuoti“ – kaip 168 pamokoje.
# Paveikslėliai – piešiniai be žodžių (media/shared/archive/).
id: 357-gmail-archive
status: published
unverified: "„iPhone“ „Gmail“ programėlės žingsniai nupiešti pagal „Android“ pagalbą; telefono meniu lietuviškai tikrame ekrane niekas nematė"
order: 626
group: talk
reviewed: 2026-12-28
title: Laiškas dingo iš gautųjų? Jis tik archyvuotas
summary: Perbraukėte laišką, ir jis dingo? Jis ne ištrintas, o archyvuotas. Štai kaip jį rasti ir grąžinti.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-archive]
uses: [email-address]
skills: {email-archive: Archyvuoti ir rasti el. laišką}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Archyvuotas laiškas dingsta iš gautųjų, bet lieka jūsų paskyroje.
  - Telefone laišką archyvuosite perbraukę į šoną, kompiuteryje – pažymėję ir spustelėję „Archyvuoti“.
  - Rasite jį skiltyje „Visi laiškai“ arba per paiešką.
  - Grąžinsite jį mygtuku „Perkelti į gautuosius“.
steps:
  - title: Archyvuoti – ne ištrinti
    kind: read
    text: Archyvuotas laiškas dingsta iš gautųjų, bet niekur neišnyksta. Ką verta archyvuoti?
    compare:
      - text: Apmokėtos sąskaitos laišką
        why: Verta. Gautieji bus tvarkingesni, o sąskaitą rasite, kai prireiks.
        good: true
      - text: Laišką, į kurį dar turite atsakyti
        why: Ne. Gautuosiuose jis primins, kad reikia atsakyti.
        good: false
      - text: Bilietą į kito mėnesio koncertą
        why: Verta. Jis nesimaišys tarp kitų laiškų, o koncerto dieną rasite jį per paiešką.
        good: true
  - title: Archyvuokite laišką
    kind: do
    away: true
    only: [android, iphone]
    text: Atidarykite „Gmail“. Seną laišką sąraše perbraukite pirštu į šoną (1) – jis dings iš gautųjų.
    image:
      src: media/shared/archive/swipe.svg
      alt: 'Telefone – „Gmail“ laiškų sąrašas. 1 – apibrėžtas antrasis laiškas: jis pastumtas dešinėn, po juo matyti žalia juosta su dėžutės ženklu.'
    tip: Persigalvojote? Apačioje trumpam atsiras žodis „Anuliuoti“ – paspauskite jį, ir laiškas grįš.
  - title: Archyvuokite laišką
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Atidarykite „Gmail“. Pažymėkite seno laiško langelį (1) ir viršuje spustelėkite **Archyvuoti** (2). Laiškas dings iš gautųjų.
    image:
      src: media/shared/archive/archive-computer.svg
      alt: 'Kompiuterio ekrane – „Gmail“ gautieji. 1 – apibrėžtas pažymėto laiško langelis. 2 – viršuje apibrėžtas pirmasis ženklų juostos ženklas: dėžutė.'
      marked: [Archyvuoti]
    tip: Mygtuko pavadinimą pamatysite užvedę pelės žymeklį ant ženklo.
  - title: Raskite archyvuotą laišką
    kind: do
    away: true
    only: [android, iphone]
    text: Viršuje kairėje paspauskite tris brūkšnelius. Slinkite žemyn ir paspauskite **Visi laiškai** (1). Čia – visi jūsų laiškai, taip pat archyvuoti.
    image:
      src: media/shared/archive/menu-phone.svg
      alt: 'Telefone atidarytas šoninis „Gmail“ meniu su ženklų eilutėmis. 1 – apibrėžta eilutė su dviejų vokų ženklu.'
      marked: [Visi laiškai]
    tip: Laiškų daug? Viršuje, paieškos laukelyje, įrašykite siuntėjo vardą – paieška randa ir archyvuotus laiškus.
  - title: Raskite archyvuotą laišką
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Kairėje spustelėkite **Daugiau** (1), tada **Visi laiškai** (2). Čia – visi jūsų laiškai, taip pat archyvuoti.
    image:
      src: media/shared/archive/menu-computer.svg
      alt: 'Kompiuterio ekrane – „Gmail“. Kairėje stulpelyje 1 – apibrėžta eilutė su rodykle žemyn, 2 – žemiau apibrėžta eilutė su dviejų vokų ženklu.'
      marked: [Daugiau, Visi laiškai]
    tip: Laiškų daug? Viršuje, paieškos laukelyje, įrašykite siuntėjo vardą – paieška randa ir archyvuotus laiškus.
  - title: Grąžinkite laišką į gautuosius
    kind: do
    away: true
    only: [android, iphone]
    text: Palaikykite pirštą ant laiško (1). Viršuje dešinėje paspauskite tris taškus (2), tada **Perkelti į gautuosius** (3).
    image:
      src: media/shared/archive/move-phone.svg
      alt: 'Telefone – „Gmail“ laiškų sąrašas. 1 – apibrėžtas pažymėtas laiškas su mėlyna varnele. 2 – viršuje dešinėje apibrėžti trys taškai. 3 – atsidariusiame meniu apibrėžta pirmoji eilutė.'
      marked: [Perkelti į gautuosius]
  - title: Grąžinkite laišką į gautuosius
    kind: do
    away: true
    only: [windows, mac, chromebook]
    text: Pažymėkite laiško langelį (1). Viršuje spustelėkite **Perkelti į gautuosius** (2).
    image:
      src: media/shared/archive/move-computer.svg
      alt: 'Kompiuterio ekrane – „Gmail“ laiškų sąrašas. 1 – apibrėžtas pažymėto laiško langelis. 2 – viršuje apibrėžtas pirmasis ženklų juostos ženklas.'
      marked: [Perkelti į gautuosius]
    tip: Mygtuko pavadinimą pamatysite užvedę pelės žymeklį ant ženklo.
---
Archyvuotas laiškas liks paskyroje tol, kol jį ištrinsite patys. Kaip rasti bet kurį seną laišką, rodo pamoka [„Raskite seną el. laišką“](lesson:114-search-email).
