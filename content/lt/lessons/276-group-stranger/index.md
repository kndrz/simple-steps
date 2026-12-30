---
# Saugumo pamoka: nepažįstamasis įtraukė į „WhatsApp“ grupę – išeiti, pranešti ir leisti pridėti tik savo kontaktams.
#   Ne mokinio tekstas.
# Kodėl ši pamoka: investavimo ir „lengvo darbo“ sukčiai prideda žmones į grupes, kuriose nariai giriasi pelnu, o
#   „patarėja“ kviečia rašyti asmeniškai. Šalia – 260 (užduočių apgaulė), 30 (netikra reklama), 146 (nutildyti grupę).
# Faktai (skaityta 2026-12-27):
# - Kai jus į naują grupę prideda ne jūsų kontaktas, „WhatsApp“ parodo saugumo apžvalgą su informacija apie grupę ir
#   patarimais; iš grupės galima išeiti net neatidarius pokalbio; pranešimai nutildyti, kol nepažymite, kad liekate
#   (Meta, 2025-08-05, https://about.fb.com/news/2025/08/new-whatsapp-tools-tips-beat-messaging-scams/).
# - Kas gali pridėti: „Settings“ › „Privacy“ › „Groups“ – „Everyone“, „My Contacts“, „My Contacts Except…“; „Android“
#   telefone „Settings“ – po trimis taškais viršuje dešinėje; grupės informacijoje – „Report Group“ ir „Exit Group“
#   (Bitdefender, 2024-09-10, atnaujinta 2026-07-24).
# - Kas negali jūsų pridėti, gali tik atsiųsti asmeninį kvietimą pokalbyje; jį priimti galima per tris dienas
#   („WhatsApp“ tinklaraštis, https://blog.whatsapp.com/new-privacy-settings-for-groups).
# - Išeinant: „Exit group“ arba „Exit and delete for me“; apie išėjimą sužino tik administratoriai (bestforandroid.com,
#   2026).
# - faq.whatsapp.com iš čia nepasiekiama. Kelias iki nustatymų – kaip 259 pamokoje; „iPhone“ nustatymai nuo 2026 m.
#   pamažu keliasi į profilio nuotrauką apačioje dešinėje.
# Paveikslėliai – piešiniai be žodžių (media/shared/group/).
id: 276-group-stranger
status: published
unverified: "lietuviški „WhatsApp“ užrašai (Išeiti iš grupės, Pranešti apie grupę, Privatumas, Grupės, Mano kontaktai) tikrame telefone nematyti; eiga paimta iš „WhatsApp“ tinklaraščio ir straipsnių anglų kalba"
order: 545
group: safe
reviewed: 2026-12-27
title: Į grupę įtraukė nepažįstamasis? Išeikite ir užkirskite tam kelią
summary: Sukčiai prideda žmones į „WhatsApp“ grupes, kuriose siūlo „investicijas“ ar „lengvą darbą“. Išeikite iš tokios grupės ir leiskite jus pridėti tik savo kontaktams.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [group-privacy]
skills: {group-privacy: 'Išeiti iš nepažįstamojo grupės ir nustatyti, kas gali jus pridėti'}
uses: [spot-scam]
platforms: [android, iphone]
short:
  - Į „WhatsApp“ grupę jus pridėjo nepažįstamasis? Nieko nerašykite ir nespauskite nuorodų.
  - Paspauskite grupės pavadinimą viršuje, slinkite žemyn ir pasirinkite **Išeiti iš grupės**.
  - Grupėje siūlo uždarbį ar investicijas? Prieš išeidami paspauskite **Pranešti apie grupę**.
  - Nustatymuose paspauskite **Privatumas**, tada **Grupės** ir pasirinkite **Mano kontaktai**.
steps:
  - title: Grupė, į kurią nesiprašėte
    kind: read
    text: Jus pridėjo į grupę, apie kurią nieko nežinote. Nariai giriasi pelnu, o administratorius ragina kreiptis į „patarėją“. Taip dažnai prasideda investavimo ir darbo apgaulės.
    example:
      got:
        from: VIP investuotojų klubas
        text: Sveiki atvykę! Kasdien dalijamės patarimais, **pelnas – iki 30 % per savaitę**. **Parašykite mūsų patarėjai**, ji padės pradėti. **Vietų liko nedaug!**
  - title: Išeikite iš grupės
    kind: do
    away: true
    text: Atidarykite grupę ir paspauskite jos pavadinimą viršuje (1). Slinkite žemyn, paspauskite raudoną užrašą **Išeiti iš grupės** (2) ir patvirtinkite.
    image:
      src: media/shared/group/exit.svg
      alt: 'Du telefonai. 1 – grupės pokalbio viršuje apibrėžtas grupės pavadinimas. 2 – grupės informacijos apačioje apibrėžta raudona eilutė su išėjimo ženklu.'
      marked: [Išeiti iš grupės]
    tip: Grupėje siūlo uždarbį ar investicijas? Pirma paspauskite **Pranešti apie grupę** – „WhatsApp“ galės ją uždaryti.
  - title: Atidarykite privatumo nustatymus
    kind: do
    only: [android]
    away: true
    text: Pokalbių sąraše viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2) ir **Privatumas** (3).
    image:
      src: media/shared/group/settings-android.svg
      alt: 'Du telefonai. 1 – pokalbių sąrašo viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta paskutinė eilutė. 3 – nustatymuose apibrėžta eilutė su spynos ženklu.'
      marked: [Nustatymai, Privatumas]
  - title: Atidarykite privatumo nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Apačioje dešinėje paspauskite savo nuotrauką arba krumpliaratį (1), tada **Privatumas** (2).
    image:
      src: media/shared/group/settings-iphone.svg
      alt: 'Du telefonai. 1 – apatinėje juostoje dešinėje apibrėžta apvali nuotrauka. 2 – nustatymuose apibrėžta eilutė su pilku spynos ženklu.'
      marked: [Privatumas]
  - title: Leiskite pridėti tik savo kontaktams
    kind: do
    away: true
    text: Slinkite žemyn ir paspauskite **Grupės** (1). Pasirinkite **Mano kontaktai** (2) – nepažįstamieji jūsų į grupes nebepridės.
    image:
      src: media/shared/group/groups.svg
      alt: 'Du telefonai. 1 – privatumo sąraše apibrėžta penktoji eilutė. 2 – kitame ekrane iš trijų pasirinkimų apibrėžtas antrasis, jis pažymėtas.'
      marked: [Grupės, Mano kontaktai]
    tip: Nepažįstamasis tada galės tik pakviesti. Kvietimą gausite asmenine žinute ir patys nuspręsite, ar prisijungti. Jis galioja tris dienas.
---
Naujesnėje „WhatsApp“ versijoje tokia grupė iš pradžių nutildyta, o jums parodoma jos apžvalga. Iš grupės galite išeiti net neatidarę pokalbio. Apie jūsų išėjimą sužino tik grupės administratoriai.
