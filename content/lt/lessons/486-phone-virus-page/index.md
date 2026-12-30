---
# Saugumo pamoka: telefono naršyklėje puslapis rašo, kad telefone virusai, ir liepia ką nors įdiegti ar „išvalyti“ –
#   uždaryti tą skirtuką, puslapyje nieko nespausti. Ne mokinio tekstas.
# Kodėl ši pamoka: 141 pamokos (kompiuteris) dvynė telefonui. Telefone tokie puslapiai vibruoja, skaičiuoja sekundes ir
#   siūlo įdiegti programėlę. Uždaryti naršyklės neužtenka: telefono naršyklė vėl atidaro tuos pačius skirtukus, todėl
#   uždaromas pats skirtukas. Kaimynės: 141 (kompiuteryje), 471 (tikras raudonas naršyklės įspėjimas), 88 (svetainių
#   pranešimai), 344 („Play Protect“), 90 (prenumeratos atšaukimas), 110 (skirtukai telefone).
# Faktai (skaityta 2026-12-28):
# - ESET lt („Ekrane netikėtai pasirodęs įspėjimas verčia skubiai imtis veiksmų…“): telefonams rodomi įspėjimai
#   „Jūsų telefonas „nulaužtas“!“, „167 virusai atakuoja jūsų sistemą!“, kai kurie imituoja vibraciją; siūloma įdiegti
#   „saugumo“ programinę įrangą; tikra apsaugos programa „niekada neprašys įdiegti papildomų programėlių per naršyklės
#   reklamą“.
# - „Chrome“ pagalba 2765944: „Beware of warnings about viruses or infected devices“ – nepageidaujamos programinės
#   įrangos požymis.
# - Skirtukai – kaip 110 pamokoje („Chrome“ pagalba 95589; „Apple“ lt vadovas iph489b9313f): „Android“ – kvadratėlis su
#   skaičiumi viršuje, tada kryžiukas; „iPhone“ – du kvadratėliai apačioje dešinėje, tada kryžiukas; kompaktiškoje
#   juostoje – trys taškai, tada „Visi skirtukai“.
# Paveikslėliai – piešiniai be žodžių (media/shared/phonevirus/).
id: 486-phone-virus-page
status: published
order: 755
group: safe
reviewed: 2026-12-28
title: Puslapyje rašoma, kad telefone virusas? Uždarykite skirtuką
summary: Telefonas vibruoja, puslapyje skaičiuojamos sekundės ir liepiama ką nors įdiegti? Tai apgaulė. Puslapyje nieko nespauskite – uždarykite tą skirtuką.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [phone-virus-page]
uses: [fake-virus-page]
skills: {phone-virus-page: Atpažinti netikrą „virusų“ puslapį telefone ir uždaryti skirtuką}
platforms: [android, iphone]
short:
  - Puslapyje rašoma, kad telefone virusai, ir liepiama skubiai „išvalyti“ ar ką nors įdiegti? Tai apgaulė.
  - Tikri įspėjimai nieko diegti neliepia ir sekundžių neskaičiuoja. Puslapyje nieko nespauskite.
  - Uždarykite tą skirtuką. Vien uždaryti naršyklę neužtenka.
  - Jau įdiegėte ar sumokėjote? Ištrinkite programėlę ir skambinkite į banką.
steps:
  - title: Kaip atrodo apgaulė
    kind: read
    text: Puslapis staiga paraudonuoja, telefonas vibruoja, skaičiuojamos sekundės. Rašoma, kad rasta virusų, o didelis mygtukas (1) siūlo „išvalyti“ telefoną ar įdiegti programėlę. Tikri įspėjimai nieko diegti neliepia.
    image:
      src: media/shared/phonevirus/seen.svg
      alt: 'Du telefonai, naršyklėje – raudonas puslapis su viruso ženklu ir laikrodžiu 0:59. 1 – apibrėžtas didelis žalias mygtukas puslapio apačioje.'
  - title: Ką daryti?
    kind: read
    text: Puslapyje grasinama, kad po minutės telefonas suges.
    compare:
      - text: Paspausti mygtuką ir įdiegti, ką siūlo
        why: Gausite brangią prenumeratą ar kenkėjišką programėlę. Puslapyje gali būti prašoma ir kortelės duomenų.
        good: false
      - text: Uždaryti naršyklę
        why: Neužtenka. Vėl atidarę naršyklę, rasite tą patį puslapį.
        good: false
      - text: Uždaryti tą skirtuką
        why: Tinka. Dings ir puslapis, ir vibracija.
        good: true
  - title: Raskite skirtukus
    kind: do
    only: [android]
    away: browser
    text: Viršuje paspauskite kvadratėlį su skaičiumi (1). Matysite visus atidarytus puslapius; apgaulingą puslapį uždarytumėte jo kryželiu (2). Dabar paspauskite šios pamokos puslapį – grįšite čia.
    image:
      src: media/shared/phonevirus/android-tabs.svg
      alt: 'Du telefonai. 1 – pirmojo viršutinėje juostoje apibrėžtas kvadratėlis su skaičiumi. 2 – antrajame matyti du puslapiai, ant raudonojo apibrėžtas kryželis.'
    tip: Naudojate kitą naršyklę? Skirtukų mygtukas gali būti apačioje.
  - title: Raskite skirtukus
    kind: do
    only: [iphone]
    away: browser
    text: Apačioje dešinėje paspauskite du kvadratėlius (1). Matysite visus atidarytus puslapius; apgaulingą puslapį uždarytumėte jo kryželiu (2). Dabar paspauskite šios pamokos puslapį – grįšite čia.
    image:
      src: media/shared/phonevirus/iphone-tabs.svg
      alt: 'Du telefonai. 1 – pirmojo apatinėje juostoje dešinėje apibrėžti du kvadratėliai. 2 – antrajame matyti du puslapiai, ant raudonojo apibrėžtas kryželis.'
    tip: Apačioje tik adreso eilutė? Paspauskite tris taškus, tada **Visi skirtukai**.
---
Jau įdiegėte, ką siūlė puslapis? Ištrinkite tą programėlę, o „Android“ telefoną patikrinkite [„Play Protect“ apsauga](lesson:344-play-protect). Užsiprenumeravote? [Atšaukite prenumeratą](lesson:90-cancel-subscription). Įrašėte kortelės duomenis? Skambinkite į banką kortelėje nurodytu numeriu.

Įspėjimai iššoka net uždarius puslapį? Tai svetainės pranešimai – [išjunkite juos](lesson:88-site-notifications). Raudonas puslapis „Pavojinga svetainė“ – tikras naršyklės įspėjimas: jis siūlo grįžti atgal, o ne ką nors įdiegti ([471 pamoka](lesson:471-unsafe-site)). Tokia pati apgaulė kompiuteryje aprašyta [141 pamokoje](lesson:141-fake-virus-page).
