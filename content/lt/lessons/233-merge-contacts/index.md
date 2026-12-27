---
# Įrenginio pamoka: tas pats žmogus kontaktuose įrašytas du kartus – telefonas tokius randa ir sujungia į vieną
# kontaktą su visais numeriais. Ne mokinio tekstas. Kaimynės: 42 (numerio išsaugojimas), 218 (numerio pakeitimas),
# 209 (adresatai paskyroje), 63 (naujas telefonas).
# Kodėl ši pamoka: po naujo telefono, SIM kortelės importo ar antro išsaugoto numerio tas pats vardas sąraše
# kartojasi du ar tris kartus, ir skambinama senuoju numeriu. Trinant ranka lengva ištrinti ne tą.
# Faktai (skaityta 2026-12-27):
# - „Android“ („Google“ „Kontaktai“): „Viršuje dešinėje pasirinkite „Google“ paskyrą, kurioje yra pasikartojančių
#   kontaktų“, „Apačioje palieskite Pataisyti ir tvarkyti › Sujungti ir pataisyti“, „Palieskite Sujungti tikslias
#   kopijas. Jei nematote šios parinkties, nėra jokių kontaktų, kuriuos būtų galima sujungti“, vienam pasiūlymui –
#   „Sujungti“, visiems – „Sujungti viską“; „Negalite sujungti skirtingose „Google“ paskyrose išsaugotų kontaktų“
#   (https://support.google.com/contacts/answer/7078226?hl=lt&co=GENIE.Platform%3DAndroid).
# - Apatinis mygtukas programėlėje nuo 2024 m. vadinasi „Organize“, nebe „Fix & manage“
#   (https://9to5google.com/2024/04/22/google-contacts-organize/); lietuviškai – „Tvarkyti“: „Apačioje palieskite
#   Tvarkyti › Šiukšliadėžė“ (https://support.google.com/contacts/answer/7280886?hl=lt&co=GENIE.Platform%3DAndroid).
#   Sujungimo puslapyje dar likęs senasis „Pataisyti ir tvarkyti“, todėl jis – 2 žingsnio tip.
# - Atšaukimas „Android“: „Viršuje dešinėje palieskite profilio nuotrauką › Kontaktų nustatymai“, „Skiltyje
#   „Kontaktų redagavimas“ palieskite Anuliuoti pakeitimus“, „Pasirinkite laiką, į kurį norite sugrįžti“,
#   „Patvirtinti“; atšaukiami visi per pastarąsias 30 dienų daryti pakeitimai iš karto, o po pasirinkto laiko
#   pridėti kontaktai neberodomi (tas pats 7280886 puslapis).
# - „Samsung“ („Adresatai“): meniu piktograma › „Tvarkyti adresatus“
#   (https://www.samsung.com/lt/support/mobile-devices/kaip-perkelti-adresatus-is-arba-i-sim-kortele-samsung-telefone/,
#   atnaujinta 2026-05-04). Sujungimo eilutės lietuviško pavadinimo neradome: angliškai „Manage contacts“ arba
#   „Settings“, tada „Merge contacts“ arba „Merge duplicate contacts“, viršuje pasirenkama – pagal numerį, el. paštą
#   ar vardą, pažymima ir spaudžiama „Merge“ (https://www.samsung.com/us/support/answer/ANS00080368, 2026-11-13;
#   https://www.samsung.com/ru/support/mobile-devices/how-to-combine-duplicate-contacts/, 2026-05-14). Todėl
#   eilutė ir mygtukas tekste nusakyti, ne pavadinti, ir unverified:.
# - „iPhone“: sujungiami adresatai, kurių vardas ir pavardė sutampa; „Skiltyje „Mano kortelė“ bakstelėkite
#   „Peržiūrėti dublikatus““, tada atskiri adresatai arba „Sujungti visus“
#   (https://support.apple.com/lt-lt/guide/iphone/iph2ab28320d/ios). Žodžiai – applelocalization.com, iOS 26.7.1,
#   ContactsUI.framework: MY_CARD „Mano kortelė“, DUPLICATES_COUNT „Rasti %ld dublikatai“, DUPLICATES_FOUND_ACTION
#   „Peržiūrėti dublikatus“, MERGE_ALL_DUPLICATES „Sujungti visus“, MERGE „Sujungti“. Atšaukimo „Apple“ vadovas
#   nemini. Mygtuko „Sujungti visus“ vieta (lapo apačioje) – iš „iOS 16–18“ ekranų, vadove ji nenurodyta.
# - Numeriai išgalvoti (+000 600 …), kaip 101 ir 218 pamokose.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/mergecontact/): „Android“ kontaktų
# sąrašas su trimis mygtukais apačioje ir sąrašas su pirmąja eilute; kortelė su sueinančių linijų ženklu ir porų
# sąrašas su mėlynu mygtuku apačioje; „iPhone“ sąrašas su eilute po savo kortele ir lapas su mėlynu mygtuku;
# sujungtas kontaktas su dviem numeriais; klausimui – sąrašas, kuriame tas pats vardas du kartus (be žymų).
id: 233-merge-contacts
status: published
order: 502
group: device
reviewed: 2026-12-27
unverified: "„Samsung“ sujungimo eilutės ir mygtuko lietuviško pavadinimo neradome; „Google“ žodžių „Tvarkyti“, „Sujungti ir pataisyti“, „Sujungti tikslias kopijas“, „Sujungti viską“ ir „iPhone“ žodžių „Peržiūrėti dublikatus“, „Sujungti visus“ lietuviškame telefone niekas nematė"
title: Sujunkite pasikartojančius kontaktus
summary: Tas pats žmogus kontaktuose įrašytas du ar tris kartus? Telefonas tokius kontaktus suras ir sujungs į vieną – su visais numeriais.
minutes: 3
recipe: how-to
level: everyday
teaches: [merge-contacts]
uses: [save-contact]
skills: {merge-contacts: Sujungti pasikartojančius kontaktus}
platforms: [android, iphone]
short:
  - 'Pakeitus telefoną ar SIM kortelę, tas pats žmogus kontaktuose dažnai atsiranda du kartus. Netrinkite – sujunkite: liks vienas vardas ir visi numeriai.'
  - „Android“ telefone atidarykite programėlę **Kontaktai**. Paspauskite **Tvarkyti**, tada **Sujungti ir pataisyti**, **Sujungti tikslias kopijas** ir **Sujungti viską**.
  - „Samsung“ programėlėje **Adresatai** paspauskite meniu ženklą, tada **Tvarkyti adresatus** ir eilutę apie sujungimą.
  - „iPhone“ telefone atidarykite programėlę **Adresatai**. Po savo kortele paspauskite **Peržiūrėti dublikatus**, tada **Sujungti visus**.
  - Telefonas ieško vienodų vardų. Jei tą patį meistrą įrašėte ir kaip „Santechnikas“, ir kaip „Jonas“, jų gali nerasti.
steps:
  - title: Kam to reikia
    kind: read
    text: Pakeitus telefoną ar SIM kortelę, tas pats žmogus kontaktuose neretai atsiranda du kartus – su senuoju ir su naujuoju numeriu. Telefonas tokias poras randa pats ir sujungia į vieną kontaktą.
    compare:
      - text: Vieną iš dviejų kontaktų „Rasa“ ištrinti
        why: Galite ištrinti kaip tik tą, kuriame įrašytas naujasis numeris.
        good: false
      - text: Abu kontaktus „Rasa“ sujungti į vieną
        why: Lieka vienas vardas ir abu numeriai – niekas nedingsta.
        good: true
  - title: Raskite, kur sujungti
    kind: do
    only: [android]
    away: true
    text: Programėlėje „Kontaktai“ apačioje paspauskite **Tvarkyti** (1), tada **Sujungti ir pataisyti** (2). „Samsung“ programėlėje „Adresatai“ viršuje paspauskite meniu ženklą, tada „Tvarkyti adresatus“ ir eilutę apie sujungimą.
    image:
      src: media/shared/mergecontact/open-android.svg
      alt: 'Du „Android“ telefonai. 1 – kontaktų sąrašo apačioje apibrėžtas trečias, dešinysis mygtukas. 2 – atsidariusiame sąraše apibrėžta pirmoji eilutė su žvaigždute.'
      marked: [Tvarkyti, Sujungti ir pataisyti]
    tip: Vietoj „Tvarkyti“ matote „Pataisyti ir tvarkyti“? Tai tas pats mygtukas. Telefone yra kelios „Google“ paskyros? Viršuje dešinėje paspauskite savo nuotrauką ir pasirinkite tą, kurioje laikote kontaktus.
  - title: Raskite, kur sujungti
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę „Adresatai“. Sąrašo viršuje, po savo kortele, paspauskite **Peržiūrėti dublikatus** (1).
    image:
      src: media/shared/mergecontact/open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – adresatų sąrašo viršuje, po savo kortele, apibrėžta eilutė su mėlynu užrašu. Dešinėje – atsidaręs pasikartojančių adresatų sąrašas.'
      marked: [Peržiūrėti dublikatus]
    tip: Tokios eilutės nėra? Vadinasi, telefonas pasikartojančių adresatų nerado. Jis ieško tik tų, kurių vardas ir pavardė sutampa.
  - title: Sujunkite
    kind: do
    only: [android]
    away: true
    text: Paspauskite **Sujungti tikslias kopijas** (1) – matysite poras tuo pačiu vardu. Peržvelkite jas ir apačioje paspauskite **Sujungti viską** (2). „Samsung“ telefone pažymėkite pasikartojančius adresatus ir paspauskite sujungimo mygtuką.
    image:
      src: media/shared/mergecontact/merge-android.svg
      alt: 'Du „Android“ telefonai. 1 – apibrėžta pirmoji kortelė su dviejų į vieną sueinančių linijų ženklu. 2 – porų sąrašo apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Sujungti tikslias kopijas, Sujungti viską]
    tip: Eilutės „Sujungti tikslias kopijas“ nėra? Vadinasi, telefonas vienodų kontaktų nerado. Norite sujungti tik vieną porą? Paspauskite „Sujungti“ šalia jos.
  - title: Sujunkite
    kind: do
    only: [iphone]
    away: true
    text: Matysite vardus, kurie kartojasi. Peržvelkite juos ir paspauskite **Sujungti visus** (1).
    image:
      src: media/shared/mergecontact/merge-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – pasikartojančių adresatų sąrašo apačioje apibrėžtas mėlynas mygtukas. Dešinėje – adresatų sąrašas, kuriame vardai nebesikartoja.'
      marked: [Sujungti visus]
    tip: 'Abejojate dėl kurio nors vardo? Paspauskite jį: pamatysite, kas bus sujungta, ir galėsite sujungti tik tą vieną adresatą.'
  - title: Patikrinkite
    kind: do
    away: true
    text: Kontaktų sąraše paspauskite sujungto žmogaus vardą (1). Kontakte turi būti abu jo numeriai (2).
    image:
      src: media/shared/mergecontact/check.svg
      alt: 'Du telefonai. 1 – kontaktų sąraše apibrėžta antroji eilutė. 2 – atsidariusiame kontakte apibrėžti du numeriai: +000 600 11111 ir +000 600 22222.'
    tip: Vienas iš numerių nebeveikia? Ištrinkite jį iš kontakto. Kaip tai padaryti, rodo pamoka „Pakeiskite išsaugotą numerį“.
---
Nuo šiol vardas sąraše vienas, o atidarę kontaktą matysite visus to žmogaus numerius.

Sujungėte ne tuos? „Android“ programėlėje „Kontaktai“ viršuje dešinėje paspauskite savo nuotrauką, tada **Kontaktų nustatymai** ir **Anuliuoti pakeitimus**. Pasirinkite laiką prieš sujungimą – kontaktai vėl bus tokie, kokie buvo tada. „iPhone“ tokio mygtuko neturi, todėl ten prieš sujungdami peržvelkite vardus.
