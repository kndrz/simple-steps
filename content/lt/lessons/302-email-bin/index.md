---
# Interneto pamoka: grąžinti per klaidą ištrintą „Gmail“ laišką iš šiukšliadėžės. Ne mokinio tekstas.
# Kodėl ši pamoka: bilietas, sąskaita ar laiškas iš įstaigos ištrinamas vienu braukimu, o žmonės mano, kad jo
# nebegrąžinsi. „Gmail“ jį laiko 30 dienų. Sudaryta kaip 147 pamoka (šlamštas): tas pats kelias į aplanką.
# Žodžiai – iš „Gmail“ pagalbos lietuviškai (https://support.google.com/mail/answer/7401?hl=lt, perskaityta
# 2026-12-27): „Šiukšliadėžė“ („Android“, „iPhone“ – meniu viršuje kairėje; kompiuteryje – kairėje „Daugiau“);
# „Android“: palaikyti laišką, „Daugiau“ › „Perkelti į“; „iPhone“: „Daugiau“ › „Perkelti“; kompiuteryje: pažymėti
# laukelį, viršuje „Perkelti į“; „Iki trisdešimt dienų po ištrynimo“; ištrinto juodraščio atkurti negalima.
# Paskutinės eilutės (gautieji) pavadinimas priklauso nuo pašto dėžutės skirtukų („Pagrindiniai“ ar „Gautieji“),
# todėl tekstas jo neparyškina. Paveikslėliai – piešiniai be žodžių (media/shared/mailbin/), kaip 147 pamokos.
id: 302-email-bin
status: published
order: 571
group: internet
reviewed: 2026-12-27
unverified: "žodžiai – iš lietuviško „Gmail“ pagalbos puslapio; ekranų tikrame telefone ir kompiuteryje niekas nematė"
title: Ištrynėte laišką per klaidą? Grąžinkite jį iš šiukšliadėžės
summary: Bilietas, sąskaita ar laiškas iš įstaigos dingo vienu paspaudimu? „Gmail“ jį 30 dienų laiko šiukšliadėžėje – grąžinkite jį į gautuosius.
minutes: 3
recipe: how-to
level: everyday
teaches: [email-bin]
uses: [email-address]
skills: {email-bin: Grąžinti ištrintą laišką iš šiukšliadėžės}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Ištrinti „Gmail“ laiškai 30 dienų laikomi aplanke **Šiukšliadėžė**.
  - Telefone paspauskite „Gmail“ meniu viršuje kairėje, tada **Šiukšliadėžė**.
  - Kompiuteryje kairėje spustelėkite **Daugiau**, tada **Šiukšliadėžė**.
  - Palaikykite pirštą ant laiško (kompiuteryje – pažymėkite langelį) ir perkelkite jį į gautuosius.
steps:
  - title: Laiškas dingo
    kind: read
    text: |
      Vakar ištrynėte kelis laiškus, o šiandien prireikė vieno iš jų – su bilietu.
    compare:
      - text: Rašyti siuntėjui ir prašyti atsiųsti iš naujo
        why: Galima, bet ilgai. Laiškas greičiausiai dar šiukšliadėžėje.
        good: false
      - text: Pažiūrėti šiukšliadėžėje
        why: Tinka. Ištrinti laiškai ten laikomi 30 dienų.
        good: true
  - title: Atidarykite šiukšliadėžę
    kind: do
    only: [android, iphone]
    away: true
    text: Atidarykite programėlę „Gmail“. Viršuje kairėje paspauskite meniu ženklą (1), tada **Šiukšliadėžė** (2).
    image:
      src: media/shared/mailbin/bin-phone.svg
      alt: 'Du telefonai. 1 – kairiajame apibrėžtas meniu ženklas viršuje kairėje. 2 – dešiniajame atsidariusio meniu sąraše apibrėžta eilutė su šiukšliadėže.'
      marked: [Šiukšliadėžė]
    tip: Nematote eilutės? Slinkite sąrašą žemyn.
  - title: Atidarykite šiukšliadėžę
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Atidarykite „Gmail“ naršyklėje. Kairėje spustelėkite **Daugiau** (1), tada **Šiukšliadėžė** (2).
    image:
      src: media/shared/mailbin/bin-computer.svg
      alt: 'Pašto puslapis. Kairiajame sąraše: 1 – apibrėžta eilutė su rodyklėle žemyn, 2 – žemiau apibrėžta eilutė su šiukšliadėže.'
      marked: [Daugiau, Šiukšliadėžė]
    tip: Kairiojo sąrašo nematote? Viršuje kairėje spustelėkite meniu ženklą – tris brūkšnelius.
  - title: Grąžinkite laišką
    kind: do
    only: [android]
    away: true
    text: Palaikykite pirštą ant reikiamo laiško (1). Viršuje dešinėje paspauskite tris taškus (2), tada **Perkelti į** (3) ir pasirinkite gautuosius.
    image:
      src: media/shared/mailbin/move-android.svg
      alt: 'Du telefonai. 1 – kairiajame apibrėžtas pažymėtas laiškas, ant jo – piršto ženklas. 2 – viršuje dešinėje apibrėžti trys taškai. 3 – dešiniajame atsidariusio meniu apibrėžta pirmoji eilutė.'
      marked: [Perkelti į]
    tip: Laiškas vėl bus tarp gautųjų – ten, kur buvo, kol jo neištrynėte.
  - title: Grąžinkite laišką
    kind: do
    only: [iphone]
    away: true
    text: Palaikykite pirštą ant reikiamo laiško (1). Viršuje dešinėje paspauskite tris taškus (2), tada **Perkelti** (3) ir pasirinkite gautuosius.
    image:
      src: media/shared/mailbin/move-iphone.svg
      alt: 'Du telefonai. 1 – kairiajame apibrėžtas pažymėtas laiškas, ant jo – piršto ženklas. 2 – viršuje dešinėje apibrėžti trys taškai. 3 – dešiniajame atsidariusio meniu apibrėžta pirmoji eilutė.'
      marked: [Perkelti]
    tip: Laiškas vėl bus tarp gautųjų – ten, kur buvo, kol jo neištrynėte.
  - title: Grąžinkite laišką
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Pažymėkite langelį reikiamo laiško kairėje (1). Viršuje spustelėkite **Perkelti į** (2) ir pasirinkite gautuosius (3).
    image:
      src: media/shared/mailbin/move-computer.svg
      alt: 'Pašto puslapis. 1 – pirmojo laiško kairėje apibrėžtas pažymėtas langelis. 2 – virš sąrašo apibrėžtas aplanko su rodykle ženklas. 3 – atsidariusiame meniu apibrėžta pirmoji eilutė.'
      marked: [Perkelti į]
    tip: Laiškas vėl bus tarp gautųjų – ten, kur buvo, kol jo neištrynėte.
---
Po 30 dienų laiškas iš šiukšliadėžės ištrinamas visam laikui, todėl ilgai nelaukite. Ištrinto juodraščio grąžinti nepavyks.

Laiško nėra ir šiukšliadėžėje? Pažiūrėkite šlamšte. Kaip tai padaryti, rodo pamoka [„Laiškas neatėjo? Pažiūrėkite šlamšte“](lesson:147-email-spam). Dar galite jo ieškoti per paiešką, kaip rodo pamoka [„Raskite seną el. laišką“](lesson:114-search-email). Naudojatės ne „Gmail“? Aplankas gali vadintis „Ištrinti elementai“ arba „Trash“.
