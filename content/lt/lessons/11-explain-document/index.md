---
id: 11-explain-document
status: published
order: 11
group: work
title: Dokumentas, sutartis ar sąskaita – DI paaiškins paprastais žodžiais
summary: Keli puslapiai smulkaus šrifto. DI paprastai pasakys, kas ten parašyta, ką turite padaryti ir ko saugotis.
minutes: 15
level: advanced
ai-stage: ask
teaches: [ai-explain]
uses: [ask-ai, ai-photo]
# Facts checked 2026-12-14:
# - Photos are added with the "+" next to the message field: https://help.openai.com/lt-lt/articles/8400551-chatgpt-image-inputs-faq
# - "Output may not always be accurate"; do not rely on it as the only source: https://openai.com/policies/eu-terms-of-use/
# - Lithuania: municipalities give free primary legal aid, a one-hour consultation per question:
#   https://vgtpt.lrv.lt/lt/duk/
# Pictures of the AI app (steps 2-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
# Real screenshots are an option: capture/manual/11-explain-document.md.
short:
  - Nufotografuokite dokumentą arba nukopijuokite jo tekstą. Prieš tai uždenkite ar ištrinkite asmens kodus ir banko sąskaitų numerius.
  - 'Paklauskite: „Paaiškink paprastais žodžiais. Ką turiu padaryti, iki kada ir kiek man tai kainuos?“'
  - 'Tada paklauskite: „Į ką atkreipti dėmesį prieš pasirašant?“'
  - Sumas ir datas pasitikrinkite pačiame dokumente.
  - Kai sutartyje – rimti pinigai, DI teisininko neatstoja. Prieš pasirašydami pasitarkite su juo.
explain:
  image: media/shared/explain/small-print.svg
  alt: Tarp žmogaus ir pagalbininko – ilgas lapas smulkaus teksto. Pagalbininkas laiko padidinamąjį stiklą virš dviejų eilučių. Žmogus laiko rašiklį ir dar nepasirašė.
  lines:
    - Tai tarsi pasiimti kartu žmogų, kuris smulkų šriftą skaito greitai ir nepavargsta.
    - 'Jis pereina visus puslapius ir parodo: čia mokestis, čia terminas, čia bauda už vėlavimą.'
    - Jis gali parodyti ne tą eilutę arba kurią nors praleisti. Kiekvieną punktą susiraskite lape patys.
    - Rašiklis – jūsų rankoje. Dėl paskolos ar būsto pasiimkite kartu ir teisininką.
steps:
  - title: Uždenkite asmens duomenis
    text: |
      DI nereikia žinoti, kas jūs. Jam reikia tik dokumento teksto.

      Prieš fotografuodami, popieriaus juostele uždenkite asmens kodą. Taip pat uždenkite banko sąskaitos numerį ir parašą.

      Kopijuojate tekstą? Tada šiuos dalykus ištrinkite.
    image:
      src: media/shared/ai/cover-data.svg
      alt: Dokumentas, kuriame dvi eilutės uždengtos tamsiomis juostelėmis.
    tip: Lietuvoje svarbiausia uždengti asmens kodą – 11 skaitmenų, dažniausiai įrašytų šalia vardo ir pavardės.
  - title: Nufotografuokite dokumentą
    text: |
      Atsidarykite DI programėlę, pavyzdžiui, ChatGPT ([kaip tai padaryti](lesson:05-first-ai-question)). Šalia teksto laukelio paspauskite pliuso ženklą **+** ir pasirinkite fotoaparatą.

      Fotografuokite po vieną puslapį, tiesiai iš viršaus, šviesioje vietoje. Visas tekstas turi tilpti į kadrą.
    image:
      src: media/shared/ai/chat-camera.svg
      alt: Paspaustas pliuso ženklas šalia teksto laukelio, virš jo atsidarė meniu. Apibrėžta pirmoji meniu eilutė su fotoaparatu.
    tip: Dokumentą gavote el. paštu? Tada jo tekstą galite nukopijuoti ir įklijuoti. Fotografuoti nereikia.
  - title: Paprašykite paaiškinti
    text: |
      Prie nuotraukos parašykite: **Paaiškink paprastais žodžiais. Ką turiu padaryti, iki kada ir kiek man tai kainuos?**

      Paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/ai/chat-photo-question.svg
      alt: Nuotrauka pridėta teksto laukelyje. Skaičiumi 1 pažymėtas po ja parašytas klausimas, skaičiumi 2 – apvalus siuntimo mygtukas su rodykle.
  - title: Paklauskite, ko saugotis
    text: |
      Tada parašykite: **Į ką atkreipti dėmesį prieš pasirašant?**

      Galite klausti ir tiksliau: **Ar yra baudų, papildomų mokesčių arba automatinio pratęsimo?**
    image:
      src: media/shared/ai/chat-ask-more.svg
      alt: DI atsakymas ir apačioje – teksto laukelis kitam klausimui. Laukelis apibrėžtas.
  - title: Klauskite apie nesuprantamas vietas
    text: |
      Nesupratote žodžio ar punkto? Klauskite tol, kol bus aišku. Pavyzdžiui:

      **Ką reiškia 5.2 punktas?**

      **Ką reiškia žodis „delspinigiai“?**
    image:
      src: media/shared/ai/chat-answer.svg
      alt: Viršuje dešinėje – trumpas klausimas, po juo – DI atsakymas. Atsakymas apibrėžtas.
  - title: Sumas ir datas pasitikrinkite dokumente
    text: |
      DI gali suklysti arba ką nors praleisti. Paklauskite: **Kuriame punkte tai parašyta?**

      Tada tą punktą susiraskite pačiame dokumente. Kiekviena suma ir data ten turi būti tokia pati.
    image:
      src: media/shared/ai/check-source.svg
      alt: Kairėje – DI atsakymas su paryškinta eilute. Dešinėje – dokumentas, kuriame ta pati eilutė surasta per didinamąjį stiklą.
  - title: Dėl didelių pinigų tarkitės su teisininku
    text: |
      DI padeda suprasti dokumentą ir pasiruošti klausimus. Už savo klaidas jis neatsako. Pasirašote jūs.

      Prieš pasirašydami paskolos, būsto ar darbo sutartį, parodykite ją teisininkui.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: Dokumentas su klaustuku. Rodyklė rodo į žmogų prie stalo, kuris į klausimą atsako.
    tip: Lietuvoje savivaldybės teikia nemokamą pirminę teisinę pagalbą – vienos valandos konsultaciją. Kreipkitės į savo savivaldybę.
    confirm: false
---
Pasirašyti to, ko nesuprantate, neverta. DI padeda suprasti greičiau, bet sprendžiate jūs.
