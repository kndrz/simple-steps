---
# Pamoka: nešiojamojo kompiuterio kamera rodo tik juodą vaizdą – pastumti kameros dangtelį arba paspausti klavišą su
#   perbraukta kamera (kartais kartu su Fn). Ne mokinio tekstas.
# Kodėl ši pamoka: daug nešiojamųjų kompiuterių turi mažą stumdomą dangtelį ar klavišą, kuris išjungia kamerą. Uždaryta
#   kamera atrodo kaip sugedusi, ir žmonės kalbasi be vaizdo ar neša kompiuterį taisyti. Šalia – 346 (kamerą užblokavo
#   naršyklė), 119 (prisijungti prie susitikimo).
# Faktai (skaityta 2026-12-28):
# - „Microsoft“ „Kamera neveikia naudojant „Windows““ (https://support.microsoft.com/lt-LT/Windows/Hardware/Camera/camera-doesn-t-work-in-windows):
#   2 veiksmas – „Patikrinkite, ar jūsų įrenginyje yra fotoaparato jungiklis arba mygtukas“: klaviatūros mygtukas,
#   suaktyvinamas su Fn; stumdomas jungiklis kompiuterio šone; mažas užrakto slankiklis pačioje kameroje. Išjungtą
#   kamerą įrenginys gali rodyti su pasviruoju brūkšniu; skyrius „Juodas ekranas arba be vaizdo“.
# - „Lenovo“ „Camera or webcam not working or cannot turn on in Windows 10 or 11“ (https://support.lenovo.com/au/nb/solutions/ht118432,
#   atnaujinta 2025-03-02): pirmiausia atidaryti kameros dangtelį („ThinkShutter“); paspausti klavišą su kameros ženklu
#   (dažnai F8, bet ne visada) – vieną arba su Fn; „If the image is blurry, the protective sticker may still be
#   covering the camera“.
# - Ekrano žodžių nėra.
# Paveikslėliai: nauji bežodžiai media/shared/camcover/ (black, slide, key); klavišų užrašai – kaip klaviatūroje.
id: 479-camera-cover
status: published
order: 748
group: talk
reviewed: 2026-12-28
title: Nešiojamojo kompiuterio kamera rodo tik juodą vaizdą? Atidenkite ją
summary: Per vaizdo skambutį pašnekovai mato tik juodą langelį? Kamera dažniausiai nesugedusi – ją uždengia mažas dangtelis arba išjungia klavišas. Pastumkite dangtelį ar paspauskite klavišą su perbraukta kamera.
minutes: 2
recipe: how-to
level: everyday
teaches: [camera-cover]
skills: {camera-cover: Atidengti nešiojamojo kompiuterio kamerą}
uses: [join-meeting]
platforms: [windows, mac, chromebook]
short:
  - Kameros vaizdas juodas? Pažiūrėkite į mažą kamerą virš ekrano.
  - Ją uždengia dangtelis? Pastumkite jį į šoną.
  - Dangtelio nėra? Viršutinėje klaviatūros eilėje paspauskite klavišą su perbraukta kamera.
  - Vis tiek juoda? Gal kamerą užblokavo naršyklė.
steps:
  - title: Kodėl juoda?
    kind: read
    text: |
      Per vaizdo skambutį pašnekovai mato tik juodą langelį (1). Kamera dažniausiai nesugedusi: ją uždengia mažas dangtelis (2) arba išjungia klavišas.
    image:
      src: media/shared/camcover/black.svg
      alt: 'Nešiojamasis kompiuteris su vaizdo skambučiu: didelis pašnekovo langelis ir mažas juodas langelis kampe. 1 – apibrėžtas juodas langelis. 2 – apibrėžta uždengta kamera ekrano viršuje.'
  - title: Ką darote?
    kind: read
    text: |
      Pašnekovė sako, kad mato tik juodą langelį. Ką darote?
    compare:
      - text: Nusprendžiu, kad kamera sugedo, ir kalbu be vaizdo
        why: Ne taip greitai. Dažniausiai kamera tik uždengta ar išjungta klavišu.
        good: false
      - text: Pažiūriu, ar kamera neuždengta
        why: Tinka. Tai paprasčiausia ir dažniausia priežastis.
        good: true
  - title: Pastumkite dangtelį
    kind: do
    away: none
    text: Pažiūrėkite į kamerą virš ekrano. Ją uždengia spalvotas ar dryžuotas dangtelis? Pastumkite jį į šoną (1), kol pasirodys stikliukas.
    image:
      src: media/shared/camcover/slide.svg
      alt: 'Iš arti – ekrano rėmelio viršus su kamera. 1 – apibrėžtas kamerą dengiantis dangtelis, rodyklė rodo, kur jį stumti.'
    tip: Vaizdas neryškus? Gal ant naujo kompiuterio kameros dar užklijuota apsauginė plėvelė – nuimkite ją.
  - title: Paspauskite kameros klavišą
    kind: do
    away: none
    text: Dangtelio nėra? Viršutinėje klaviatūros eilėje raskite klavišą su perbraukta kamera (1) ir paspauskite jį vieną kartą.
    image:
      src: media/shared/camcover/key.svg
      alt: 'Klaviatūros kairioji pusė. 1 – viršutinėje eilėje apibrėžtas klavišas su perbraukta kamera. Apatinėje eilėje matyti klavišas Fn.'
    tip: Neveikia? Laikydami nuspaustą Fn, paspauskite tą klavišą dar kartą.
---
Kamera rodo vaizdą, bet naršyklė jos neleidžia naudoti? Padės pamoka [„Vaizdo skambutyje jūsų nemato ar negirdi? Atblokuokite kamerą ir mikrofoną“](lesson:346-camera-blocked).
