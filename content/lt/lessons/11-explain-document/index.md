---
id: 11-explain-document
status: published
order: 11
group: work
reviewed: 2026-12-20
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
#   „Naudojame slapukus“, keys "Atmesti nebūtinus" / "Priimti visus" (step 1, rule first-visit). In a phone's
#   browser the + opens a menu of three rows: "Kamera", "Nuotraukos", "Failai" (step 1). On a computer, signed
#   out, the + offers "Pridėti nuotraukų" but "Pridėti failų" is greyed out until you log in: a PDF cannot be
#   attached, so a computer reader copies the document's text (step 1, in sight).
# Pictures of the AI app (steps 1-4) are drawings of ChatGPT in a phone's browser (public/media/shared/chatgpt/phone-*.svg).
# Real screenshots are an option: capture/manual/11-explain-document.md.
short:
  - Nufotografuokite dokumentą arba įklijuokite jo tekstą į DI.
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
  step 6 tip: free legal advice from the municipality
steps:
  - title: Nufotografuokite dokumentą
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Popierius? **+** (1), **Kamera** (2), „iPhone“ – **Fotografuoti** (3). Kompiuteryje? Pamoką atverkite telefone.

      Tekstas ekrane? Nukopijuokite. Telefone laikykite pirštą laukelyje, **Įklijuoti**. Kompiuteryje – „Ctrl“ ir „V“ („Mac“ – „Cmd“ ir „V“).
    image:
      src: media/shared/chatgpt/phone-plus-camera.svg
      alt: 'Du telefonai su „ChatGPT“, viršuje – chatgpt.com. Kairėje: 1 – pliusas prie teksto laukelio, 2 – pirmoji meniu eilutė su fotoaparatu. Dešinėje – „iPhone“ meniu: 3 – antroji eilutė su fotoaparatu.'
      marked: ['+', Kamera, Fotografuoti]
      unmarked: {Įklijuoti: later}
    tip: |
      Kiekvienam puslapiui – atskira nuotrauka: vėl paspauskite **+** ir **Kamera**. Fotografuokite iš viršaus, šviesioje vietoje. Jei telefonas paklaus, ar leisti naudotis kamera, leiskite. Nemokamai per dieną galima įkelti tik kelias nuotraukas.

      Kompiuteryje: pele pažymėkite tekstą ir paspauskite „Ctrl“ ir „C“. „Mac“ – „Cmd“ vietoj „Ctrl“.

      PDF failas? Atsidarykite jį, pažymėkite ir nukopijuokite tekstą arba nufotografuokite ekraną telefonu.

      Slaptažodžių ir kortelės PIN kodų DI siųsti nereikia.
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

      Tada tuos punktus susiraskite pačiame dokumente ir palyginkite.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – dokumentas, kuriame ta pati eilutė surasta per didinamąjį stiklą.
  - title: Dėl didelių pinigų tarkitės su teisininku
    kind: read
    text: |
      DI padeda suprasti dokumentą ir pasiruošti klausimus. Pasirašote jūs.

      Prieš pasirašydami paskolos ar būsto sutartį, parodykite ją teisininkui.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: Dokumentas su klaustuku. Rodyklė rodo į žmogų prie stalo, kuris į klausimą atsako.
    tip: Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją. Kreipkitės į savo savivaldybę.
---
Pasirašyti to, ko nesuprantate, neverta. DI padeda suprasti greičiau, bet sprendžiate jūs.

Paveikslėliuose – „ChatGPT“ telefono naršyklėje, nupieštas be užrašų. Kitų DI programėlių mygtukai tie patys ir beveik tose pačiose vietose.
