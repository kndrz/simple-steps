---
# Saugumo pamoka: „iPhone“ programėlė klausia, ar leisti jai sekti jūsų veiklą kitose programėlėse ir svetainėse –
#   paprašyti nesekti ir išjungti tokius klausimus nustatymuose. Ne mokinio tekstas.
# Kodėl ši pamoka: beveik kiekviena nauja programėlė klausia to paties, ir žmonės spaudžia bet kurį mygtuką, kad
#   klausimas greičiau dingtų. Kaimynės: 324 (asmeninė reklama), 156 (programėlių leidimai), 88 (svetainių pranešimai).
# Faktai (skaityta 2026-12-28):
# - „Apple“ lt vadovas („iPhone“ programų sekimo leidimų valdymas, iph4f4cbd242): „visos programos pirmiausia turi
#   paprašyti jūsų leidimo, kad galėtų jus sekti“; „Nustatymai“ > „Privatumas ir saugumas“ > „Sekimas“; kad jokia
#   programa neprašytų leidimo, ekrano viršuje išjungiamas „Leisti programoms teikti sekimo prašymą“; sąraše galima
#   įjungti ar išjungti kiekvienos programos leidimą.
# - Klausimo mygtukų lietuviškų vardų vadove nėra; angliškai – „Ask App Not to Track“ (viršuje) ir „Allow“. Todėl pamoka
#   mygtuką aprašo, o ne cituoja.
# - „App Store“ peržiūros gairės 3.2.2: programėlė negali reikalauti leisti sekti, kad ja būtų galima naudotis.
# Paveikslėliai – piešiniai be žodžių (media/shared/apptrack/).
id: 488-app-tracking
status: published
unverified: "klausimo mygtukų lietuviški vardai nepatikrinti, todėl mygtukas aprašytas"
order: 757
group: safe
reviewed: 2026-12-28
title: Programėlė klausia, ar galima sekti jūsų veiklą? Neleiskite
summary: Nauja programėlė nori sekti, ką veikiate kitose programėlėse ir svetainėse, – reklamai. Paprašykite nesekti, o nustatymuose galite išjungti ir pačius klausimus.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [app-tracking]
skills: {app-tracking: Neleisti programėlėms sekti jūsų veiklos kitur}
platforms: [iphone]
short:
  - Programėlė klausia, ar leisti jai sekti jūsų veiklą kitose programėlėse ir svetainėse? Tai reklamai.
  - Rinkitės viršutinį mygtuką – juo prašote nesekti. Programėlė veiks kaip veikusi.
  - Kad programėlės nebeklaustų, atidarykite programėlę „Nustatymai“ › „Privatumas ir saugumas“ › „Sekimas“ ir išjunkite viršutinį jungiklį.
steps:
  - title: Ką reiškia klausimas
    kind: read
    text: Programėlė klausia, ar gali sekti, ką veikiate kitose programėlėse ir svetainėse. Taip jai lengviau rodyti jums skirtą reklamą. Viršutiniu mygtuku (1) prašote jūsų nesekti.
    image:
      src: media/shared/apptrack/ask.svg
      alt: 'Telefonas su klausimu ant programėlės ekrano: paryškinta antraštė, trys eilutės, du mygtukai vienas po kito. 1 – apibrėžtas viršutinis mygtukas.'
  - title: Leisti ar ne
    kind: read
    text: Kad ir ką pasirinktumėte, programėlė veiks vienodai. Ką pasirinksite?
    compare:
      - text: Leisti sekti
        why: Programėlė ir jos partneriai matys, ką veikiate kitur, ir rodys tam pritaikytą reklamą.
        good: false
      - text: Paprašyti nesekti
        why: Tinka. Programėlė veiks kaip veikusi.
        good: true
  - title: Raskite sekimo nustatymus
    kind: do
    away: true
    text: Atidarykite programėlę „Nustatymai“ ir paspauskite **Privatumas ir saugumas** (1). Tada paspauskite **Sekimas** (2).
    image:
      src: media/shared/apptrack/settings.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su mėlynu delno ženklu. 2 – kitame sąraše apibrėžta antroji eilutė su oranžiniu ženklu.'
      marked: [Privatumas ir saugumas, Sekimas]
    tip: Neradote? Nustatymuose ieškokite pagal žodį „Sekimas“.
  - title: Išjunkite klausimus
    kind: do
    away: true
    text: Išjunkite jungiklį **Leisti programoms teikti sekimo prašymą** (1). Nuo šiol programėlės nebegalės klausti, ar jus sekti.
    image:
      src: media/shared/apptrack/switch.svg
      alt: 'Telefonas su sekimo nustatymais. 1 – viršuje apibrėžta eilutė su įjungtu jungikliu. Žemiau – programėlių sąrašas su jungikliais.'
      marked: [Leisti programoms teikti sekimo prašymą]
    tip: Kuriai nors programėlei jau leidote? Žemiau sąraše išjunkite jos jungiklį.
---
Reklama vis tiek seka iš paskos? [Išjunkite asmeninę reklamą](lesson:324-ad-settings). Kurios programėlės mato jūsų vietą, mikrofoną ar kamerą, rodo [programėlių leidimų pamoka](lesson:156-app-permissions).
