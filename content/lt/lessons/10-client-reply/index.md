---
id: 10-client-reply
status: published
order: 10
group: work
title: Mandagus ir greitas atsakymas klientui
summary: Pikta, neaiški ar labai ilga kliento žinutė. DI paruošia atsakymą, jūs jį išsiunčiate.
minutes: 10
level: advanced
ai-stage: create
teaches: [ai-draft, copy-paste]
uses: [ask-ai]
# Facts checked 2026-12-14:
# - "Output may not always be accurate": https://openai.com/policies/eu-terms-of-use/
# - Chats may be used to improve the model unless the setting is switched off, so personal details stay out:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# Pictures of the AI app (steps 2-5) are wordless drawings of a generic AI app (public/media/shared/ai/).
# Real screenshots are an option: capture/manual/10-client-reply.md.
short:
  - Nukopijuokite kliento žinutę į DI. Vardus, telefono numerius ir adresus praleiskite.
  - 'Parašykite, ką norite atsakyti, kad ir visai paprastai: „Pasakyk, kad galiu atvažiuoti ketvirtadienį, ne anksčiau.“'
  - 'Paprašykite: „Parašyk mandagų, trumpą atsakymą.“ Per švelnu? Parašykite „griežčiau“.'
  - Prieš siųsdami perskaitykite. Atsakymas išeina jūsų vardu.
explain:
  image: media/shared/explain/interpreter.svg
  alt: Trys žmonės iš eilės. Pirmasis kalba dygliuotu kalbos burbulu. Pagalbininkas viduryje perduoda tą patį trečiajam lygiu burbulu su tvarkingomis eilutėmis.
  lines:
    - DI – tarsi vertėjas tarp jūsų ir kliento.
    - 'Pasakote taip, kaip sakytumėte dirbtuvėse: ketvirtadienį, ne anksčiau, kaina ta pati.'
    - Vertėjas tą patį pasako mandagiai. Ką sakyti, vis tiek sprendžiate jūs.
    - Vertėjas gali pridėti žodį, kurio nesakėte. Prieš siųsdami atsakymą perskaitykite.
steps:
  - title: Nukopijuokite kliento žinutę
    text: |
      Palaikykite pirštą ant kliento žinutės, kol atsiras meniu. Pasirinkite **Kopijuoti** arba dviejų lapelių ženklą.

      El. laiške pirštu pažymėkite tekstą ir taip pat pasirinkite **Kopijuoti**.
    image:
      src: media/shared/ai/copy-message.svg
      alt: Telefone – žinutė, ant kurios laikomas pirštas. Virš jos atsiradusiame meniu apibrėžtas kopijavimo ženklas – du lapeliai.
  - title: Įklijuokite ją į DI programėlę
    text: |
      Atsidarykite DI programėlę, pavyzdžiui, ChatGPT ([kaip tai padaryti](lesson:05-first-ai-question)).

      Palaikykite pirštą teksto laukelyje ir pasirinkite **Įklijuoti**.
    image:
      src: media/shared/ai/paste.svg
      alt: Telefonas, pirštas laikomas teksto laukelyje ekrano apačioje. Virš piršto atsiradusiame mažame meniu apibrėžtas įklijavimo pasirinkimas.
    warning: Prieš siųsdami ištrinkite iš žinutės vardus, telefono numerius ir adresus. Atsakymui parašyti DI jų nereikia.
  - title: Parašykite, ką norite atsakyti
    text: |
      Po kliento žinute parašykite savo atsakymą taip, kaip pasakytumėte kolegai. Gražinti nereikia.

      Pavyzdžiui: **Pasakyk, kad galiu atvažiuoti ketvirtadienį, ne anksčiau. Kaina nesikeičia.**
    image:
      src: media/shared/ai/chat-type.svg
      alt: DI programėlė, teksto laukelyje – dvi teksto dalys. Pirmoji – kliento žinutė, antroji – jūsų žodžiai. Visas laukelis apibrėžtas.
  - title: Paprašykite mandagaus atsakymo
    text: |
      Pridėkite: **Parašyk mandagų, trumpą atsakymą klientui.**

      Paspauskite siuntimo mygtuką – rodyklę šalia teksto laukelio.
    image:
      src: media/shared/ai/chat-send.svg
      alt: DI programėlė, teksto laukelyje parašytas tekstas. Laukelio dešinėje apibrėžtas apvalus siuntimo mygtukas su rodykle.
  - title: Pakeiskite toną
    text: |
      Atsakymas ne toks, kokio norėjote? Pasakykite tai vienu žodžiu ar sakiniu:

      **Griežčiau.**

      **Trumpiau.**

      **Paprasčiau, taip, kaip kalbu aš.**
    image:
      src: media/shared/ai/chat-shorter.svg
      alt: DI parašytas atsakymas. Po juo skaičiumi 1 pažymėtas trumpas prašymas, skaičiumi 2 – naujas, trumpesnis atsakymas.
  - title: Perskaitykite ir išsiųskite patys
    text: |
      Atsakymas išeis jūsų vardu. Patikrinkite datas, kainas ir pažadus. DI galėjo pridėti to, ko nesakėte.

      Po atsakymu paspauskite kopijavimo ženklą – du lapelius. Įklijuokite tekstą į žinutę klientui ir siųskite.
    image:
      src: media/shared/ai/read-send.svg
      alt: 'Du žingsniai: 1 – parašytas tekstas perskaitomas, 2 – siuntimo mygtukas su rodykle.'
    tip: Klientas labai piktas? Atsakymą paruoškite dabar, o išsiųskite po valandos, dar kartą perskaitę.
---
Ką atsakyti, nusprendžiate jūs. DI tik padeda tai pasakyti mandagiai ir trumpai.
