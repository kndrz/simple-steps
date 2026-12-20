---
id: 09-quote-invoice
status: published
order: 9
group: work
reviewed: 2026-12-19
title: Kainos pasiūlymas ar sąskaitos tekstas klientui su DI
summary: Darbą ir kainą žinote. DI iš jūsų užrašų padarys aiškų tekstą, kurį klientas supras.
minutes: 15
recipe: how-to
level: advanced
ai-stage: create
teaches: [ai-draft, copy-paste]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Lithuania: the tax office (VMI) answers tax questions by phone 1882:
#   https://www.vmi.lt/cms/mokesciu-informacijos-centro-kontaktai
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 2, rule first-visit). On a computer
#   Enter sends at once, Shift and Enter make a new line (step 2, in sight: the notes are typed line by line).
# Pictures of the AI app (steps 2, 3, 5, 6) are drawings of ChatGPT on a computer (public/media/shared/chatgpt/).
# Real screenshots are an option: capture/manual/09-quote-invoice.md.
short:
  - 'Savais žodžiais parašykite DI, koks darbas: ką darysite, kokios medžiagos, kiek valandų, kokia kaina.'
  - 'Paprašykite: „Parašyk trumpą ir aiškų kainos pasiūlymą klientui.“'
  - Kiekvieną skaičių patikrinkite patys. DI nežino jūsų kainų ir gali suklysti sudėdamas.
  - Tekstą nukopijuokite į el. laišką ar žinutę ir siųskite savo vardu.
  - Sąskaitoje faktūroje yra privalomų dalykų. DI parašo žodžius, o ko joje būtinai reikia – klauskite buhalterio arba VMI.
explain:
  image: media/shared/explain/clean-copy.svg
  alt: Dirbtuvėse žmogus padėjo ant stalo lapelį su pakeverzotais užrašais. Pagalbininkas grąžina švarų lapą. Trys jo eilutės pažymėtos žalia varnele, viena – raudonu kryžiuku.
  lines:
    - 'Atnešate lapelį su savo užrašais: darbas, medžiagos, dienos, kaina.'
    - DI – tarsi žmogus kontoroje, kuris iš to padaro tvarkingą lapą klientui.
    - Jūsų kainų jis nežino. Klaidingas skaičius atrodo taip pat tvarkingai kaip teisingas.
    - Todėl kiekvieną skaičių patikrinate patys, kol lapas dar neišėjo iš dirbtuvių.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  short 5: VMI, the Lithuanian tax office
  step 7 tip: VMI and its phone number 1882
steps:
  - title: Susirašykite, ką žinote
    kind: do
    away: none
    text: |
      DI nežino nei jūsų darbo, nei kainų. Viską turite pasakyti patys.

      Pirmiausia pasižymėkite: kokie darbai, kokios medžiagos, kiek laiko užtruks, kokia kaina ir kada galite pradėti. Rašykite popieriuje ar telefone.
    image:
      src: media/shared/ai/notes.svg
      alt: 'Užrašų lapas su penkiomis eilutėmis: darbai, medžiagos, laikas, kaina ir data. Eilutės apibrėžtos.'
  - title: Parašykite tai DI savais žodžiais
    kind: do
    shares: nothing-private
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Parašykite užrašus, pavyzdžiui: **Vonios plytelės, 12 kvadratinių metrų, 960 eurų, 4 dienos.**

      Dar nesiųskite. Kompiuteryje naujai eilutei – „Shift“ ir „Enter“ kartu.
    image:
      src: media/shared/chatgpt/type.svg
      alt: „ChatGPT“ puslapis, adreso juostoje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios užrašų eilutės, laukelis apibrėžtas. Mikrofono ženklas – apačioje dešinėje, šalia apvalaus siuntimo mygtuko.
    tip: |
      Gražiai rašyti nebūtina. Ilgesnis pavyzdys: „Vonios remontas: nuimti senas plyteles, išklijuoti 12 kvadratinių metrų naujų. Darbas – 960 eurų, 4 dienos. Plyteles perka klientas. Pradėsiu kovo 3 dieną.“ Kliento duomenis įrašysite patys, kai tekstas bus paruoštas. Kompiuteryje vienas „Enter“ iškart išsiunčia.

      Rašyti nepatogu? Paspauskite mikrofono ženklą ir viską pasakykite balsu. Galite naudoti ir kitą DI programėlę ([kaip ją atidaryti](lesson:05-first-ai-question)).
    warning: Kliento vardo, adreso ir telefono nerašykite.
  - title: Paprašykite kainos pasiūlymo
    kind: do
    text: |
      Tame pačiame laukelyje, po savo užrašais, pridėkite: **Parašyk trumpą ir aiškų kainos pasiūlymą klientui.**

      Paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio. Po kelių sekundžių DI parašys tekstą.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas tekstas. Laukelio dešinėje apibrėžtas apvalus siuntimo mygtukas su rodykle.
    tip: Kompiuteryje klavišas „Enter“ iškart išsiunčia. Naujai eilutei kartu nuspauskite „Shift“ ir „Enter“.
  - title: Patikrinkite kiekvieną skaičių
    kind: do
    text: |
      Sulyginkite tekstą su savo užrašais. Ar sumos, kiekiai ir datos tokie patys?

      DI gali blogai sudėti. Gali ir pridėti to, ko nesakėte: garantiją, nuolaidą ar terminą.

      Radote klaidą? Parašykite, ką pataisyti, pavyzdžiui: **Garantijos nežadėjau, išbrauk.**
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI parašytas tekstas su paryškinta eilute. Dešinėje – jūsų užrašai, kuriuose ta pati eilutė tikrinama per didinamąjį stiklą.
  - title: Paprašykite pataisyti
    kind: do
    text: |
      Tekstą galite taisyti tiek kartų, kiek reikia. Rašykite trumpą prašymą (1):

      **Trumpiau.**

      **Pridėk, kad kaina galioja 14 dienų.**

      **Parašyk paprasčiau, be oficialių žodžių.**

      DI parašys naują, pataisytą tekstą (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: „ChatGPT“ puslapis su „ChatGPT“ parašytu tekstu. Po juo skaičiumi 1 pažymėtas trumpas prašymas, skaičiumi 2 – naujas, trumpesnis tekstas.
  - title: Nukopijuokite ir išsiųskite savo vardu
    kind: do
    away: true
    text: |
      Po atsakymu paspauskite du lapelius. El. laiške ar žinutėje palaikykite pirštą laukelyje ir pasirinkite **Įklijuoti** (kompiuteryje – „Ctrl“ ir „V“, „Mac“ – „Cmd“ ir „V“). Ištrinkite DI žodžius prieš tekstą ir po jo.

      Įrašykite kliento vardą ir viską, kas [laužtiniuose skliaustuose]. Perskaitykite ir siųskite.
    image:
      src: media/shared/chatgpt/copy.svg
      alt: „ChatGPT“ puslapis, adreso juostoje – chatgpt.com. Po „ChatGPT“ parašytu tekstu – eilė mažų ženklų. Apibrėžtas pirmasis, du lapeliai.
      marked: [du lapelius]
    tip: DI žodžiai – tai, pavyzdžiui, „Štai kainos pasiūlymas“ viršuje ar „Jei norite, galiu…“ apačioje. Klientui jų nereikia.
  - title: Sąskaitai neužtenka gražaus teksto
    kind: read
    text: |
      DI galite paprašyti parašyti ir sąskaitos tekstą. Bet sąskaitoje yra privalomų dalykų, ir jie priklauso nuo to, kaip įforminta jūsų veikla.

      Ko būtinai reikia jūsų sąskaitoje, klauskite buhalterio arba mokesčių inspekcijos. DI čia gali suklysti.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: Dokumentas su klaustuku. Rodyklė rodo į žmogų prie stalo, kuris į klausimą atsako.
    tip: Lietuvoje mokesčių klausimais VMI konsultuoja telefonu 1882.
---
Kainą skaičiuojate jūs. DI tik sudeda jūsų užrašus į tvarkingą tekstą.

Paveikslėliuose – „ChatGPT“ kompiuteryje, nupieštas be užrašų. Telefone mygtukai tie patys. Kitų DI programėlių mygtukai irgi tie patys ir beveik tose pačiose vietose.
