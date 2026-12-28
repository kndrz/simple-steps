---
# Pamoka: mokinys su DI pasiruošia vizitui pas gydytoją – trumpas raštelis ir trys klausimai. Ne mokinio tekstas.
# Kodėl ši pamoka: vizitas trumpas, jaudinantis pamirštama, ko norėta paklausti. Kaip užsiregistruoti, moko 32 pamoka.
# Šaltiniai (puslapiai atidaryti ir perskaityti 2026-12-26):
# - Ką užsirašyti: NHS „What to ask your doctor“ – „Write down your 2 or 3 most important questions“, „List or bring all your
#   medicines and pills – including vitamins and supplements“, „Write down details of your symptoms, including when they
#   started and what makes them better or worse“; tarp klausimų – „Is there anything I can do to help myself?“
#   (https://www.nhs.uk/nhs-services/gps/what-to-ask-your-doctor/, peržiūrėta 2023-01-12).
# - Lietuvoje: Klaipėdos universiteto ligoninės „Paciento atmintinė“ – „patartina susidaryti pagrindinių simptomų, sveikatos
#   problemų ar klausimų, kuriuos norėsite aptarti, sąrašą. Rekomenduojame juos užsirašyti“, „vartojamų vaistų sąrašą“,
#   „užduokite savo pasiruoštus klausimus pradėdamas nuo svarbiausių“, vizito „laikas yra ribotas“
#   (http://www.kul.lt/uploads/pdf/Pacient%c5%b3%20atmintin%c4%97s/Atmintin%c4%97%20pacientams.pdf).
#   Ministerijos ar ligonių kasų puslapio apie pasiruošimą vizitui neradome.
# - DI tam tinka, bet ligos nenustato: „OpenAI“ apie „Health in ChatGPT“ – „prepare questions for an appointment“, „is not
#   intended for diagnosis or treatment“, „For urgent symptoms or emergencies, seek immediate professional help“
#   (https://help.openai.com/en/articles/20001036-health-in-chatgpt). Ta funkcija – tik JAV, pamoka jos nenaudoja ir nemini.
# - DI klysta: „Output may not always be accurate“, juo negalima remtis vietoj specialisto
#   (https://openai.com/policies/eu-terms-of-use/).
# - Vaistai: „do not stop taking any prescribed medicine without first talking to your doctor“
#   (https://www.nhs.uk/tests-and-treatments/herbal-medicines-and-complementary-therapies/, peržiūrėta 2026-05-01).
# - 112: Bendrasis pagalbos centras – gresia pavojus gyvybei, sutriko širdies veikla ar kvėpavimas, ūmus skausmas
#   (https://112.lt/en/when-to-call-emergency-medical-service/).
# - Privatumas: „Please don't share any sensitive information in your conversations“, pokalbius gali peržiūrėti ir naudoti
#   modeliams mokyti (https://help.openai.com/en/articles/6783457-what-is-chatgpt). Todėl savo užrašai – be vardo, asmens
#   kodo, gimimo datos ir adreso, o apie sveikatą galima rašyti bendrai.
# - Be paskyros: „ChatGPT can be used without an account in supported countries, including in Europe and the UK“; kai kurių
#   gali paprašyti prisijungti (https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account).
# Žmogus su skaudančiu keliu ir atsakymas 1 žingsnyje – mūsų sugalvoti, ne DI atsakymas; žingsnis tai pasako. „ChatGPT“
#   nieko neklausėme. Keičiate užrašus – keiskite 1, 2 ir 3 žingsnius kartu.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms, media/shared/chatgpt/: doctor-answer-*.svg (raštelis ir trys
#   klausimai), doctor-own-*.svg (prašymas pilkas, savos eilutės apibrėžtos), doctor-paper-*.svg (trys klausimai lape).
#   2 žingsnio piešiniai – iš 5 pamokos.
id: 223-doctor-questions-ai
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI parašo raštelį ir tris klausimus, ar remiasi tik užrašais, nespėja ligos ir nepataria dėl vaistų"
order: 492
group: talk
reviewed: 2026-12-26
title: Pasiruoškite vizitui pas gydytoją su DI
summary: Iš kelių jūsų užrašų DI parašys trumpą raštelį gydytojui ir tris klausimus. Per vizitą nepamiršite, ko norėjote paklausti.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-doctor-questions]
uses: [copy-paste, ask-ai]
skills: {ai-doctor-questions: Pasiruošti vizitui pas gydytoją su DI}
platforms: [android, iphone, windows, mac, chromebook]
# Vienos šalies faktai: kitos šalies svetainė šias vietas perrašo (docs/LESSONS.md#country-facts).
country:
  short 5: pagalbos numeris, 112
  step 1 warning: pagalbos numeris, 112
short:
  - 'Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.'
  - 'Parašykite: „Iš mano užrašų parašyk trumpą raštelį gydytojui ir 3 svarbiausius klausimus. Nespėk, kokia tai liga.“'
  - 'Po prašymu įrašykite, kas vargina, nuo kada ir kokius vaistus vartojate – be vardo, asmens kodo, gimimo datos ir adreso.'
  - 'Tris klausimus perrašykite ant lapo. Vien todėl, kad taip parašė DI, vaistų nekeiskite ir nenustokite jų vartoti: tai sprendžia gydytojas.'
  - 'Staiga pasidarė bloga ar labai skauda? DI nerašykite, iškart skambinkite 112.'
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: užrašai virsta klausimais'
    kind: read
    text: 'Iš kelių paprastų užrašų DI parašo raštelį gydytojui ir tris klausimus.'
    warning: 'Staiga pasidarė bloga ar labai skauda? DI nerašykite, iškart skambinkite 112.'
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: |
            Lipant laiptais skauda dešinį kelį, jau tris savaites. Pailsėjus palengvėja. Kas rytą geriu vaistą nuo kraujospūdžio. Vasarą keliausiu, daug vaikščiosiu.
        - ai: |
            **Raštelis gydytojui**

            Tris savaites lipant laiptais skauda dešinį kelį. Pailsėjus palengvėja. Kas rytą geriu vaistą nuo kraujospūdžio.

            **Klausimai**

            - Dėl ko gali skaudėti kelį?
            - Kuo galiu sau padėti?
            - Ar vasarą galėsiu daug vaikščioti?
  - title: 'Išbandykite mūsų pavyzdį'
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Šie užrašai – sugalvoto žmogaus. „ChatGPT“ iš jų parašys raštelį ir klausimus.
    there: 'Ten palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Tada paspauskite rodyklę.'
    prompt: |
      Padėk pasiruošti vizitui pas gydytoją. Iš mano užrašų parašyk trumpą, aiškų raštelį gydytojui ir 3 svarbiausius klausimus. Remkis tik mano užrašais. Nespėk, kokia tai liga, ir nepatark dėl vaistų.
      Mano užrašai: „Lipant laiptais skauda dešinį kelį, jau tris savaites. Pailsėjus palengvėja. Kas rytą geriu vaistą nuo kraujospūdžio. Vasarą keliausiu, daug vaikščiosiu.“
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: 'Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.'
  - title: 'Išbandykite mūsų pavyzdį'
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Šie užrašai – sugalvoto žmogaus. „ChatGPT“ iš jų parašys raštelį ir klausimus.
    there: 'Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.'
    prompt: |
      Padėk pasiruošti vizitui pas gydytoją. Iš mano užrašų parašyk trumpą, aiškų raštelį gydytojui ir 3 svarbiausius klausimus. Remkis tik mano užrašais. Nespėk, kokia tai liga, ir nepatark dėl vaistų.
      Mano užrašai: „Lipant laiptais skauda dešinį kelį, jau tris savaites. Pailsėjus palengvėja. Kas rytą geriu vaistą nuo kraujospūdžio. Vasarą keliausiu, daug vaikščiosiu.“
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: 'Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.'
  - title: 'Palyginkite su užrašais'
    kind: do
    only: [android, iphone]
    text: |
      Raštelyje (1) turi likti dešinys kelis, trys savaitės ir rytinis vaistas. Po juo – trys klausimai (2).

      DI gali suklysti. Ligą nustato ir vaistus skiria gydytojas. Vien todėl, kad taip parašė DI, vaistų nekeiskite ir nenustokite jų vartoti.
    image:
      src: media/shared/chatgpt/doctor-answer-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje atsakymas padidintas. 1 – apibrėžtas raštelis, 2 – po juo apibrėžtos trys eilutės su klaustukais.'
    tip: 'Raštelyje atsirado tai, ko užrašuose nebuvo? Tame pačiame pokalbyje parašykite „Remkis tik mano užrašais“. Per ilgas? Parašykite „Trumpiau“.'
  - title: 'Palyginkite su užrašais'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Raštelyje (1) turi likti dešinys kelis, trys savaitės ir rytinis vaistas. Po juo – trys klausimai (2).

      DI gali suklysti. Ligą nustato ir vaistus skiria gydytojas. Vien todėl, kad taip parašė DI, vaistų nekeiskite ir nenustokite jų vartoti.
    image:
      src: media/shared/chatgpt/doctor-answer-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. 1 – apibrėžtas raštelis, 2 – po juo apibrėžtos trys eilutės su klaustukais.'
    tip: 'Raštelyje atsirado tai, ko užrašuose nebuvo? Tame pačiame pokalbyje parašykite „Remkis tik mano užrašais“. Per ilgas? Parašykite „Trumpiau“.'
  - title: 'Dabar – jūsų užrašai'
    kind: do
    sensitive: true
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ nerašykite vardo, asmens kodo, gimimo datos ir adreso. Užtenka parašyti, kaip jaučiatės ir kokius vaistus vartojate.
    there: 'Ten įklijuokite prašymą, po juo parašykite savo užrašus ir paspauskite rodyklę.'
    prompt: |
      Padėk pasiruošti vizitui pas gydytoją. Iš mano užrašų parašyk trumpą, aiškų raštelį gydytojui ir 3 svarbiausius klausimus. Remkis tik mano užrašais. Nespėk, kokia tai liga, ir nepatark dėl vaistų.
      Mano užrašai (kas vargina, nuo kada, kokius vaistus vartoju):
    image:
      src: media/shared/chatgpt/doctor-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžtos trys jūsų parašytos eilutės.'
    tip: 'Pavyzdžiui: „Dvi savaites prastai miegu, vaistų nevartoju.“ Vizito neplanuojate? Praleiskite šį žingsnį.'
  - title: 'Dabar – jūsų užrašai'
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ nerašykite vardo, asmens kodo, gimimo datos ir adreso. Užtenka parašyti, kaip jaučiatės ir kokius vaistus vartojate.
    there: 'Ten įklijuokite prašymą, po juo parašykite savo užrašus ir paspauskite Enter.'
    prompt: |
      Padėk pasiruošti vizitui pas gydytoją. Iš mano užrašų parašyk trumpą, aiškų raštelį gydytojui ir 3 svarbiausius klausimus. Remkis tik mano užrašais. Nespėk, kokia tai liga, ir nepatark dėl vaistų.
      Mano užrašai (kas vargina, nuo kada, kokius vaistus vartoju):
    image:
      src: media/shared/chatgpt/doctor-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžtos trys jūsų parašytos eilutės.'
    tip: 'Pavyzdžiui: „Dvi savaites prastai miegu, vaistų nevartoju.“ Vizito neplanuojate? Praleiskite šį žingsnį.'
  - title: 'Tris klausimus užsirašykite'
    kind: do
    only: [android, iphone]
    text: |
      Ant lapo ar į telefono užrašus perrašykite ne daugiau kaip tris klausimus, svarbiausius jums. Galite įrašyti ir savo klausimą.

      Perrašykite ir raštelį. Jei jame kas nors ne taip, pataisykite. Per vizitą pradėkite nuo svarbiausio klausimo.
    image:
      src: media/shared/chatgpt/doctor-paper-phone.svg
      alt: 'Kairėje – „ChatGPT“ atsakymas telefone, viršuje – chatgpt.com. Dešinėje – popieriaus lapas ir rašiklis. Lape apibrėžti trys sunumeruoti klausimai.'
    tip: 'Vaistų pavadinimus perrašykite nuo pakuočių, o ne iš DI atsakymo. Įrašykite ir vitaminus bei papildus: gydytojui svarbu žinoti ir juos.'
  - title: 'Tris klausimus užsirašykite'
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Ant lapo ar į telefono užrašus perrašykite ne daugiau kaip tris klausimus, svarbiausius jums. Galite įrašyti ir savo klausimą.

      Perrašykite ir raštelį. Jei jame kas nors ne taip, pataisykite. Per vizitą pradėkite nuo svarbiausio klausimo.
    image:
      src: media/shared/chatgpt/doctor-paper-computer.svg
      alt: '„ChatGPT“ puslapis kompiuteryje, adreso eilutėje – chatgpt.com. Priekyje – popieriaus lapas ir rašiklis. Lape apibrėžti trys sunumeruoti klausimai.'
    tip: 'Vaistų pavadinimus perrašykite nuo pakuočių, o ne iš DI atsakymo. Įrašykite ir vitaminus bei papildus: gydytojui svarbu žinoti ir juos.'
---
Raštelis ir trys klausimai užrašyti, todėl per vizitą nereikės visko laikyti galvoje. DI padeda pasiruošti, o atsako gydytojas.

Dar neužsiregistravote pas gydytoją? Kaip tai padaryti, rodo pamoka [„Užsiregistruokite pas gydytoją internetu“](lesson:32-book-doctor).
