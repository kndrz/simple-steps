---
# Pamoka: svetainėje prašoma įrodyti, kad nesate robotas (tikras patikrinimas) – pažymėti langelį, prireikus pasirinkti
#   paveikslėlius; klavišų derinių ir įklijavimo tikras patikrinimas niekada neprašo. Ne mokinio tekstas.
# Kodėl ši pamoka: pildant formą, perkant bilietą ar prisijungiant prie paskyros atsiranda langelis ar paveikslėlių
#   užduotis. Pradedantieji sustoja, galvoja, kad kažkas negerai, arba sutrinka, kai paveikslėliai pasikeičia. Šalia –
#   167 (netikras patikrinimas, liepiantis spausti klavišus).
# Faktai (skaityta 2026-12-28):
# - „Google“ „How do I use reCAPTCHA?“ (https://support.google.com/recaptcha/answer/6081880): „Just click the
#   checkbox“; žalia varnelė reiškia, kad patikrinimą praėjote; jei reikia daugiau, išspręskite užduotį pagal
#   nurodymus ekrane.
# - Lietuviškai šis puslapis neišverstas, todėl langelio ir mygtukų žodžiai necituojami: pamoka juos apibūdina.
# - Tikras patikrinimas klavišų derinių ir įklijavimo neprašo – kaip 167 pamokoje.
# Paveikslėliai: nauji bežodžiai media/shared/captcha/box.svg, tick.svg, pictures.svg.
id: 481-captcha
status: published
order: 750
group: internet
reviewed: 2026-12-28
title: Reikia įrodyti, kad nesate robotas? Pažymėkite langelį
summary: Pildote formą ar perkate bilietą, o puslapyje prašoma įrodyti, kad nesate robotas? Tai įprastas patikrinimas. Pažymėkite langelį, o jei atsiras paveikslėlių, pasirinkite tuos, kurių prašoma.
minutes: 2
recipe: how-to
level: everyday
teaches: [captcha]
skills: {captcha: 'Įrodyti svetainei, kad nesate robotas'}
short:
  - Puslapyje prašoma įrodyti, kad nesate robotas? Tai įprastas patikrinimas, ne virusas.
  - Pažymėkite langelį – dažnai to užtenka.
  - Atsirado paveikslėlių? Paspauskite visus, kurių prašoma, tada mygtuką apačioje.
  - Paveikslėliai pasikeitė? Taip būna – rinkitės dar kartą.
  - Liepiama spausti klavišus ar ką nors įklijuoti? Tai sukčiai – uždarykite puslapį.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Pildote formą ar perkate bilietą, o puslapyje atsiranda langelis su užrašu, kad nesate robotas (1). Taip svetainė tikrina, ar formą pildo žmogus, o ne programa.
    image:
      src: media/shared/captcha/box.svg
      alt: 'Naršyklės langas su forma. Po laukeliais – kortelė su tuščiu langeliu ir teksto eilute. 1 – apibrėžta kortelė.'
  - title: Ką darote?
    kind: read
    text: |
      Pildote registracijos formą, o puslapyje prašoma įrodyti, kad nesate robotas. Ką darote?
    compare:
      - text: Uždarau puslapį – gal čia virusas
        why: Ne. Tai įprastas patikrinimas, jis jums nekenkia.
        good: false
      - text: Pažymiu langelį
        why: Tinka. Dažnai to ir užtenka.
        good: true
  - title: Pažymėkite langelį
    kind: do
    away: true
    text: Paspauskite tuščią langelį (1). Palaukite kelias sekundes – jame atsiras žalia varnelė (2). Patikrinimas baigtas, pildykite formą toliau.
    image:
      src: media/shared/captcha/tick.svg
      alt: 'Dvi vienodos kortelės, tarp jų rodyklė. 1 – kairėje apibrėžtas tuščias langelis. 2 – dešinėje apibrėžta žalia varnelė langelyje.'
    tip: Varnelė dingo, o langelis vėl tuščias? Pažymėkite jį dar kartą.
    warning: Liepiama spausti klavišus ar ką nors įklijuoti? Tai sukčiai – nieko nespauskite ir uždarykite puslapį.
  - title: Pasirinkite paveikslėlius
    kind: do
    away: true
    text: Kartais atsiranda paveikslėlių langas. Viršuje parašyta, ko ieškoti, pavyzdžiui, šviesoforų. Paspauskite kiekvieną tokį paveikslėlį (1), tada mygtuką apačioje (2).
    image:
      src: media/shared/captcha/pictures.svg
      alt: 'Devyni paveikslėliai po mėlyna juosta, keliuose – šviesoforai. Apačioje kairėje – apskrita rodyklė. 1 – apibrėžti paveikslėliai su šviesoforais. 2 – apibrėžtas mėlynas mygtukas apačioje dešinėje.'
    tip: Atsirado naujų paveikslėlių? Taip būna – rinkitės dar kartą. Jei sunku įžiūrėti, paspauskite apskritą rodyklę apačioje – gausite kitų.
---
Puslapyje liepiama spausti klavišus ar ką nors įklijuoti? Padės pamoka [„Puslapyje liepiama spausti klavišus, kad įrodytumėte, jog nesate robotas? Tai apgaulė“](lesson:167-fake-captcha).
