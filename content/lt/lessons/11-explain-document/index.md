---
id: 11-explain-document
status: published
order: 11
group: work
title: Dokumentas, sutartis ar sąskaita – DI paaiškins paprastais žodžiais
summary: Keli puslapiai smulkaus šrifto. DI paprastai pasakys, kas ten parašyta, ką turite padaryti ir ko saugotis.
minutes: 15
recipe: how-to
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [ask-ai, ai-photo]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# - Lithuania: municipalities give free primary legal aid, a one-hour consultation per question:
#   https://vgtpt.lrv.lt/lt/duk/
# - In a phone's browser photos can be added before signing in:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq (read 2026-12-15).
# - chatgpt.com, signed out, from the EU, read live 2026-12-19 (clarity round 2): a cookie window first,
#   „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 2, rule first-visit). In a phone's
#   browser the + opens a menu of three rows: "Kamera", "Nuotraukos", "Failai" (step 2). On a computer, signed
#   out, the + offers "Pridėti nuotraukų" but "Pridėti failų" is greyed out until you log in: a PDF cannot be
#   attached, so a computer reader copies the document's text (step 2, in sight).
# Pictures of the AI app (steps 2-5) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/11-explain-document.md.
short:
  - Pirma uždenkite popieriuje vardą, adresą, asmens kodą, sąskaitų ir sutarčių numerius arba ištrinkite juos kopijoje užrašuose. Tada nufotografuokite dokumentą arba įklijuokite išvalytą tekstą į DI.
  - 'Paklauskite: „Paaiškink paprastais žodžiais. Ką turiu padaryti, iki kada ir kiek man tai kainuos?“'
  - 'Tada paklauskite: „Į ką atkreipti dėmesį prieš pasirašant?“'
  - Sumas ir datas pasitikrinkite pačiame dokumente.
  - Kai sutartyje – rimti pinigai, DI teisininko neatstoja. Prieš pasirašydami pasitarkite su teisininku.
explain:
  image: media/shared/explain/small-print.svg
  alt: Tarp žmogaus ir pagalbininko – ilgas lapas smulkaus teksto. Pagalbininkas laiko padidinamąjį stiklą virš dviejų eilučių. Žmogus laiko rašiklį ir dar nepasirašė.
  lines:
    - Tai tarsi pasiimti kartu žmogų, kuris smulkų šriftą skaito greitai ir nepavargsta.
    - 'Jis parodo: čia mokestis, čia terminas, čia bauda už vėlavimą.'
    - Jis gali parodyti ne tą eilutę ar kurią praleisti. Kiekvieną punktą susiraskite patys.
    - Rašiklis – jūsų rankoje. Dėl paskolos ar būsto pasiimkite kartu ir teisininką.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 1 tip: the personal code (asmens kodas), 11 digits next to the name
  step 7 tip: free legal advice from the municipality
steps:
  - title: Uždenkite asmens duomenis
    kind: do
    covers: true
    away: none
    text: |
      Prieš fotografuodami uždenkite asmens kodą, vardą, adresą, parašą ir sąskaitų ar sutarčių numerius. Užtenka popieriaus juostelių.

      Pirmas kartas? Pasipraktikuokite su išgalvota sutartimi. Užrašykite ant lapo: „Sporto klubas: 29 € per mėnesį. Pratęsiama savaime kasmet.“
    image:
      src: media/shared/ai/cover-data.svg
      alt: Dokumentas, kuriame dvi eilutės uždengtos tamsiomis juostelėmis.
    tip: Lietuvoje svarbiausia uždengti asmens kodą – 11 skaitmenų, dažniausiai įrašytų šalia vardo ir pavardės.
  - title: Nufotografuokite dokumentą
    kind: do
    shares: document
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Popierinis dokumentas? Paspauskite **+** (1), tada **Kamera** (2). Prie kompiuterio? Pamoką tęskite telefone.

      El. laiškas ar failas? Į laukelį įklijuokite užrašuose išvalytą tekstą.
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'Telefonas, jo naršyklėje – „ChatGPT“, viršuje – chatgpt.com. Dešinėje padidinta ekrano apačia: 1 – pliuso ženklas prie teksto laukelio, 2 – pirmoji meniu eilutė su fotoaparatu.'
      marked: ['+', Kamera]
    tip: |
      Kiekvienam puslapiui – atskira nuotrauka: vėl paspauskite **+** ir **Kamera**. Fotografuokite iš viršaus, šviesioje vietoje. Jei telefonas paklaus, ar leisti naudotis kamera, leiskite. Nemokamai per dieną galima įkelti tik kelias nuotraukas.

      Kompiuteryje: pele pažymėkite dokumento tekstą, paspauskite „Ctrl“ ir „C“. Įklijuokite jį į užrašų programą („Ctrl“ ir „V“) ir ištrinkite vardą bei numerius. Tada paspauskite „Ctrl“ ir „A“, po to „Ctrl“ ir „C“. Laukelyje paspauskite „Ctrl“ ir „V“. Popierinį dokumentą fotografuokite telefonu ir šią pamoką tęskite ten. Telefone dokumentą gavote el. paštu? Jo tekstą taip pat išvalykite užrašuose, tada įklijuokite į laukelį. Galite naudoti ir kitą DI programėlę ([kaip ją atidaryti](lesson:05-first-ai-question)).
  - title: Paprašykite paaiškinti
    kind: do
    text: |
      Teksto laukelyje po nuotrauka ar įklijuotu tekstu parašykite klausimą (1): **Paaiškink paprastais žodžiais. Ką turiu padaryti, iki kada ir kiek man tai kainuos?**

      Kompiuteryje nauja eilutė – „Shift“ ir „Enter“.

      Paspauskite siuntimo mygtuką (2) – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/chatgpt/phone-photo-question.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje padidinta: nuotrauka teksto laukelyje, po ja klausimas (1) ir apvalus siuntimo mygtukas su rodykle (2).'
  - title: Paklauskite, ko saugotis
    kind: do
    text: |
      Kai DI atsakys, teksto laukelyje parašykite ir išsiųskite: **Į ką atkreipti dėmesį prieš pasirašant?**

      Galite klausti ir tiksliau: **Ar yra baudų, papildomų mokesčių arba automatinio pratęsimo?**
    image:
      src: media/shared/chatgpt/phone-ask-more.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com: jūsų nuotrauka ir klausimas, atsakymas, o apačioje – tuščias teksto laukelis. Dešinėje laukelis padidintas ir apibrėžtas.'
  - title: Klauskite apie nesuprantamas vietas
    kind: do
    text: |
      Perskaitykite atsakymą. Nesupratote žodžio ar punkto? Klauskite tol, kol bus aišku. Pavyzdžiui:

      **Ką reiškia 5.2 punktas?**

      **Ką reiškia žodis „delspinigiai“?**
    image:
      src: media/shared/chatgpt/phone-answer.svg
      alt: „ChatGPT“ telefone, viršuje – chatgpt.com. Viršuje dešinėje – jūsų klausimas, po juo – atsakymas. Dešinėje atsakymas padidintas ir apibrėžtas.
  - title: Sumas ir datas pasitikrinkite dokumente
    kind: do
    text: |
      DI gali suklysti arba ką nors praleisti. Paklauskite: **Kuriuose punktuose parašytos šios sumos ir datos?**

      Tada tuos punktus susiraskite pačiame dokumente. Kiekviena suma ir data dokumente turi būti tokia pati kaip DI atsakyme.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – dokumentas, kuriame ta pati eilutė surasta per didinamąjį stiklą.
  - title: Dėl didelių pinigų tarkitės su teisininku
    kind: read
    text: |
      DI padeda suprasti dokumentą ir pasiruošti klausimus. Už savo klaidas jis neatsako. Pasirašote jūs.

      Prieš pasirašydami paskolos, būsto ar darbo sutartį, parodykite ją teisininkui.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: Dokumentas su klaustuku. Rodyklė rodo į žmogų prie stalo, kuris į klausimą atsako.
    tip: Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją. Kreipkitės į savo savivaldybę.
---
Pasirašyti to, ko nesuprantate, neverta. DI padeda suprasti greičiau, bet sprendžiate jūs.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.
