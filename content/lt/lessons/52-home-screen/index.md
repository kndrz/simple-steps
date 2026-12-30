---
# Kasdienė pamoka: dažnai lankomos svetainės ženklas telefono pradžios ekrane. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-25:
# - „iPhone“ („iOS 27“, „Safari“, skaityta 2026-12-26): „Tap [the Page Menu button], then tap Share“ (kortelių
#   išdėstymas apačioje ar viršuje – „tap [the Share button]“), „Scroll down the list of options, then tap Add to Home
#   Screen“, „Tap Add“ (https://support.apple.com/guide/iphone/iph42ab2f3a7/27/ios/27). Juosta iš kairės: „Atgal“,
#   „Puslapio meniu“, paieškos laukas, „Įkelti iš naujo“, „Daugiau“. „iOS 26“ rašė „Tap the More button, then tap
#   Share“ (https://support.apple.com/guide/iphone/iph42ab2f3a7/26/ios/26): tai 3 žingsnio tip. Lietuviški žodžiai „Bendrinti“,
#   „Pridėti prie pagrindinio ekrano“, „Pridėti“ – iš svetainių aprašų (support.churchapps.org/lt, widget-club.com/lt),
#   ne iš „Apple“ šaltinio ir ne nuo ekrano. 2026-12-25 sutikrinta su „Apple“ „iPhone“ vadovu lietuviškai
#   (https://support.apple.com/lt-lt/guide/iphone/iph42ab2f3a7/ios): „Bendrinti“, „Įtraukti į pradžios ekraną“,
#   „Redaguoti veiksmus“, „Įtraukti“ – sutampa.
#   „Įtraukti į pradžios ekraną“, „Įtraukti“ ir „Atidaryti kaip internetinę programą“ – „Apple“ „iPhone“ vadovas lietuviškai, iOS 26 (jungiklis
#   „Open as Web App“, įjungtas iš pradžių; ženklas tada atsiveria be „Safari“ juostos, su atskira atmintimi,
#   todėl pažanga nesimatytų: tip liepia jį išjungti).
# - „Samsung Internet“: trys brūkšniai apačioje dešinėje › „Add page to“ › „Home screen“ (Tom's Guide); lietuviški žodžiai spėti.
# - Svetainės manifestas neturi start_url: ženklas atveria puslapį, kuriame sukurtas. 4 žingsnis tinka bet kuriuo atveju:
#   „atsivers ši svetainė“, o grįžti – per „Pamokos“.
# - „Android“ („Chrome“): trys taškai viršuje dešinėje › „Pridėti prie pagrindinio ekrano“ › kartais „Sukurti nuorodą“
#   arba „Įdiegti“ › „Pridėti“ (support.churchapps.org/lt, widget-club.com/lt; vienas aprašas rašo „Įtraukti į
#   pagrindinį ekraną“ – tai 2 žingsnio tip). „Google“ lietuviškas „Chrome“ aprašas (https://support.google.com/chrome/answer/9658361?hl=lt,
#   skaityta 2026-12-25) rašo „Daugiau“ › „Įdiegti ir sukurti šaukinį“ › „Įdiegti“: tai 2 žingsnio tip, o „Sukurti
#   nuorodą“ pakeista į „Sukurti šaukinį“ („shortcut“ – „šaukinys“ „Google“ vertime). „Pridėti prie pagrindinio
#   ekrano“ – vis dar iš svetainių aprašų, „Samsung Internet“ žodžiai spėti.
# - Praktika – pati ši svetainė (away: none 2–3 žingsniuose), ženklas atveria ją iš pradžios ekrano.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/homescreen/*.svg).
id: 52-home-screen
status: published
unverified: "„iPhone“ žodžiai sutikrinti su „Apple“ vadovu lietuviškai (2026-12-25); „Android“ eilutė „Pridėti prie pagrindinio ekrano“ paimta iš svetainių aprašų („Google“ aprašas rašo „Įdiegti ir sukurti šaukinį“ – tai tip), „Samsung Internet“ žodžiai spėti; nuo tikro ekrano niekas neperskaitė"
order: 277
group: device
reviewed: 2026-12-25
title: Svetainė pradžios ekrane
summary: Dažnai atidarote tą pačią svetainę? Pridėkite jos piktogramą prie pradžios ekrano ir atidarysite ją vienu paspaudimu.
minutes: 3
recipe: how-to
level: everyday
teaches: [home-screen-shortcut]
skills: {home-screen-shortcut: Pridėti svetainės piktogramą prie pradžios ekrano}
platforms: [android, iphone]
short:
  - Atidarykite svetainę, kurią lankote dažnai.
  - „Android“ telefone paspauskite tris taškus viršuje, tada **Pridėti prie pagrindinio ekrano** ir **Pridėti**.
  - „iPhone“ telefone apačioje paspauskite mažą ženklą adreso kairėje, **Bendrinti**, tada **Įtraukti į pradžios ekraną** ir **Įtraukti**.
  - Svetainę atidarysite paspaudę jos piktogramą pradžios ekrane.
steps:
  - title: Kam to reikia
    kind: read
    text: 'Dažnai lankomą svetainę atidarysite vienu paspaudimu, kaip programėlę: paspaudę jos piktogramą (1) pradžios ekrane. Pabandysite pridėti šią svetainę. Jei skaitote kompiuteryje, šią pamoką atsidarykite telefone.'
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'Telefono pradžios ekranas su programėlių piktogramomis. 1 – apačioje apibrėžta nauja piktograma. Dešinėje ji padidinta.'
  - title: Atidarykite meniu
    kind: do
    only: [android]
    away: none
    text: Šiame puslapyje paspauskite tris taškus viršuje dešinėje (1), tada **Pridėti prie pagrindinio ekrano** (2).
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: '„Android“ telefonas su svetaine ir atsidariusiu meniu. Dešinėje padidinta: 1 – viršuje dešinėje apibrėžti trys taškai, 2 – meniu apibrėžta eilutė su telefonu ir pliusu.'
      marked: [Pridėti prie pagrindinio ekrano]
    tip: Tokios eilutės nėra? Paspauskite „Įdiegti ir sukurti šaukinį“, tada „Įdiegti“. Viršuje trijų taškų nėra, o apačioje dešinėje – trys brūkšniai? Paspauskite juos, tada „Pridėti puslapį prie“ ir „Pradžios ekranas“.
  - title: Atidarykite meniu
    kind: do
    only: [iphone]
    away: none
    text: Naršyklės „Safari“ apačioje paspauskite mažą ženklą adreso kairėje (1), tada **Bendrinti** (2).
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Du „iPhone“ telefonai su svetaine. 1 – apačioje, adreso kairėje, mažas ženklas; virš jo jis padidintas ir apibrėžtas. 2 – atsidariusiame meniu apibrėžta eilutė su kvadratu ir rodykle aukštyn.'
      marked: [Bendrinti]
    tip: Meniu nėra eilutės „Bendrinti“? Paspauskite tris taškus adreso dešinėje, tada „Bendrinti“. Matote kvadratą su rodykle aukštyn? Tai bendrinimo mygtukas („iPad“ – viršuje dešinėje).
  - title: Pridėkite piktogramą
    kind: do
    only: [android]
    away: none
    text: Jei telefonas paklaus, pasirinkite „Sukurti šaukinį“. Tada paspauskite **Pridėti** (1), o jei paklaus dar kartą – vėl „Pridėti“.
    image:
      src: media/shared/homescreen/add-android.svg
      alt: '„Android“ telefone mažas langas su svetainės piktograma ir pavadinimu. 1 – apačioje dešinėje apibrėžtas mygtukas. Dešinėje jis padidintas.'
      marked: [Pridėti]
    tip: Pavadinimas per ilgas? Prieš spausdami „Pridėti“, parašykite trumpesnį.
  - title: Pridėkite piktogramą
    kind: do
    only: [iphone]
    away: none
    text: Slinkite žemyn ir paspauskite **Įtraukti į pradžios ekraną** (1). Matote jungiklį „Atidaryti kaip internetinę programą“? Išjunkite jį. Tada viršuje dešinėje paspauskite **Įtraukti** (2).
    image:
      src: media/shared/homescreen/add-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – bendrinimo sąraše apibrėžta eilutė su kvadratu ir pliusu. 2 – kitame lange viršuje dešinėje apibrėžtas mygtukas.'
      marked: [Įtraukti į pradžios ekraną, Įtraukti]
    tip: Tokios eilutės nėra? Sąrašo apačioje paspauskite „Redaguoti veiksmus“ ir ją pridėkite. Jungiklį išjungėte? Paspaudus piktogramą, svetainė atsidarys naršyklėje „Safari“, su jūsų pažanga.
  - title: Atidarykite svetainę iš pradžios ekrano
    kind: do
    away: true
    text: |
      Grįžkite į pradžios ekraną ir raskite naują piktogramą su svetainės pavadinimu (1).

      Paspauskite ją: atsidarys ši svetainė. Atsidarė? Pavyko.

      Norėdami grįžti į šią pamoką, viršuje paspauskite „Pamokos“ ir slinkite iki pamokos „Svetainė pradžios ekrane“.
    image:
      src: media/shared/homescreen/home-icon-phone.svg
      alt: 'Telefono pradžios ekranas su programėlių piktogramomis. 1 – apačioje apibrėžta nauja piktograma. Dešinėje ji padidinta.'
    tip: Piktogramos nerandate? Pradžios ekrane braukite į kairę iki paskutinio puslapio.
  - title: Dabar – jūsų svetainė
    kind: do
    only: [android]
    away: true
    text: 'Atidarykite dažnai lankomą svetainę, pavyzdžiui, registracijos pas gydytoją. Darykite tą patį: paspauskite tris taškus (1), tada **Pridėti prie pagrindinio ekrano** (2).'
    image:
      src: media/shared/homescreen/menu-android.svg
      alt: '„Android“ telefonas su svetaine ir atsidariusiu meniu. Dešinėje padidinta: 1 – viršuje dešinėje apibrėžti trys taškai, 2 – meniu apibrėžta eilutė su telefonu ir pliusu.'
      marked: [Pridėti prie pagrindinio ekrano]
    warning: Banko svetainės piktogramos nekurkite iš žinute gautos nuorodos. Prie banko prisijunkite per programėlę.
  - title: Dabar – jūsų svetainė
    kind: do
    only: [iphone]
    away: true
    text: 'Atidarykite dažnai lankomą svetainę, pavyzdžiui, registracijos pas gydytoją. Darykite tą patį: paspauskite mažą ženklą adreso kairėje (1), **Bendrinti** (2), tada **Įtraukti į pradžios ekraną**.'
    image:
      src: media/shared/homescreen/share-iphone.svg
      alt: 'Du „iPhone“ telefonai su svetaine. 1 – apačioje, adreso kairėje, mažas ženklas; virš jo jis padidintas ir apibrėžtas. 2 – atsidariusiame meniu apibrėžta eilutė su kvadratu ir rodykle aukštyn.'
      marked: [Bendrinti]
      unmarked: {Įtraukti į pradžios ekraną: later}
    warning: Banko svetainės piktogramos nekurkite iš žinute gautos nuorodos. Prie banko prisijunkite per programėlę.
---
Piktograma – tik nuoroda. Nebereikia? Palaikykite ant jos pirštą ir pašalinkite: svetainei nieko nenutiks.
