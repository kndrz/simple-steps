---
# Facts checked 2026-12-14 (not learner text):
# - Screens, their order and the Lithuanian button words: Google's own sign-up pages, read by
#   capture/01-email.ts (accounts.google.com/signup?hl=lt) up to "create a strong password".
# - "Sukurti paskyrą", "Asmeniniams tikslams", optional recovery details:
#   https://support.google.com/mail/answer/56256?hl=lt and https://support.google.com/accounts/answer/27441?hl=lt
# - Password advice (12 characters or more, Latin letters only): https://support.google.com/accounts/answer/32040?hl=lt
# - 15 GB free: https://support.google.com/mail/answer/9312312?hl=lt
# - Steps 7 and 8 (phone check, terms) cannot be reached by a script: they show wordless drawings
#   (public/media/shared/email/). Nobody has read their bold words off a real screen yet: check them
#   when you can (capture/manual/01-email.md).
# Translating: the step 5 tip and step 6 name the letters an address or a password cannot have
#   (here: Lithuanian letters). Name your own language's letters there.
id: 01-email
status: published
order: 1
group: talk
title: Susikurkite el. pašto dėžutę
summary: Nemokamas el. pašto adresas per maždaug 20 minučių. Jo reikia sąskaitoms, prisijungimo kodams ir daugumai programėlių, taip pat dirbtinio intelekto programėlėms.
minutes: 20
recipe: how-to
level: everyday
teaches: [email-address]
short:
  - El. pašto adresas – tai jūsų adresas internete. Į jį ateina sąskaitos, prisijungimo kodai ir laiškai.
  - Jis nemokamas. Sugalvojate vardą ir slaptažodį – ir adresas jūsų.
  - Telefoną laikykite šalia. Dauguma el. pašto tarnybų atsiunčia kodą SMS žinute – taip patikrina, kad tai jūs.
  - Adresą ir slaptažodį užsirašykite ant popieriaus ir laikykite namuose.
explain:
  image: media/shared/explain/letter-box.svg
  alt: Pašto dėžučių siena. Viena dėžutė geltona, su mėlyna vardo lentele ir laišku plyšyje. Šalia stovi žmogus su raktu. Kitas žmogus atneša dar vieną laišką.
  lines:
    - El. pašto adresas – tai pašto dėžutė su jūsų vardu.
    - Kas žino adresą, gali įmesti sąskaitą, kodą ar draugo laišką.
    - Raktą turite tik jūs. Tas raktas – jūsų slaptažodis.
    - Nauji namai ar naujas telefonas – dėžutė lieka ta pati ir jūsų.
steps:
  - title: Atidarykite „Gmail“ puslapį
    kind: do
    open: {url: https://gmail.com, name: Google}
    text: |
      „Gmail“ – nemokamas bendrovės „Google“ el. paštas. Paspauskite **Atidaryti gmail.com**: naujame skirtuke atsivers „Google“ prisijungimo puslapis.

      Jame paspauskite **Sukurti paskyrą** (1).
    image:
      src: third-party/lt/01-email/1.webp
      alt: „Google“ prisijungimo puslapis naujame skirtuke, viršuje jo adresas accounts.google.com. Rodyklė rodo į nuorodą „Sukurti paskyrą“, pažymėtą skaičiumi 1.
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Jei „Google“ paklaus, kam skirta paskyra, pasirinkite **Asmeniniams tikslams**. Atsivėrė „Gmail“ programėlė ar pašto dėžutė? Vadinasi, čia jau prisijungta prie „Google“ paskyros su el. pašto adresu. Jį pamatysite paspaudę apvalų paveikslėlį viršuje dešinėje. Norite naujo adreso? Paspaudę tą paveikslėlį, pasirinkite pridėti kitą paskyrą, tada **Sukurti paskyrą**.
  - title: Įrašykite vardą ir pavardę
    kind: do
    text: |
      Laukelyje **Vardas** (1) įrašykite savo vardą. Laukelyje **Pavardė** (2) – pavardę.

      Tada paspauskite mėlyną mygtuką **Kitas**.
    image:
      src: third-party/lt/01-email/2.webp
      alt: „Google“ puslapis „Įveskite vardą“. Skaičius 1 žymi laukelį „Vardas“, skaičius 2 – laukelį „Pavardė“. Rodyklė rodo į mygtuką „Kitas“.
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Šį vardą matys žmonės, kuriems rašysite laiškus.
  - title: Nurodykite gimimo datą ir lytį
    kind: do
    text: |
      Įrašykite gimimo metus ir dieną. Paspauskite **Mėnuo** ir sąraše pasirinkite savo mėnesį.

      Paspauskite **Lytis** ir pasirinkite. Galite rinktis ir **Norėčiau nesakyti**. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/3.webp
      alt: „Google“ puslapis „Įveskite gimimo datą ir lytį“ su užpildytais laukeliais. Rodyklė rodo į mygtuką „Kitas“.
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Gimimo datos kiti žmonės nemato. Ji padeda atgauti paskyrą, jei pamiršite slaptažodį.
  - title: Pasakykite, kad el. pašto dar neturite
    kind: do
    text: |
      „Google“ gali paprašyti jau turimo el. pašto adreso arba telefono numerio. Jūs el. paštą dar tik kuriate.

      Į laukelį nieko nerašykite. Po juo paspauskite nuorodą **Neturite el. pašto adreso ar telefono numerio?**
    image:
      src: third-party/lt/01-email/4.webp
      alt: „Google“ puslapis, prašantis el. pašto adreso arba telefono numerio. Rodyklė rodo į nuorodą „Neturite el. pašto adreso ar telefono numerio?“ po laukeliu.
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Tokio puslapio nematote, o iš karto siūlomi adresai? Viskas gerai – eikite prie kito žingsnio.
  - title: Sugalvokite savo adresą
    kind: do
    text: |
      „Google“ pasiūlys kelis adresus. Tinka – pažymėkite vieną iš jų. Norite kitokio – pažymėkite **Sukurti savo „Gmail“ adresą** ir įrašykite savo sugalvotą.

      Adrese gali būti raidės, skaičiai ir taškai, pavyzdžiui, **vardas.pavarde**. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/5.webp
      alt: „Google“ puslapis „El. pašto adreso kūrimas“. Apibrėžtas laukelis, kuriame įrašytas sugalvotas adresas, o jo gale – @gmail.com.
      credit: Gmail yra Google LLC prekių ženklas.
    tip: Rašykite be lietuviškų raidžių – a vietoj ą, s vietoj š. Jei adresas užimtas, pridėkite skaičių.
  - title: Sugalvokite slaptažodį
    kind: do
    text: |
      Sugalvokite slaptažodį iš bent 12 ženklų. Rašykite be lietuviškų raidžių. Gerai tinka trys nesusiję žodžiai ir skaičius.

      Tą patį slaptažodį įrašykite laukeliuose **Slaptažodis** (1) ir **Patvirtinti** (2). Pažymėkite **Rodyti slaptažodį** – matysite, ką rašote. Tada paspauskite **Kitas**.
    image:
      src: third-party/lt/01-email/6.webp
      alt: „Google“ puslapis slaptažodžiui sukurti. Skaičius 1 žymi laukelį „Slaptažodis“, skaičius 2 – laukelį „Patvirtinti“. Apibrėžtas langelis „Rodyti slaptažodį“.
      credit: Gmail yra Google LLC prekių ženklas.
    warning: Adresą ir slaptažodį dabar užsirašykite ant popieriaus. Lapą laikykite namuose, ne piniginėje.
  - title: Patvirtinkite telefonu
    kind: do
    away: notice
    text: |
      „Google“ patikrina, ar paskyrą kuria žmogus. Įrašykite savo mobiliojo telefono numerį ir paspauskite **Kitas**.

      Į telefoną ateis SMS žinutė su 6 skaitmenų kodu (1). Darote tame pačiame telefone? Tada kodą perskaitykite pranešime ekrano viršuje ir žinutės neatidarykite. Įrašykite kodą į laukelį puslapyje (2) ir vėl paspauskite **Kitas**.
    image:
      src: media/shared/email/phone-code.svg
      alt: Telefone – SMS žinutė su 6 skaitmenų kodu, pažymėta skaičiumi 1. Rodyklė rodo į puslapį, kuriame skaičiumi 2 pažymėtas laukelis kodui, o po juo – mygtukas.
    tip: Pranešimas dingo? Perbraukite nuo viršutinio ekrano krašto žemyn. Darote kompiuteryje? Žinutę galite atidaryti telefone.
    warning: Šį kodą rašykite tik šiame „Google“ puslapyje. Niekam jo nesakykite telefonu ir nepersiųskite.
  - title: Sutikite su sąlygomis
    kind: do
    text: |
      „Google“ dar gali pasiūlyti pridėti atsarginį el. pašto adresą. Kito adreso neturite arba nenorite jo pridėti? Paspauskite **Praleisti** (1).

      Paskutiniame puslapyje – privatumo ir naudojimo sąlygos. Slinkite į apačią ir paspauskite **Sutinku** (2). Atsivers jūsų nauja pašto dėžutė.
    image:
      src: media/shared/email/terms-agree.svg
      alt: 'Du puslapiai, tarp jų rodyklė. Pirmajame – vienas tuščias laukelis: 1 – šviesus mygtukas kairėje. Antrasis – ilgas teksto puslapis, paslinktas iki galo: 2 – tamsus mygtukas apačioje.'
    tip: Kitą kartą naudokitės programėle „Gmail“ („Android“ telefonuose ji jau yra) arba paspauskite **Atidaryti gmail.com** [1 žingsnyje](lesson:01-email/1). Tada reikės tik adreso ir slaptažodžio.
---
Pasidėkite šalia telefoną, lapą ir rašiklį.

Patogiausia pamoką skaityti viename įrenginyje, o el. paštą kurti kitame. Turite tik telefoną? Tiks ir jis: pamoka ir „Google“ bus skirtinguose skirtukuose.
