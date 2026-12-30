---
# Saugumo pamoka: „WhatsApp“ nutildo skambučius iš numerių, kurių nėra kontaktuose. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai skambina ir per „WhatsApp“, dažnai iš užsienio numerių, o paprastų skambučių filtras
# (192 pamoka) jų nesustabdo. Vienas jungiklis: telefonas tyli, skambutis lieka sąraše. 259 pamoka (PIN) ir 192 – šalia.
# Faktai (skaityta 2026-12-27):
# - „WhatsApp“ pagalba (https://faq.whatsapp.com/1238612517047244/, anglų k.): ⋮ › „Settings“ › „Privacy“ › „Calls“ ›
#   „Silence unknown callers“; nutildyti skambučiai neskamba, bet matosi skiltyje „Calls“ ir pranešimuose; paskambinus
#   ar parašius tokiam numeriui, jo skambučių nutildyti nebegalima – siūloma užblokuoti.
# - „WhatsApp“ tinklaraštis (2023-06): „These calls will not ring on your phone, but will be visible in your Call list“.
# - „iPhone“ nustatymai nuo 2026 m. pamažu keliasi į profilio nuotrauką apačioje dešinėje (kaip 166 ir 259 pamokose).
# - Lietuviški žodžiai „Privatumas“, „Skambučiai“: tikro lietuviško ekrano niekas nematė; jungiklio pavadinimo
#   pamoka nesako – ekrane jis vienintelis.
# Paveikslėliai – piešiniai be žodžių (media/shared/wacalls/): du skambučiai – nepažįstamo tyli, kontakto skamba; „Android“ meniu ir nustatymai, „iPhone“ skirtukas ir
# nustatymai (kaip 259 pamokoje, tik apibrėžta spynos eilutė), privatumo sąrašas ir jungiklis.
id: 292-whatsapp-silence
status: published
order: 561
group: safe
reviewed: 2026-12-27
unverified: "Eiga paimta iš „WhatsApp“ pagalbos anglų kalba; „Privatumas“ ir „Skambučiai“ tikrame telefone lietuviškai niekas nematė"
title: Nepažįstamieji skambina per „WhatsApp“? Nutildykite juos
summary: Sukčiai skambina ir per „WhatsApp“, dažnai iš užsienio numerių. Vienas jungiklis juos nutildys, o kontaktuose įrašyti žmonės skambins kaip visada.
minutes: 2
recipe: how-to
level: everyday
teaches: [whatsapp-silence]
skills: {whatsapp-silence: Nutildyti nepažįstamųjų skambučius per „WhatsApp“}
platforms: [android, iphone]
short:
  - „WhatsApp“ nustatymuose paspauskite **Privatumas**, tada **Skambučiai**.
  - Įjunkite jungiklį – skambučiai iš nepažįstamų numerių nebeskambės.
  - Jie liks skiltyje „Skambučiai“, tad svarbiam žmogui galėsite perskambinti.
  - „Android“ telefone nustatymus rasite paspaudę tris taškus viršuje. „iPhone“ telefone jie yra apačioje dešinėje.
steps:
  - title: Kas pasikeis
    kind: read
    text: Skambučiai iš numerių, kurių nėra jūsų kontaktuose, nebeskambės. Telefonas tylės, o skambutis liks „WhatsApp“ skiltyje „Skambučiai“. Kontaktuose įrašyti žmonės skambins kaip visada.
    image:
      src: media/shared/wacalls/idea.svg
      alt: 'Du telefonai, abiem skambina per „WhatsApp“. Kairėje – nepažįstamas numeris ir perbrauktas varpelis: telefonas tyli. Dešinėje – kontaktas ir skambantis varpelis.'
  - title: Atidarykite privatumo nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite „WhatsApp“. Viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2) ir **Privatumas** (3).
    image:
      src: media/shared/wacalls/settings-android.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta paskutinė eilutė. 3 – nustatymuose apibrėžta eilutė su spynos ženklu.'
      marked: [Nustatymai, Privatumas]
  - title: Atidarykite privatumo nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „WhatsApp“. Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį (1), tada **Privatumas** (2).
    image:
      src: media/shared/wacalls/settings-iphone.svg
      alt: 'Du telefonai. 1 – apatinėje juostoje dešinėje apibrėžta apvali nuotrauka. 2 – nustatymuose apibrėžta eilutė su pilku spynos ženklu.'
      marked: [Privatumas]
  - title: Įjunkite jungiklį
    kind: do
    away: true
    text: Paspauskite **Skambučiai** (1) ir įjunkite jungiklį (2). Nuo šiol skambučiai iš nepažįstamų numerių nebeskambės.
    image:
      src: media/shared/wacalls/turn-on.svg
      alt: 'Du telefonai. 1 – privatumo sąraše apibrėžta eilutė su ragelio ženklu. 2 – kitame ekrane, po perbraukto varpelio ženklu, apibrėžtas išjungtas jungiklis.'
      marked: [Skambučiai]
    tip: Nematote eilutės **Skambučiai**? Atnaujinkite „WhatsApp“. Kaip tai padaryti, rodo pamoka [„Atnaujinkite programėles“](lesson:227-update-apps).
---
Skambino poliklinikos registratūra ar kurjeris? Nutildytą skambutį rasite skiltyje „Skambučiai“ ir galėsite perskambinti.

Paskambinote ar parašėte tokiam numeriui? Jo skambučiai vėl skambės, todėl įkyrų nepažįstamąjį geriau užblokuokite. Paprastus skambučius iš šlamšto numerių atsijoja kitas jungiklis – kaip jį įjungti, rodo pamoka [„Tegul telefonas pats atsijoja šlamšto skambučius“](lesson:192-filter-spam-calls).
