---
# Bendravimo pamoka: „Facebook“ įrašo auditorija – kas mato įrašą (visi, draugai ar tik jūs). Ne mokinio tekstas.
# Kodėl ši pamoka: daugelis nežino, kad įrašas gali būti matomas visiems internete; mygtukas po vardu tai pasako.
# Faktai (skaityta 2026-12-27):
# - „Facebook“ pagalba „When I post something on Facebook, how do I choose who can see it?“ (archyvas 2021-10-07,
#   https://webcf.waybackmachine.org/web/20211007073351/https://www.facebook.com/help/120939471321735): auditorija
#   pasirenkama mygtuku po vardu, kai rašote įrašą; „Facebook“ pasirinkimą prisimena kitiems įrašams; tas pats mygtukas –
#   ir jau paskelbtuose įrašuose. Dabartinio puslapio „Facebook“ robotams neatiduoda.
# - ContentStudio (atnaujinta 2026-12-02, https://contentstudio.io/blog/how-to-make-facebook-post-shareable): „Tap the
#   audience selector below your name. It shows the last audience you used, such as Friends or Public“; paskelbto įrašo
#   – trys taškai ir „Edit privacy“ (telefone). MakeUseOf (2021, https://www.makeuseof.com/how-to-make-facebook-post-shareable/):
#   telefone pasirinkus – „Done“; kompiuteryje – „Edit Audience“.
# - Ženklai: gaublys – „Public“, du žmonės – „Friends“, spyna – „Only me“. Lietuviški žodžiai „Draugai“ ir „Atlikta“
#   neperskaityti tikrame ekrane, todėl pamoka moko ženklų ir pažymi unverified:.
# Piešiniai be žodžių, bendri visoms kalboms (media/shared/fbaudience/*.svg).
id: 273-facebook-audience
status: published
unverified: "„Facebook“ lietuviški žodžiai („Draugai“, „Atlikta“) paimti ne iš tikro ekrano; mygtuko vieta – iš pagalbos ir vadovų"
order: 542
group: talk
reviewed: 2026-12-27
title: Nuspręskite, kas matys jūsų „Facebook“ įrašą
summary: Atostogų nuotraukas gali matyti bet kas internete – arba tik jūsų draugai. Pasirinkite patys, prieš skelbdami.
minutes: 3
recipe: how-to
level: everyday
teaches: [post-audience]
skills: {post-audience: 'Pasirinkti, kas mato „Facebook“ įrašą'}
uses: [type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Rašydami įrašą, po savo vardu pamatysite mažą mygtuką. Jo ženklas rodo, kas įrašą matys.
  - Gaublys – visi, net ir nepažįstami. Du žmonės – tik draugai. Spyna – tik jūs.
  - Paspauskite tą mygtuką ir pasirinkite **Draugai**. „Facebook“ šį pasirinkimą įsimins ir kitam kartui.
  - Kas mato jau paskelbtą įrašą, pakeisite paspaudę tris taškus jo viršuje – ten bus tie patys ženklai.
steps:
  - title: Ką reiškia ženklas po vardu
    kind: read
    text: 'Kai rašote įrašą, po jūsų vardu yra mažas mygtukas. Jo ženklas rodo, kas įrašą matys: gaublys – visi (1), du žmonės – tik draugai (2), spyna – tik jūs (3).'
    image:
      src: media/shared/fbaudience/audience-icons.svg
      alt: 'Trys eilutės. 1 – gaublys. 2 – du žmonės. 3 – spyna.'
  - title: Pasirinkite prieš skelbdami
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Atidarykite „Facebook“ ir paspauskite laukelį viršuje, kur rašomas įrašas (1). Po savo vardu paspauskite mygtuką su ženklu (2), pasirinkite **Draugai** (3) ir paspauskite **Atlikta**.
    image:
      src: media/shared/fbaudience/audience-phone.svg
      alt: 'Du telefonai. 1 – viršuje apibrėžtas laukelis šalia mažos nuotraukos. 2 – po vardu apibrėžtas mažas mygtukas su gaubliu. 3 – apačioje iškilusiame sąraše apibrėžta eilutė su dviem žmonėmis.'
      marked: [Draugai]
      unmarked: {Atlikta: later}
    tip: Mygtuko „Atlikta“ nėra? Tada pasirinkimas išsaugotas iškart – tiesiog rašykite įrašą.
  - title: Atsidarykite „Facebook“
    kind: do
    only: [windows, mac, chromebook]
    open: {url: 'https://www.facebook.com', name: Facebook}
    text: |
      Paspauskite **Atidaryti facebook.com**. Atsidarys „Facebook“, viršuje – laukelis įrašui (1).
    there: Prašoma prisijungti? Prisijunkite prie savo „Facebook“ paskyros.
    image:
      src: media/shared/fbaudience/open-computer.svg
      alt: 'Kompiuterio ekrane naršyklė su naujienų srautu. 1 – viršuje apibrėžtas laukelis šalia mažos nuotraukos.'
      marked: [Atidaryti facebook.com]
  - title: Pasirinkite prieš skelbdami
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Viršuje spustelėkite laukelį, kur rašomas įrašas (1). Po savo vardu spustelėkite mygtuką su ženklu (2) ir pasirinkite **Draugai** (3).
    image:
      src: media/shared/fbaudience/audience-computer.svg
      alt: 'Du naršyklės langai. 1 – viršuje apibrėžtas laukelis šalia mažos nuotraukos. 2 – po vardu apibrėžtas mažas mygtukas su gaubliu. 3 – atsidariusiame sąraše apibrėžta eilutė su dviem žmonėmis.'
      marked: [Draugai]
    tip: Matote mygtuką „Atlikta“? Spustelėkite jį.
  - title: Patikrinkite senus įrašus
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Atsidarykite savo profilį. Šalia kiekvieno įrašo datos – tas pats ženklas (1). Gaublys ten, kur jo nereikia? Paspauskite tris taškus įrašo viršuje (2) ir pakeiskite, kas jį mato.
    image:
      src: media/shared/fbaudience/audience-old-phone.svg
      alt: 'Telefone įrašas su nuotrauka. 1 – po vardu, šalia datos, apibrėžtas mažas gaublys. 2 – viršuje dešinėje apibrėžti trys taškai.'
    tip: Profilį atidarysite paspaudę savo nuotrauką. Pakeisti galite tik savo įrašus.
  - title: Patikrinkite senus įrašus
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Atsidarykite savo profilį. Šalia kiekvieno įrašo datos – tas pats ženklas (1). Gaublys ten, kur jo nereikia? Spustelėkite tris taškus įrašo viršuje (2) ir pakeiskite, kas jį mato.
    image:
      src: media/shared/fbaudience/audience-old-computer.svg
      alt: 'Kompiuterio ekrane įrašas su nuotrauka. 1 – po vardu, šalia datos, apibrėžtas mažas gaublys. 2 – viršuje dešinėje apibrėžti trys taškai.'
    tip: Profilį atidarysite spustelėję savo nuotrauką viršuje. Pakeisti galite tik savo įrašus.
---
Vaikų nuotraukas, namų adresą ir išvykimo datas rodykite tik draugams.
