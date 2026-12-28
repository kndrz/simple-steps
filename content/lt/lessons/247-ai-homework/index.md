---
# DI pamoka (klausti): vaiko namų darbai – DI paaiškina po žingsnį ir klausia, o atsakymą randa pats vaikas. Ne mokinio tekstas.
# Kodėl ši pamoka: tėvai dažnai nebeprisimena, kaip spręsti, o paprašytas DI tiesiog parašo atsakymą.
#   Prašymas „Neduok atsakymo, paaiškink po vieną žingsnį ir paklausk“ veikia bet kuriame pokalbių DI. Kaimynės: 05
#   (pirmas klausimas DI), 28 (DI apie tai, kas ekrane), 244 (DI klausia po vieną klausimą).
# Svarbiausia: DI gali suklysti skaičiuodamas, todėl atsakymą tikrina vadovėlis ar mokytojas. Vaiko vardo ir mokyklos DI nereikia.
# Pavyzdys: 25 % nuolaida – 6 klasės procentai, atsakymas 60 eurų (DI jo neturi pasakyti).
# Mokyklos faktai patikrinti 2026-12-28 (matematikos bendroji programa, įsakymas V-1269 su 2026-09-01 pakeitimais):
# - trupmenos su skirtingais vardikliais – 5 klasė (28.1.2.2 p.); uždaviniai apie nuolaidas – 6 klasė (29.1.3 p.:
#   „procento sąvoką taikyti, sprendžiant uždavinius apie pirkimą, pardavimą, nuolaidas“), todėl pavyzdyje – šeštokas,
#   ne septintokas (https://emokykla.lt/upload/files/2026/08/31/bendrosios-programos-pakeitimu-gidas-matematika.pdf,
#   https://smsm.lrv.lt/public/canonical/1787750995/7983/BP%20keitimai%202026.pdf);
# - stačiakampio plotas – 4 klasė („apskaičiuoti … stačiakampio arba dviejų stačiakampių junginio plotą“,
#   https://www.nsa.smm.lt/wp-content/uploads/2023/12/4-kl.-matematikos-NMPP-turinio-aspektai.pdf).
# - „ChatGPT“ galima naudotis nuo 13 metų, iki 18 – su tėvų leidimu (https://openai.com/policies/eu-terms-of-use/,
#   atnaujinta 2026-01-16): pamokoje rašo ir siunčia suaugęs žmogus, vaikas tik atsako.
# - „ChatGPT“ turi mokymosi režimą („Study and learn“), bet tik prisijungus
#   (https://openai.com/index/chatgpt-study-mode/, 2026-12-19 kopija); pamoka jo nemini, nes jos prašymas veikia ir
#   be paskyros.
# Paveikslėliai – esami „ChatGPT“ piešiniai (media/shared/chatgpt/), kaip 244 ir 245 pamokose.
id: 247-ai-homework
status: published
unverified: "šių prašymų „ChatGPT“ niekas nesiuntė: tikrame ekrane nematyta, ar DI tikrai nepasako atsakymo ir klausia po vieną žingsnį"
order: 516
group: life
reviewed: 2026-12-27
title: DI padės vaikui suprasti namų darbus
summary: Vaikas užstrigo prie užduoties, o jūs neprisimenate, kaip ją spręsti? Paprašykite DI paaiškinti žingsnis po žingsnio, o atsakymą tegul randa pats vaikas.
minutes: 5
recipe: how-to
level: confident
ai-stage: ask
teaches: [ai-homework]
uses: [copy-paste, ask-ai]
skills: {ai-homework: Paprašyti DI paaiškinti namų darbus}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Žemiau paspauskite **Atidaryti chatgpt.com**. Paskyros dažniausiai nereikia.
  - 'Parašykite: „Neduok atsakymo. Paaiškink po vieną žingsnį ir paklausk vaiko, kas toliau.“ Pridėkite klasę ir užduotį.'
  - Skaitykite kartu. Atsako vaikas, o jūs jo atsakymą įrašote.
  - Atsakymą palyginkite su vadovėliu – DI gali suklysti.
  - Vaiko vardo ir mokyklos nerašykite.
open: https://chatgpt.com
steps:
  - title: 'Pažiūrėkite: trupmenos penktokui'
    kind: read
    text: Šį pokalbį sugalvojome mes, DI gali atsakyti kitaip. DI nepasako atsakymo, o klausia, kad vaikas pagalvotų pats.
    example:
      app: Mūsų sugalvotas pavyzdys
      turns:
        - me: Vaikas mokosi 5 klasėje. Kiek bus 1/2 + 1/4? Neduok atsakymo, paaiškink.
        - ai: Trupmenas lengviau sudėti, kai vardikliai vienodi. Kiek ketvirtadalių telpa į pusę?
        - me: Du.
        - ai: Taip. Vadinasi, 1/2 = 2/4. Kiek bus 2/4 + 1/4?
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ paaiškins šeštoko užduotį apie nuolaidą.
    there: Ten palaikykite pirštą ant laukelio, paspauskite **Įklijuoti**, tada rodyklę.
    prompt: Padėk mano vaikui suprasti užduotį. Vaikas mokosi 6 klasėje. Užduotis – „Striukė kainavo 80 eurų, dabar ji 25 % pigesnė. Kiek ji kainuoja dabar?“ Neduok atsakymo. Paaiškink po vieną žingsnį ir po kiekvieno paklausk vaiko, kas toliau.
    image:
      src: media/shared/chatgpt/phone-paste.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pirštas laikomas ant teksto laukelio. Dešinėje padidinta: mažame tamsiame meniu virš piršto apibrėžtas pirmasis pasirinkimas – įklijuoti.'
      marked: [Įklijuoti]
    tip: Meniu neatsirado? Paspauskite laukelį vieną kartą, tada vėl palaikykite pirštą. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Išbandykite mūsų pavyzdį
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ paaiškins šeštoko užduotį apie nuolaidą.
    there: Spustelėkite laukelį. Laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V, tada Enter.
    prompt: Padėk mano vaikui suprasti užduotį. Vaikas mokosi 6 klasėje. Užduotis – „Striukė kainavo 80 eurų, dabar ji 25 % pigesnė. Kiek ji kainuoja dabar?“ Neduok atsakymo. Paaiškink po vieną žingsnį ir po kiekvieno paklausk vaiko, kas toliau.
    image:
      src: media/shared/chatgpt/type.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Padidėjusiame teksto laukelyje – kelios teksto eilutės, laukelis apibrėžtas.'
    tip: Nieko neatsirado? Pirmiausia paspauskite **1. Kopijuoti**, tada vėl spustelėkite laukelį ir įklijuokite. Prašoma prisijungti? Užteks nemokamos paskyros.
  - title: Tegul atsako vaikas
    kind: do
    only: [android, iphone]
    text: |
      Perskaitykite DI klausimą kartu su vaiku. Vaiko atsakymą parašykite laukelyje (1) ir paspauskite rodyklę (2). DI pasakys, ar teisingai, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Pokalbis trumpomis eilutėmis. Dešinėje padidinta: 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI vis tiek parašė atsakymą? Parašykite „Neduok atsakymo, duok tik užuominą“. Vaikas nesupranta? Parašykite „Paaiškink paprasčiau“.
  - title: Tegul atsako vaikas
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Perskaitykite DI klausimą kartu su vaiku. Vaiko atsakymą parašykite laukelyje (1) ir paspauskite rodyklę (2). DI pasakys, ar teisingai, ir užduos kitą klausimą.
    image:
      src: media/shared/chatgpt/lang-reply-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Pokalbis trumpomis eilutėmis. 1 – laukelyje įrašytas trumpas atsakymas, 2 – apvalus mygtukas su rodykle.'
    tip: DI vis tiek parašė atsakymą? Parašykite „Neduok atsakymo, duok tik užuominą“. Vaikas nesupranta? Parašykite „Paaiškink paprasčiau“.
  - title: Dabar – vaiko užduotis
    kind: do
    only: [android, iphone]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite klasę ir užduotį iš vadovėlio. Vaiko vardo ir mokyklos nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite klasę ir užduotį ir paspauskite rodyklę.
    prompt: 'Padėk mano vaikui suprasti užduotį. Neduok atsakymo. Paaiškink po vieną žingsnį ir po kiekvieno paklausk vaiko, kas toliau. Klasė ir užduotis:'
    image:
      src: media/shared/chatgpt/lang-own-phone.svg
      alt: '„ChatGPT“ telefone, viršuje – chatgpt.com. Dešinėje laukelis padidintas: viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „4 klasė. Kaip apskaičiuoti stačiakampio plotą?“ Užduotis ilga? Perrašykite tik tą dalį, kurios vaikas nesupranta.'
  - title: Dabar – vaiko užduotis
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Parašykite klasę ir užduotį iš vadovėlio. Vaiko vardo ir mokyklos nerašykite.
    there: Ten įklijuokite prašymą, po juo parašykite klasę ir užduotį ir paspauskite Enter.
    prompt: 'Padėk mano vaikui suprasti užduotį. Neduok atsakymo. Paaiškink po vieną žingsnį ir po kiekvieno paklausk vaiko, kas toliau. Klasė ir užduotis:'
    image:
      src: media/shared/chatgpt/lang-own-computer.svg
      alt: '„ChatGPT“ puslapis, adreso eilutėje – chatgpt.com. Teksto laukelyje viršuje pilkos prašymo eilutės, po jomis apibrėžta jūsų parašyta eilutė.'
    tip: 'Pavyzdžiui: „4 klasė. Kaip apskaičiuoti stačiakampio plotą?“ Užduotis ilga? Perrašykite tik tą dalį, kurios vaikas nesupranta.'
---
DI gali suklysti, ypač skaičiuodamas. Atsakymą palyginkite su atsakymais vadovėlio gale. Nesutampa? Paklauskite mokytojo.

Tegul atsakymus į sąsiuvinį rašo pats vaikas – taip jis išmoks, o mokytojas matys jo darbą. Pirmą kartą kalbatės su DI? Pradėkite nuo pamokos [„Pirmasis klausimas dirbtiniam intelektui“](lesson:05-first-ai-question).
