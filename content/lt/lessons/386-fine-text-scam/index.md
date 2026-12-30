---
# Saugumo pamoka: SMS apie „nesumokėtą baudą“ ar kelių mokestį su nuoroda yra sukčių. Ne mokinio tekstas.
# Kodėl ši pamoka: žinutė grasina, kad bauda padvigubės, todėl žmonės skuba ir puslapyje, panašiame į valstybinį,
#   įrašo kortelės duomenis. Ypač tie, kurie neseniai tikrai važiavo greičiau ar statė automobilį mieste.
# Faktai (skaityta 2026-12-28):
# - Policija (LRT, 2023-10-19, „Naujos sukčių pinklės: siunčia nuorodas su neva gautos baudos informacija“,
#   https://www.lrt.lt/naujienos/lietuvoje/2/2103946/naujos-sukciu-pinkles-siuncia-nuorodas-su-neva-gautos-baudos-informacija):
#   sukčiai siunčia nuorodą su neva gautos baudos informacija.
# - „Via Lietuva“ (trans.info, 2026-05-21,
#   https://trans.info/lt/via-lietuva-perspeja-vairuotojus-plinta-sukciu-sms-zinutes-477340): plinta SMS apie tariamas
#   baudas už vinjetes; bendrovė tokių žinučių nesiunčia ir baudų neskiria; apie įtartinas žinutes pranešti NKSC.
# - Reidas (2026-06-22, https://reidasofficial.lt/kriminalai/sms-apie-bauda-sukciai-korteles-duomenys/): policija
#   perspėja, kad informacija apie baudas SMS ar žinučių programėlėmis nesiunčiama; netikras puslapis panašus į
#   valstybinį ir prašo kortelės numerio, galiojimo datos ir CVV.
# - VMI (https://www.vmi.lt/evmi/en/kur-pasitikrinti-informacija-apie-man-paskirtas-administracines-baudas-):
#   paskirtos baudos matyti prisijungus prie „Mano VMI“, skiltyje „Mokesčiai ir baudos“. Tai šalies faktas (country:).
# - JAV FTC (2025-01-17, https://www.consumer.ftc.gov/consumer-alerts/2025/01/got-text-about-unpaid-tolls-its-probably-scam):
#   nespausti nuorodų, neatsakyti, tikrinti patiems žinomu numeriu ar svetaine – patarimas tinka bet kuriai šaliai.
# - Ką daryti įrašius kortelės duomenis ir kur pranešti – kaip 195 pamokoje (bankas, policija).
# Žinutės siuntėjas ir adresas sugalvoti (….example). Paveikslėlis: naujas piešinys be žodžių media/shared/finesms/.
# Šalia: 195 (SMS apie siuntinį), 12 (ar tai apgaulė).
id: 386-fine-text-scam
status: published
order: 655
group: safe
reviewed: 2026-12-28
title: SMS apie nesumokėtą baudą? Nuorodos nespauskite
summary: Žinutėje grasinama, kad bauda padvigubės, ir siūloma ją sumokėti paspaudus nuorodą. Taip sukčiai išvilioja kortelės duomenis. Baudas patikrinkite patys.
minutes: 3
sensitive: true
recipe: stay-safe
level: everyday
teaches: [fine-text-scam]
skills: {fine-text-scam: Atpažinti netikrą žinutę apie baudą}
uses: [spot-scam]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žinutėje apie nesumokėtą baudą ar kelių mokestį yra nuoroda? Nespauskite jos – dažniausiai tai sukčiai.
  - Ar tikrai turite baudą, patikrinkite patys – oficialioje svetainėje, kurią atidarote ne per nuorodą.
  - Lietuvoje paskirtas baudas matysite prisijungę prie „Mano VMI“.
  - 'Jau įrašėte kortelės duomenis? Iškart skambinkite savo bankui, tada – policijai: 112.'
country:
  short 3: 'where fines can be seen in Lithuania: Mano VMI'
  short 4: 'the number to call the police in Lithuania (112)'
  step 3 tip: 'where fines can be seen in Lithuania: Mano VMI, the section for taxes and fines'
  step 4 tip: 'where to report a scam in Lithuania: epolicija.lt'
steps:
  - title: Bauda „padvigubės“
    kind: read
    text: |
      Tokią žinutę gauna tūkstančiai žmonių vienu metu. Grasinimas, kad bauda padidės, turi jus paskubinti. Nuoroda veda į netikrą puslapį, panašų į valstybės įstaigos svetainę. Jame prašoma kortelės duomenų.
    example:
      got:
        from: Baudos
        text: 'Turite nesumokėtą baudą: **24,50 €**. Jei nesumokėsite iki rytojaus, bauda padvigubės: **baudos-moketi.example**'
  - title: Ką daryti?
    kind: read
    text: |
      Prieš mėnesį tikrai važiavote greičiau, nei leidžiama. Ar mokėsite paspaudę nuorodą žinutėje?
    compare:
      - text: Paspausti nuorodą ir sumokėti, kol bauda nepadidėjo
        why: Sukčiams reikia jūsų kortelės duomenų, o bauda žinutėje išgalvota.
        good: false
      - text: Nespausti ir patikrinti baudą patiems
        why: Tinka. Tikrą baudą matysite oficialioje svetainėje ir be nuorodos.
        good: true
  - title: Patikrinkite baudą patys
    kind: do
    away: true
    text: Atidarykite oficialią svetainę patys – įrašykite jos adresą naršyklėje (1). Prisijunkite ir pažiūrėkite baudų sąrašą (2). Baudos nėra? Žinutę ištrinkite.
    image:
      src: media/shared/finesms/check.svg
      alt: 'Du telefonai. 1 – kairėje, naršyklės viršuje, apibrėžta adreso eilutė. 2 – dešinėje apibrėžtas tuščias sąrašas su žalia varnele.'
    tip: Lietuvoje paskirtas baudas matysite prisijungę prie „Mano VMI“, skiltyje „Mokesčiai ir baudos“.
  - title: Jau įrašėte kortelės duomenis?
    kind: read
    text: |
      Iškart skambinkite savo bankui kortelėje nurodytu numeriu ir paprašykite ją užblokuoti. Žinutės netrinkite. Paskui praneškite policijai.
    tip: Lietuvoje policijai galite pranešti ir svetainėje epolicija.lt.
    warning: Skambina „bankas“ ir prašo kodo, kad „atšauktų mokėjimą“? Padėkite ragelį – tai tie patys sukčiai.
---
Panašiai sukčiai rašo ir apie „nesumokėtą kelių mokestį“, „pasibaigusią vinjetę“ ar „grąžinamus mokesčius“. Taisyklė ta pati: nuorodos nespauskite, tikrinkite patys.

Gavote žinutę apie siuntinį? Ką daryti, rodo pamoka [SMS „sumokėkite už siuntinį“? Pirma patikrinkite](lesson:195-parcel-fee-scam).
