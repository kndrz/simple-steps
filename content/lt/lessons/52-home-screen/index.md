---
# Kasdienė pamoka: dažnai lankomos svetainės ženklas telefono pradžios ekrane. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „iPhone“ („iOS 26“, „Safari“): „Tap the More button, then tap Share“ (kortelių išdėstymas apačioje ar viršuje –
#   iškart bendrinimo mygtukas), „Scroll down and tap Add to Home Screen“, „Tap Add“
#   (https://support.apple.com/guide/iphone/iph42ab2f3a7/26/ios/26). Lietuviški žodžiai „Bendrinti“,
#   „Pridėti prie pagrindinio ekrano“, „Pridėti“ – iš svetainių aprašų (support.churchapps.org/lt, widget-club.com/lt),
#   ne iš „Apple“ šaltinio ir ne nuo ekrano: todėl unverified.
#   „Pridėti prie pradžios ekrano“ – Microsoft Learn LT (iOS 14+), mano.nnt.lt; „Atidaryti kaip internetinę programą“ (iOS 26 jungiklis
#   „Open as Web App“, įjungtas iš pradžių; ženklas tada atsiveria be „Safari“ juostos, su atskira atmintimi,
#   todėl pažanga nesimatytų: tip liepia jį išjungti).
# - „Samsung Internet“: trys brūkšniai apačioje dešinėje › „Add page to“ › „Home screen“ (Tom's Guide); lietuviški žodžiai spėti.
# - Be manifesto ženklas atveria puslapį, kuriame sukurtas; su manifestu (PR 184) – svetainės pradžią. 4 žingsnis tinka abiem
#   atvejais: „atsivers ši svetainė“, o grįžti – per „Pamokos“, kurias rodo abu puslapiai.
# - „Android“ („Chrome“): trys taškai viršuje dešinėje › „Pridėti prie pagrindinio ekrano“ › kartais „Sukurti nuorodą“
#   arba „Įdiegti“ › „Pridėti“ (support.churchapps.org/lt, widget-club.com/lt; vienas aprašas rašo „Įtraukti į
#   pagrindinį ekraną“ – tai 2 žingsnio tip). „Google“ lietuviško aprašo nerasta.
# - Praktika – pati ši svetainė (away: none 2–3 žingsniuose), ženklas atveria ją iš pradžios ekrano.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/homescreen/*.svg).
id: 52-home-screen
status: published
unverified: lietuviški meniu žodžiai paimti iš svetainių aprašų, ne nuo tikro ekrano
order: 277
group: device
reviewed: 2026-12-25
title: Svetainė pradžios ekrane
summary: Dažnai atidarote tą pačią svetainę? Pridėkite jos ženklą prie pradžios ekrano ir atversite ją vienu paspaudimu.
minutes: 3
recipe: how-to
level: everyday
teaches: [home-screen-shortcut]
skills: {home-screen-shortcut: Pridėti svetainės ženklą prie pradžios ekrano}
platforms: [android, iphone]
short:
  - Atidarykite svetainę, kurią lankote dažnai.
  - „Android“ telefone paspauskite tris taškus viršuje, tada **Pridėti prie pagrindinio ekrano** ir **Pridėti**.
  - „iPhone“ telefone apačioje paspauskite tris taškus, **Bendrinti**, tada **Pridėti prie pradžios ekrano** ir **Pridėti**.
  - Svetainę atversite paspaudę jos ženklą pradžios ekrane.
steps:
  - title: Kam to reikia
    kind: read
    text: 'Dažnai lankomą svetainę atversite vienu paspaudimu, kaip programėlę: paspaudę jos ženklą (1) pradžios ekrane. Išbandysite su šia svetaine telefone.'
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'Telefono pradžios ekranas su programėlių ženklais. 1 – apačioje apibrėžtas naujas ženklas. Dešinėje jis padidintas.'
  - title: Atidarykite meniu
    kind: do
    only: [android]
    away: none
    text: Šiame puslapyje paspauskite tris taškus viršuje dešinėje (1), tada **Pridėti prie pagrindinio ekrano** (2).
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: 'Du „Android“ telefonai su svetaine. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – atsivėrusiame meniu apibrėžta eilutė su telefonu ir pliusu.'
      marked: [Pridėti prie pagrindinio ekrano]
    tip: Viršuje trijų taškų nėra, o apačioje dešinėje – trys brūkšniai? Paspauskite juos, tada „Pridėti puslapį prie“ ir „Pradžios ekranas“.
  - title: Atidarykite meniu
    kind: do
    only: [iphone]
    away: none
    text: „Safari“ apačioje paspauskite tris taškus (1), tada **Bendrinti** (2).
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Du „iPhone“ telefonai su svetaine. 1 – apačioje dešinėje apibrėžti trys taškai. 2 – atsivėrusiame meniu apibrėžta eilutė su kvadratu ir rodykle aukštyn.'
      marked: [Bendrinti]
    tip: Trijų taškų nėra? Paspauskite kvadratą su rodykle aukštyn – tai bendrinimo mygtukas. „iPad“ jis viršuje dešinėje.
  - title: Pridėkite ženklą
    kind: do
    only: [android]
    away: none
    text: Jei telefonas paklaus, pasirinkite „Sukurti nuorodą“. Tada paspauskite **Pridėti** (1), o jei paklaus dar kartą – vėl „Pridėti“.
    image:
      src: media/shared/homescreen/add-android.svg
      alt: '„Android“ telefone langelis su svetainės ženklu ir pavadinimu. 1 – apačioje dešinėje apibrėžtas mygtukas. Dešinėje jis padidintas.'
      marked: [Pridėti]
    tip: Pavadinimas per ilgas? Prieš spausdami „Pridėti“, parašykite trumpesnį.
  - title: Pridėkite ženklą
    kind: do
    only: [iphone]
    away: none
    text: Slinkite žemyn ir paspauskite **Pridėti prie pradžios ekrano** (1). Tada viršuje dešinėje paspauskite **Pridėti** (2).
    image:
      src: media/shared/homescreen/add-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – bendrinimo sąraše apibrėžta eilutė su kvadratu ir pliusu. 2 – kitame lange viršuje dešinėje apibrėžtas mygtukas.'
      marked: [Pridėti prie pradžios ekrano, Pridėti]
    tip: 'Tokios eilutės nėra? Sąrašo apačioje paspauskite „Redaguoti veiksmus“ ir ją pridėkite. Matote jungiklį „Atidaryti kaip internetinę programą“? Išjunkite jį: svetainė atsivers „Safari“, su jūsų pažanga.'
  - title: Atverkite iš ženklo
    kind: do
    away: true
    text: |
      Grįžkite į pradžios ekraną ir raskite naują ženklą su svetainės pavadinimu (1).

      Paspauskite jį: atsivers ši svetainė. Atsivėrė? Pavyko.

      Kad grįžtumėte į šią pamoką, viršuje paspauskite „Pamokos“ ir vėl ją atverkite.
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'Telefono pradžios ekranas su programėlių ženklais. 1 – apačioje apibrėžtas naujas ženklas. Dešinėje jis padidintas.'
    tip: Ženklo nerandate? Perbraukite pradžios ekraną į kairę iki paskutinio puslapio.
  - title: Dabar – jūsų svetainė
    kind: do
    only: [android]
    away: true
    text: 'Atidarykite svetainę, kurią lankote dažnai, pavyzdžiui, registracijos pas gydytoją svetainę. Darykite tą patį: trys taškai (1), tada **Pridėti prie pagrindinio ekrano** (2).'
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: 'Du „Android“ telefonai su svetaine. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – atsivėrusiame meniu apibrėžta eilutė su telefonu ir pliusu.'
      marked: [Pridėti prie pagrindinio ekrano]
    warning: Banko svetainės ženklo nekurkite iš nuorodos žinutėje. Bankui naudokite jo programėlę.
  - title: Dabar – jūsų svetainė
    kind: do
    only: [iphone]
    away: true
    text: 'Atidarykite svetainę, kurią lankote dažnai, pavyzdžiui, registracijos pas gydytoją svetainę. Darykite tą patį: trys taškai (1), **Bendrinti** (2), tada **Pridėti prie pradžios ekrano**.'
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Du „iPhone“ telefonai su svetaine. 1 – apačioje dešinėje apibrėžti trys taškai. 2 – atsivėrusiame meniu apibrėžta eilutė su kvadratu ir rodykle aukštyn.'
      marked: [Bendrinti]
      unmarked: {Pridėti prie pradžios ekrano: later}
    warning: Banko svetainės ženklo nekurkite iš nuorodos žinutėje. Bankui naudokite jo programėlę.
---
Ženklas – tik nuoroda. Nebereikia? Palaikykite ant jo pirštą ir pašalinkite: svetainei nieko nenutiks.
