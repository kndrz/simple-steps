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
  - "{{#if features.emailCodeLogin}}Prisijungti reikia tik tada, kai norite tęsti kitame telefone ar kompiuteryje.{{else}}Prisijungimas šioje svetainėje dar neįjungtas. Kol kas atsispausdinkite pažangos kortelę: [**Mano pažanga**](tab:progress) › **Spausdinti pažangos kortelę**. Su ja tęsite kitame įrenginyje.{{/if}}"
  - "{{#if features.emailCodeLogin}}Slaptažodžio nėra. Įrašote savo el. pašto adresą ir el. paštu gaunate 6 skaitmenų kodą.{{else}}Kol kas pažanga niekur nesiunčiama.{{/if}}"
  - "{{#if features.emailCodeLogin}}Kodą įveskite tik šioje svetainėje. Niekam jo nesakykite, kad ir kas prašytų.{{else}}Kai prisijungimas bus įjungtas, ši pamoka parodys, kaip tai padaryti.{{/if}}"
explain:
  image: media/shared/explain/same-bookmark.svg
  alt: Dvi atverstos knygos ant dviejų stovų. Abiejose toje pačioje vietoje – toks pat geltonas skirtukas, juos jungia taškuota linija. Tarp jų žmogus laiko voką.
  lines:
    - Jūsų pažanga – tarsi skirtukas knygoje, kurią skaitote čia.
    - "{{#if features.emailCodeLogin}}Prisijunkite kitame telefone ar kompiuteryje – ten bus tas pats skirtukas.{{else}}Kai prisijungimas bus įjungtas, tas pats skirtukas bus ir kitame telefone ar kompiuteryje.{{/if}}"
    - "{{#if features.emailCodeLogin}}Svetainė jį suranda pagal el. pašto adresą. Slaptažodžio nereikia.{{else}}Tada svetainė jį ras pagal el. pašto adresą, be slaptažodžio.{{/if}}"
steps:
  - title: Pažanga jau saugoma šiame įrenginyje
    kind: read
    text: |
      Svetainė pati įsimena, kurias pamokas baigėte. Baigta pamoka sąraše pažymėta žodžiu **Baigta**.

      Prisijungti reikia tik tada, kai norite tęsti kitame telefone ar kompiuteryje.
    image:
      src: media/lt/02-save-progress/1.webp
      alt: Pamokų sąrašas. Pirmoji pamoka pažymėta žalia varnele ir žodžiu „Baigta“. Rodyklė rodo į šį žodį.
  - title: Atidarykite „Mano pažanga“
    kind: do
    text: |
      Paspauskite [**Mano pažanga**](tab:progress). Tas puslapis atsivers naujame skirtuke, o ši pamoka liks atidaryta savo skirtuke.

      Kitus žingsnius darykite tame skirtuke. Grįžti čia: pasirinkite šios pamokos skirtuką, kaip 0 pamokoje.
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
  - title: Įrašykite savo el. pašto adresą
    kind: do
    text: |
      Laukelyje **Jūsų el. pašto adresas** (1) įrašykite savo adresą. Patikrinkite kiekvieną raidę.

      Paspauskite **Atsiųsti man kodą**. Slaptažodžio čia nereikia.
    image:
      src: media/lt/02-save-progress/4.webp
      alt: Puslapis „Išsaugoti mano pažangą“. Laukelyje įrašytas el. pašto adresas. Rodyklė rodo į mygtuką „Atsiųsti man kodą“.
      marked: [Jūsų el. pašto adresas, Atsiųsti man kodą]
    tip: Dar neturite el. pašto adreso? Pirmiausia [susikurkite jį](lesson:01-email).
  - title: Raskite laišką su kodu
    kind: do
    away: true
    text: |
      Atsidarykite savo el. paštą. Raskite naujausią laišką nuo „{{site.name}}“.

      Laiške yra 6 skaičiai – tai jūsų kodas. Jis galioja tik kelias minutes ir tik vieną kartą.
    image:
      src: media/lt/02-save-progress/5.webp
      alt: El. laiškas nuo šios svetainės. Apibrėžti 6 dideli skaičiai laiško viduryje – prisijungimo kodas.
    explain:
      diagram: flow
      parts:
        - globe
        - {show: mail, look: blue}
        - {show: ticket, look: amber}
        - {show: door-open, mark: tick}
      alt: 'Iš kairės į dešinę: gaublys – svetainė, jūsų mėlynas vokas, geltonas bilietas ir atviros durys su žalia varnele.'
      lines:
        - Kodas – tai bilietas vienam įėjimui.
        - Svetainė įmeta jį į jūsų pašto dėžutę – el. paštą.
        - Atrakinti ją galite tik jūs, todėl bilietas įrodo, kad tai jūs.
        - Jis galioja kelias minutes. Kas jį turi, tas įeina jūsų vardu.
    warning: Kodo niekam nesakykite, net telefonu. Ši svetainė niekada neskambina. Kodą įrašykite tik jos laukelyje.
  - title: Įveskite kodą
    kind: do
    text: |
      Grįžkite į skirtuką, kuriame prašėte kodo. Įrašykite 6 skaičius iš laiško į laukelį (1) **Kodas iš laiško (6 skaičiai)**.

      Paspauskite **Tikrinti kodą**. Pamatysite užrašą „Atlikta. Jūsų pažanga išsaugota.“
    image:
      src: media/lt/02-save-progress/6.webp
      alt: Puslapis „Įveskite kodą iš laiško“. Laukelyje įrašyti 6 skaičiai. Rodyklė rodo į mygtuką „Tikrinti kodą“.
      marked: [Kodas iš laiško (6 skaičiai), Tikrinti kodą]
    tip: Laiško vis nėra? Pažiūrėkite el. pašto aplanke „Šlamštas“ arba paspauskite **Atsiųsti naują kodą**.
  - title: Tęskite kitame įrenginyje
    kind: read
    text: |
      Kitame telefone ar kompiuteryje atsidarykite šią svetainę ir pakartokite šiuos žingsnius su tuo pačiu el. pašto adresu. Baigtos pamokos atsiras ir ten.
    image:
      src: media/lt/02-save-progress/7.webp
      alt: Puslapio „Išsaugoti mano pažangą“ dalis „Mano paskyra“. Apibrėžtas mygtukas „Atsijungti šiame įrenginyje“.
    tip: Paveikslėlyje apibrėžtas mygtukas **Atsijungti šiame įrenginyje**. Savo telefone ar kompiuteryje jo spausti nereikia.
    warning: Kompiuteris ne jūsų? Baigę atidarykite **Mano pažanga**, paspauskite **Mano paskyra**, tada **Atsijungti šiame įrenginyje**.
---
Taip prisijungiama daugelyje svetainių: įrašote el. pašto adresą ir gaunate trumpą kodą. Čia galite tai išbandyti ramiai.
