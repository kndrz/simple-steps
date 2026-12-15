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
title: Išsaugokite pažangą – prisijunkite čia
summary: Tęskite kitame telefone ar kompiuteryje. Prisijungsite 6 skaitmenų kodu iš el. laiško – be slaptažodžio.
minutes: 10
level: everyday
teaches: [login-code]
uses: [email-address]
needs: emailCodeLogin
short:
  - Jūsų pažanga šiame įrenginyje išsaugoma savaime. Tam paskyros nereikia.
  - "{{#if features.emailCodeLogin}}Prisijungti reikia tik tada, kai norite tęsti kitame telefone ar kompiuteryje.{{else}}Prisijungimas šioje svetainėje dar neįjungtas. Jo reikės tik tada, kai norėsite tęsti kitame telefone ar kompiuteryje.{{/if}}"
  - Slaptažodžio nėra. Įrašote savo el. pašto adresą ir el. paštu gaunate 6 skaitmenų kodą.
  - Kodą įveskite tik šioje svetainėje. Niekam jo nesakykite, kad ir kas prašytų.
explain:
  image: media/shared/explain/same-bookmark.svg
  alt: Žmogus stovi tarp dviejų stalų. Ant kiekvieno – atversta knyga, ir abiejose toje pačioje vietoje įdėtas toks pat geltonas skirtukas.
  lines:
    - Jūsų pažanga – tarsi skirtukas knygoje. Šiame įrenginyje jis jau įdėtas.
    - Prisijungus tas pats skirtukas atsiranda knygoje bet kuriame kitame telefone ar kompiuteryje.
    - Svetainė jūsų skirtuką suranda pagal el. pašto adresą. Slaptažodžio tam nereikia.
steps:
  - title: Pažanga jau saugoma šiame įrenginyje
    text: |
      Svetainė pati įsimena, kurias pamokas baigėte. Baigta pamoka sąraše pažymėta žodžiu **Baigta**.

      Prisijungti reikia tik tada, kai norite tęsti kitame telefone ar kompiuteryje.
    image:
      src: media/lt/02-save-progress/1.webp
      alt: Pamokų sąrašas. Pirmoji pamoka pažymėta žalia varnele ir žodžiu „Baigta“. Rodyklė rodo į šį žodį.
    confirm: false
  - title: Atidarykite „Mano pažanga“
    text: |
      Pamokos ekrano viršuje paspauskite **Pamokos**. Atsivers pamokų sąrašas.

      Sąrašo viršuje yra trys nuorodos. Paspauskite **Mano pažanga**.
    image:
      src: media/lt/02-save-progress/2.webp
      alt: Pamokų sąrašo viršus. Rodyklė rodo į nuorodą „Mano pažanga“ – trečią iš trijų viršuje.
  - title: Pasirinkite išsaugojimą su el. paštu
    text: |
      Puslapyje matote savo pamokas. Žemiau yra dalis **Tęsti kitame įrenginyje**.

      Joje paspauskite **Išsaugoti pažangą su el. paštu**.
    image:
      src: media/lt/02-save-progress/3.webp
      alt: Puslapio „Mano pažanga“ dalis „Tęsti kitame įrenginyje“. Rodyklė rodo į mygtuką „Išsaugoti pažangą su el. paštu“.
  - title: Įrašykite savo el. pašto adresą
    text: |
      Laukelyje **Jūsų el. pašto adresas** įrašykite savo adresą. Patikrinkite kiekvieną raidę.

      Paspauskite **Atsiųsti man kodą**. Slaptažodžio čia nereikia.
    image:
      src: media/lt/02-save-progress/4.webp
      alt: Puslapis „Išsaugoti mano pažangą“. Laukelyje įrašytas el. pašto adresas. Rodyklė rodo į mygtuką „Atsiųsti man kodą“.
    tip: Dar neturite el. pašto adreso? Pirmiausia [susikurkite jį](lesson:01-email).
  - title: Raskite laišką su kodu
    text: |
      Atsidarykite savo el. paštą. Raskite naujausią laišką nuo „{{site.name}}“.

      Laiške yra 6 skaičiai – tai jūsų kodas. Jis galioja tik kelias minutes ir tik vieną kartą.
    image:
      src: media/lt/02-save-progress/5.webp
      alt: El. laiškas nuo šios svetainės. Apibrėžti 6 dideli skaičiai laiško viduryje – prisijungimo kodas.
    explain:
      image: media/shared/explain/one-time-ticket.svg
      alt: Žmogus laiko geltoną bilietą. Už jo – atidaryta jo pašto dėžutė. Prie durų kitas žmogus laukia, kol bilietas bus parodytas. Virš bilieto – žalia varnelė.
      lines:
        - Kodas – tai vienkartinis bilietas.
        - Svetainė įmeta jį į jūsų pašto dėžutę – el. paštą. Parodyti jį gali tik tas, kas tą dėžutę atrakina.
        - Todėl bilietas įrodo, kad tai jūs, ir slaptažodžio nereikia.
        - 'Jis galioja vieną kartą ir tik kelias minutes. Niekam jo neduokite: kas jį turi, tas įeina jūsų vardu.'
    warning: Kodo niekam nesakykite, net telefonu. Ši svetainė niekada neskambina ir kodo neklausia.
  - title: Įveskite kodą
    text: |
      Grįžkite į šią svetainę. Laukelyje **Kodas iš laiško (6 skaičiai)** įrašykite 6 skaičius iš laiško.

      Paspauskite **Tikrinti kodą**. Pamatysite užrašą „Atlikta. Jūsų pažanga išsaugota.“
    image:
      src: media/lt/02-save-progress/6.webp
      alt: Puslapis „Įveskite kodą iš laiško“. Laukelyje įrašyti 6 skaičiai. Rodyklė rodo į mygtuką „Tikrinti kodą“.
    tip: Laiško vis nėra? Pažiūrėkite el. pašto aplanke „Šlamštas“ arba paspauskite **Atsiųsti naują kodą**.
  - title: Tęskite kitame įrenginyje
    text: |
      Kitame telefone ar kompiuteryje atsidarykite šią svetainę ir pakartokite tuos pačius žingsnius. Įrašykite tą patį el. pašto adresą.

      Baigtos pamokos atsiras ir ten.
    image:
      src: media/lt/02-save-progress/7.webp
      alt: Puslapio „Išsaugoti mano pažangą“ dalis „Mano paskyra“. Apibrėžtas mygtukas „Atsijungti šiame įrenginyje“.
    warning: Kompiuteris ne jūsų? Baigę atidarykite **Mano pažanga**, paspauskite **Mano paskyra**, tada **Atsijungti šiame įrenginyje**.
    confirm: false
---
Taip prisijungiama daugelyje svetainių: įrašote el. pašto adresą ir gaunate trumpą kodą. Čia galite tai išbandyti ramiai.
