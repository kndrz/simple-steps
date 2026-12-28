---
# Pamoka: išjungti „YouTube“ automatinį paleidimą telefone ir kompiuteryje. Ne mokinio tekstas.
# Kodėl ši pamoka: pasibaigus vaizdo įrašui, „YouTube“ pats paleidžia kitą. Telefonas groja toliau, kai jau
#   nežiūrite: eikvojami mobilieji duomenys ir akumuliatorius, o vaikas žiūri vieną įrašą po kito. Šalia – 325
#   (ribotas režimas), 188 (vaizdo įrašas žingsnis po žingsnio), 136 (subtitrai).
# Faktai („YouTube“ pagalba „Automatinis vaizdo įrašų paleidimas“, https://support.google.com/youtube/answer/6327615?hl=lt,
#   skaityta 2026-12-28): telefone „Vaizdo įrašų leistuvės viršuje palieskite automatinio paleidimo jungiklį“,
#   kompiuteryje jungiklis – leistuvės apačioje; nustatymai skirtinguose įrenginiuose gali skirtis (telefone
#   įjungtas, kompiuteryje išjungtas); kai automatinis paleidimas įjungtas, kitą įrašą sustabdo **Atšaukti** įrašo
#   pabaigoje; 13–17 metų naudotojams jis iš pradžių išjungtas. Programėlės nustatymų kelias pagalboje aprašytas
#   painiai (per paieškos ženklą), todėl pamoka moko jungiklį leistuvėje.
# Kaip jungiklis atrodo (įjungus – trikampis dešinėje, išjungus – dvi juostelės kairėje), tikrame ekrane niekas
#   nematė – unverified.
# Paveikslėliai – piešiniai be žodžių (media/shared/autoplay/); paieška – iš 188 pamokos (howtovideo/search.svg), su jos alt.
id: 414-youtube-autoplay
status: published
unverified: "jungiklio tikrame ekrane niekas nematė: jo vieta paimta iš „YouTube“ pagalbos, išvaizda nubraižyta pagal aprašymą"
order: 683
group: life
reviewed: 2026-12-28
title: „YouTube“ pats paleidžia kitą vaizdo įrašą? Išjunkite automatinį paleidimą
summary: Pasibaigus vaizdo įrašui, „YouTube“ pats paleidžia kitą, paskui dar vieną. Vienas jungiklis tai sustabdo.
minutes: 2
recipe: how-to
level: everyday
teaches: [autoplay-off]
uses: [howto-video]
skills: {autoplay-off: Išjungti automatinį vaizdo įrašų paleidimą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Telefone vieną kartą paspauskite vaizdą, tada jo viršuje – jungiklį. Jis persijungs į kairę.
  - Kompiuteryje jungiklis yra vaizdo apačioje, dešinėje.
  - Išjungus jungiklį, pasibaigęs vaizdo įrašas sustos, o kitas nebeprasidės.
  - Telefone ir kompiuteryje jungiklis atskiras – išjunkite abiejuose.
steps:
  - title: Kodėl išjungti?
    kind: read
    text: Žiūrėjote receptą, o telefonas jau groja trečią vaizdo įrašą. Ką darote?
    compare:
      - text: Palieku – gal pasitaikys kas įdomaus
        why: Įrašai eina vienas po kito ir tada, kai nežiūrite. Eikvojami duomenys ir akumuliatorius.
        good: false
      - text: Išjungiu automatinį paleidimą
        why: Tinka. Vaizdo įrašas pasibaigs ir sustos.
        good: true
  - title: Atidarykite vaizdo įrašą
    kind: do
    open: {url: https://www.youtube.com, name: YouTube}
    text: Atidarykite „YouTube“ ir bet kurį vaizdo įrašą.
    there: Ten raskite vaizdo įrašą (1) ir jį atidarykite (2).
    image:
      src: media/shared/howtovideo/search.svg
      alt: '„YouTube“ telefone ir naršyklėje (youtube.com). 1 – telefone apibrėžtas didinamasis stiklas viršuje, kompiuteryje – paieškos laukelis. 2 – abiejuose apibrėžtas pirmasis vaizdo įrašas.'
    tip: Telefone įrašas atsidarė programėlėje „YouTube“? Tinka – jungiklis ten toje pačioje vietoje.
  - title: Išjunkite jungiklį
    kind: do
    only: [android, iphone]
    text: Vieną kartą paspauskite vaizdą, tada jo viršuje – jungiklį (1). Jis persijungs į kairę.
    image:
      src: media/shared/autoplay/phone.svg
      alt: 'Telefonas su „YouTube“ vaizdo įrašu. 1 – vaizdo viršuje apibrėžtas jungiklis. Dešinėje padidinta: jungiklis su trikampiu, rodyklė, tas pats jungiklis kairėje su dviem juostelėmis.'
    tip: Jungiklio nematyti? Mygtukai po kelių sekundžių dingsta – vėl vieną kartą paspauskite vaizdą.
  - title: Išjunkite jungiklį
    kind: do
    only: [windows, mac, chromebook]
    text: Užveskite pelės žymeklį ant vaizdo. Apačioje dešinėje spustelėkite jungiklį (1) – jis persijungs į kairę.
    image:
      src: media/shared/autoplay/computer.svg
      alt: 'Naršyklė su „YouTube“ vaizdo įrašu. 1 – vaizdo apačioje dešinėje apibrėžtas jungiklis. Žemiau padidinta: jungiklis su trikampiu, rodyklė, tas pats jungiklis kairėje su dviem juostelėmis.'
    tip: Įrašas baigiasi, o kitas tuoj prasidės? Spustelėkite **Atšaukti**.
---
Jungiklis telefone ir kompiuteryje atskiras, todėl išjunkite jį abiejuose.

Kaip paslėpti suaugusiesiems skirtus vaizdo įrašus, rodo pamoka [„Vaikas žiūri „YouTube“ vaizdo įrašus? Įjunkite ribotą režimą“](lesson:325-youtube-restricted).
