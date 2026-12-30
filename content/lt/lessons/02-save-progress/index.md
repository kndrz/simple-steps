---
# Facts checked 2026-12-14 (not learner text): this website's own screens (src/pages/[...lang]/save.astro,
# progress.astro), its button words (locales/lt.json) and the login email (content/lt/emails/login-code.txt).
# Rule about codes: https://www.lb.lt/lt/kaip-atpazinti-sukcius (Lietuvos bankas, 2025-12-11).
# needs: the steps exist only where logging in is switched on (site.config.yaml > features.emailCodeLogin).
# While it is off, the site shows the short version only.
id: 02-save-progress
status: published
order: 2
group: internet
title: Kaip tęsti kitame telefone ar kompiuteryje
summary: Prisijungsite 6 skaitmenų kodu iš el. laiško – be slaptažodžio. Baigtos pamokos atsiras ir ten.
minutes: 10
recipe: how-to
level: everyday
teaches: [login-code]
uses: [email-address]
needs: emailCodeLogin
short:
  - Jūsų pažanga šiame įrenginyje išsaugoma savaime. Tam paskyros nereikia.
  - "{{#if features.emailCodeLogin}}Prisijungti reikia tik tada, kai norite tęsti kitame telefone ar kompiuteryje.{{else}}Prisijungimas šioje svetainėje dar neįjungtas. Kol kas puslapyje [**Mano pažanga**](tab:progress) paspauskite **Spausdinti pažangos kortelę**: kortelę atsispausdinkite arba nusiųskite sau jos nuorodą. Kitame telefone nuskenuokite kortelės kodą, kompiuteryje atidarykite nuorodą – pažanga bus perkelta.{{/if}}"
  - "{{#if features.emailCodeLogin}}Slaptažodžio nėra. Įrašote savo el. pašto adresą ir el. paštu gaunate 6 skaitmenų kodą.{{else}}Mūsų serveryje pažanga nesaugoma: ji – tik šiame įrenginyje ir jūsų kortelėje.{{/if}}"
explain:
  image: media/shared/explain/same-bookmark.svg
  alt: Dvi atverstos knygos ant dviejų stovų. Abiejose toje pačioje vietoje – toks pat geltonas skirtukas, juos jungia taškuota linija. Tarp jų žmogus laiko voką.
  lines:
    - Jūsų pažanga – tarsi skirtukas knygoje, kurią skaitote čia.
    - "{{#if features.emailCodeLogin}}Prisijunkite kitame telefone ar kompiuteryje – ten rasite tą patį knygos skirtuką.{{else}}Pažangos kortelė perkelia tą patį knygos skirtuką į kitą telefoną ar kompiuterį.{{/if}}"
    - "{{#if features.emailCodeLogin}}Svetainė jį suranda pagal el. pašto adresą. Slaptažodžio nereikia.{{else}}Kitame įrenginyje nuskenuokite kortelės kodą arba atidarykite jos nuorodą. Paskyros nereikia.{{/if}}"
steps:
  - title: Pažanga jau saugoma šiame įrenginyje
    kind: read
    text: |
      Svetainė pati įsimena, kurias pamokas baigėte. Baigta pamoka sąraše pažymėta žodžiu **Baigta**.
    image:
      src: media/lt/02-save-progress/1.webp
      alt: Pamokų sąrašas. Pirmoji pamoka pažymėta žalia varnele ir žodžiu „Baigta“. Rodyklė rodo į šį žodį.
  - title: Atidarykite puslapį „Mano pažanga“
    kind: do
    text: |
      Paspauskite [**Mano pažanga**](tab:progress). Ji atsidarys naujame skirtuke, o ši pamoka liks savo skirtuke.

      Norėdami grįžti, pasirinkite šios pamokos skirtuką. Telefone pirma paspauskite kvadratėlį su skaičiumi („iPhone“ – du kvadratėlius arba ⋯ ir „Visi skirtukai“).
    image:
      src: media/lt/02-save-progress/2.webp
      alt: Šis pamokos žingsnis. Rodyklė rodo į nuorodą „Mano pažanga“ jo tekste.
      marked: [Mano pažanga]
  - title: Pasirinkite išsaugojimą su el. paštu
    kind: do
    text: |
      Puslapyje matote savo pamokas. Žemiau yra dalis **Tęsti kitame įrenginyje**.

      Joje paspauskite **Išsaugoti pažangą su el. paštu**.
    image:
      src: media/lt/02-save-progress/3.webp
      alt: Puslapio „Mano pažanga“ dalis „Tęsti kitame įrenginyje“. Rodyklė rodo į mygtuką „Išsaugoti pažangą su el. paštu“.
      marked: [Išsaugoti pažangą su el. paštu]
      unmarked: {Tęsti kitame įrenginyje: shown}
  - title: Įrašykite savo el. pašto adresą
    kind: do
    inTab: Išsaugoti mano pažangą
    text: |
      Laukelyje **Jūsų el. pašto adresas** (1) įrašykite savo adresą. Patikrinkite kiekvieną raidę.

      Paspauskite **Atsiųsti man kodą**.
    image:
      src: media/lt/02-save-progress/4.webp
      alt: Puslapis „Išsaugoti mano pažangą“. Skaičiumi 1 pažymėtame laukelyje įrašytas el. pašto adresas. Rodyklė rodo į mygtuką „Atsiųsti man kodą“.
      marked: [Jūsų el. pašto adresas, Atsiųsti man kodą]
    tip: Dar neturite el. pašto adreso? Kaip jį susikurti, rodo pamoka „Susikurkite el. pašto dėžutę“. Susikūrę grįžkite čia.
  - title: Raskite laišką su kodu
    kind: do
    sensitive: true
    away: true
    text: |
      Atidarykite savo el. paštą. Raskite naujausią svetainės „{{site.name}}“ laišką. Nėra? Pažiūrėkite aplanke „Šlamštas“.

      Laiške yra 6 skaitmenys – tai jūsų kodas. Jis galioja tik kelias minutes ir tik vieną kartą.
    image:
      src: media/lt/02-save-progress/5.webp
      alt: Šios svetainės el. laiškas. Apibrėžti 6 dideli skaitmenys laiško viduryje – prisijungimo kodas. Pabaigoje – nuoroda kitam telefonui ar kompiuteriui.
    explain:
      diagram: flow
      parts:
        - globe
        - {show: mail, look: blue}
        - {show: ticket, look: amber}
        - {show: door-open, mark: tick}
      alt: 'Iš kairės į dešinę: gaublys – svetainė, jūsų mėlynas vokas, geltonas bilietas ir atviros durys su žalia varnele.'
      lines:
        - Kodas – tai vienkartinis bilietas.
        - Svetainė įmeta jį į jūsų pašto dėžutę – el. paštą.
        - Atrakinti ją galite tik jūs, todėl bilietas įrodo, kad tai jūs.
        - Jis galioja kelias minutes. Kas jį turi, tas įeina jūsų vardu.
    warning: Kodą įrašykite tik šioje svetainėje ir niekam jo nesakykite.
  - title: Įrašykite kodą
    kind: do
    sensitive: true
    text: |
      Įrašykite 6 skaitmenis iš laiško į laukelį **Kodas iš laiško (6 skaitmenys)** (1).

      Paspauskite **Tikrinti kodą**. Pamatysite užrašą „Atlikta. Jūsų pažanga išsaugota.“
    image:
      src: media/lt/02-save-progress/6.webp
      alt: Puslapis „Įrašykite kodą iš laiško“. Skaičiumi 1 pažymėtame laukelyje įrašyti 6 skaitmenys. Rodyklė rodo į mygtuką „Tikrinti kodą“.
      marked: [Kodas iš laiško (6 skaitmenys), Tikrinti kodą]
    tip: Laiško vis nėra? Paspauskite **Atsiųsti naują kodą**.
  - title: Tęskite kitame įrenginyje
    kind: read
    text: |
      Kitame įrenginyje atidarykite svetainės „{{site.name}}“ laišką ir paspauskite nuorodą jo pabaigoje. Ten pakartokite 4–6 žingsnius su tuo pačiu adresu. Baigtos pamokos atsiras ir ten.

      Kompiuteris ne jūsų? Baigę puslapyje **Mano pažanga** paspauskite **Mano paskyra**, tada **Atsijungti šiame įrenginyje**.
    image:
      src: media/lt/02-save-progress/7.webp
      alt: Šios svetainės laiškas, jo pabaiga. Rodyklė rodo į nuorodą kitam telefonui ar kompiuteriui.
---
Taip prisijungiama daugelyje svetainių: įrašote el. pašto adresą ir gaunate trumpą kodą.
