---
# Interneto pamoka: svetainės langas apie slapukus – ką spausti, kad reklama jūsų nesektų. Ne mokinio tekstas.
# Kodėl ši pamoka: beveik kiekviena svetainė pirmiausia parodo langą apie slapukus. Žmonės nežino, kad gali atsisakyti,
# spaudžia „Sutinku su visais“, ir reklama juos seka po visą internetą. Atsisakyti užtenka dviejų paspaudimų.
# 130 pamoka (ištrinti istoriją ir slapukus) ir 89 (privatus langas) – šalia.
# Faktai (skaityta 2026-12-27):
# - Slapukas – „nedidelė teksto rinkmena“, įrašoma jūsų įrenginyje; be kai kurių svetainė neveiktų („jūsų sutikimo juos
#   naudoti nereikia“), analitinius „naudotojai gali atmesti“; visus slapukus galima pašalinti išvalius naršyklės
#   istoriją (ES svetainė, https://european-union.europa.eu/cookies_lt).
# - EDPB slapukų juostų darbo grupės ataskaita (2023-01-18, 8 ir 34 p.,
#   https://www.edpb.europa.eu/system/files/2023-01/edpb_20230118_report_cookie_banner_taskforce_en.pdf): dauguma
#   priežiūros institucijų laiko pažeidimu, kai nė viename lango lygmenyje nėra galimybės atsisakyti; sutikimą atšaukti
#   turi būti taip pat lengva, kaip jį duoti (BDAR 7 str. 3 d.).
# - Tikri mygtukų žodžiai skiriasi: „Atmesti nebūtinus“ (chatgpt.com), „Atmesti“ (forumcinemas.lt), „Atmesti viską“
#   (google.com) – locales/lt.json › meta.cookieWindows. Todėl 3 žingsnis vardija kelis.
# - Mygtukas atsisakyti dažnai mažiau ryškus nei „Sutinku“, todėl paveikslėlis jį rodo baltą su rėmeliu.
# - Būtinų slapukų išjungti negalima (jungiklis pilkas, užrakintas); kiti nustatymuose kartais jau įjungti, todėl
#   4 žingsnis prašo įjungtus išjungti, o paveikslėlis rodo jungiklius tokius, kokius žmogus randa.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms ir visiems įrenginiams (media/shared/cookies/): naršyklės
# langas su svetaine ir slapukų langu apačioje – mėlynas sutikimo mygtukas, baltas atsisakymo mygtukas mėlynu rėmeliu ir
# pabraukta nustatymų nuoroda; tas pats puslapis be lango; nustatymų langas su keturiais jungikliais (pirmas – įjungtas
# ir užrakintas, antras išjungtas, du įjungti) ir mėlynu išsaugojimo mygtuku.
id: 257-cookie-window
status: published
order: 526
group: internet
reviewed: 2026-12-27
title: Svetainė klausia apie slapukus? Ką spausti
summary: Beveik kiekviena svetainė pirmiausia rodo langą apie slapukus. Galite atsisakyti – svetainė veiks, o reklamos įmonės jūsų sekti negalės.
minutes: 3
recipe: how-to
level: everyday
teaches: [cookie-window]
skills: {cookie-window: Atsisakyti nebūtinų slapukų svetainėje}
platforms: [android, iphone, windows, mac, chromebook]
country:
  step 2 tip: the rule on taking consent back (in the EU, GDPR art. 7(3))
short:
  - Svetainė pirmiausia rodo langą apie slapukus? Galite sutikti, bet galite ir atsisakyti. Svetainė dažniausiai veiks lygiai taip pat.
  - Ieškokite mygtuko **Atmesti viską**, **Atmesti** ar **Tik būtini**.
  - Tokio mygtuko nėra? Paspauskite **Nustatymai**, išjunkite įjungtus jungiklius ir paspauskite **Išsaugoti**.
  - Sutikę su visais, leidžiate svetainei ir reklamos įmonėms sekti, ką žiūrite.
steps:
  - title: Langas apie slapukus
    kind: read
    text: Slapukai – maži failai, kuriuos svetainė įrašo jūsų įrenginyje. Vieni būtini, kad svetainė veiktų, pavyzdžiui, kad prekės liktų krepšelyje. Kiti skaičiuoja jūsų apsilankymus ir rodo reklamą, kuri jus seka.
    example:
      got:
        from: Svetainės langas
        text: 'Naudojame slapukus, kad svetainė veiktų ir galėtume rodyti jums skirtą reklamą. Sutinku su visais · Atmesti viską · Nustatymai'
  - title: Trys mygtukai
    kind: spot
    text: Žodžiai skiriasi, bet mygtukai būna trijų rūšių. **Sutinku su visais** (1) leidžia svetainei ir reklamos įmonėms jus sekti. **Atmesti viską** (2) palieka tik būtinus slapukus. **Nustatymai** (3) leidžia rinktis patiems.
    image:
      src: media/shared/cookies/window.svg
      alt: 'Svetainė, apačioje – langas apie slapukus. 1 – apibrėžtas mėlynas mygtukas. 2 – apibrėžtas baltas mygtukas mėlynu rėmeliu. 3 – apibrėžta pabraukta nuoroda dešinėje.'
    tip: Lietuvoje, kaip ir visoje ES, sutikimą atšaukti turi būti taip pat lengva, kaip jį duoti.
  - title: Atsisakykite
    kind: do
    away: browser
    text: Naujame skirtuke atidarykite naujienų ar parduotuvės svetainę. Lange apie slapukus paspauskite **Atmesti viską** (1), **Atmesti** ar **Tik būtini**. Langas dings, o svetainė veiks.
    image:
      src: media/shared/cookies/reject.svg
      alt: 'Dvi svetainės. 1 – kairėje, lange apie slapukus, apibrėžtas baltas mygtukas mėlynu rėmeliu. Dešinėje – ta pati svetainė be lango.'
      marked: [Atmesti viską, Atmesti, Tik būtini]
    tip: Langas nepasirodė? Ši svetainė jūsų pasirinkimą jau atsimena arba apie slapukus neklausia. Atidarykite kitą svetainę.
  - title: Atsisakymo mygtuko nėra?
    kind: do
    away: browser
    text: Paspauskite **Nustatymai** (1). Įjungtus jungiklius išjunkite (2). Tada paspauskite **Išsaugoti** (3).
    image:
      src: media/shared/cookies/settings.svg
      alt: 'Dvi svetainės. 1 – kairėje, lange apie slapukus, apibrėžta pabraukta nuoroda. Dešinėje – nustatymų langas: 2 – apibrėžti du įjungti jungikliai, 3 – apibrėžtas platus mėlynas mygtukas apačioje.'
      marked: [Nustatymai, Išsaugoti]
    tip: Pirmojo jungiklio išjungti negalima – tai būtini slapukai, be jų svetainė neveiktų. Mygtukas gali vadintis ir „Patvirtinti pasirinkimą“.
---
Persigalvojote? Daugelio svetainių apačioje yra nuoroda apie slapukus – per ją pasirinkimą galite pakeisti. Arba išvalykite naršyklės slapukus ([130 pamoka](lesson:130-delete-history)) – kitą kartą svetainė vėl paklaus.
