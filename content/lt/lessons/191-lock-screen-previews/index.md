---
# Pamoka: paslėpti žinučių tekstą ir kodus užrakintame ekrane. Ne mokinio tekstas.
# Kodėl: banko SMS kodas, gydytojo žinutė ar pokalbio ištrauka matosi ant užrakinto telefono
# kiekvienam prie prekystalio, darbo stalo ar vagiui. Vienas nustatymas rodo tik, kad atėjo pranešimas.
# Faktai patikrinti 2026-12-26:
# - „iPhone“ (lietuviškas vadovas „„iPhone“ pranešimų nustatymų keitimas“,
#   https://support.apple.com/lt-lt/guide/iphone/iph7c3d96bab/ios, en https://support.apple.com/guide/iphone/iph7c3d96bab/ios):
#   „Nustatymai“ › „Pranešimai“ › „Rodyti peržiūras“ › „Visada“ / „Kai atrakinta“ / „Niekada“.
#   Peržiūros ir Face ID: https://support.apple.com/108781 (savininkui, pažiūrėjus į ekraną, tekstas parodomas).
# - „Pixel“ („Android 16“, https://support.google.com/pixelphone/answer/16520562): Nustatymai › „Notifications“ ›
#   „Notifications on lock screen“ › išjungti „Show sensitive content“. Lietuviškai (?hl=lt): „Pranešimai užrakinimo
#   ekrane“; jungiklis žingsniuose – „Rodyti visuomenę jaudinantį turinį“, to paties puslapio antraštėje – „Rodyti
#   neskelbtiną turinį“. Tikrame ekrane neperskaityta.
# - „Samsung“ („One UI 8“, https://www.samsung.com/lt/support/mobile-devices/how-to-use-updated-notification-settings-in-samsung-one-ui-8/,
#   2025-08-12): „Nustatymai“ › „Pranešimai“ › „Slėpti turinį, kai užrakinta“ › „Rodyti visada“ / „Slėpti, kai užrakinta“.
#   Senesnėje „One UI“ žodžiai gali skirtis. Tikrame ekrane neperskaityta.
# - „Android 16“ pats slepia vienkartinius kodus tik „rizikingais“ atvejais (be „Wi-Fi“, seniai atrakintas):
#   https://www.androidauthority.com/android-16-sensitive-notifications-lock-screen-3501564 – tai ne pakaitalas.
# - Be ekrano užrakto (49 pamoka) nustatymas nieko neslepia.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/lockprev/*.svg).
id: 191-lock-screen-previews
status: published
order: 440
group: safe
reviewed: 2026-12-26
unverified: "„Pixel“ jungiklio, kuris pagalboje vadinamas ir „Rodyti visuomenę jaudinantį turinį“, ir „Rodyti neskelbtiną turinį“, bei „Samsung“ („One UI 8“) žodžių „Slėpti turinį, kai užrakinta“, „Slėpti, kai užrakinta“ niekas nematė tikrame ekrane"
title: Paslėpkite žinutes ir kodus užrakintame ekrane
summary: Banko kodas ar gydytojo žinutė matyti užrakinto telefono ekrane? Vienas nustatymas paslėps tekstą, kol telefono neatrakinsite.
minutes: 3
recipe: how-to
level: everyday
teaches: [lock-screen-previews]
skills: {lock-screen-previews: Paslėpti žinučių tekstą užrakintame ekrane}
uses: [screen-lock]
platforms: [android, iphone]
short:
  - Užrakintas telefonas rodo naujų žinučių tekstą ir kodus kiekvienam, kas pažvelgia į ekraną.
  - „Android“ telefone nustatymuose paspauskite **Pranešimai** › **Pranešimai užrakinimo ekrane** ir išjunkite jungiklį **Rodyti visuomenę jaudinantį turinį**. „Samsung“ telefone rinkitės „Slėpti turinį, kai užrakinta“ ir „Slėpti, kai užrakinta“.
  - „iPhone“ telefone nustatymuose paspauskite **Pranešimai** › **Rodyti peržiūras** ir pasirinkite **Kai atrakinta**.
  - Pranešimai ateis kaip anksčiau, tik tekstą pamatysite atrakinę telefoną.
steps:
  - title: Kam to reikia
    kind: read
    text: Telefonas guli ant stalo, o ekrane – banko kodas ar gydytojo žinutė. Perskaityti gali bet kas, net neatrakinęs telefono. Paslėpkite tekstą – bus matyti tik tai, kad atėjo žinutė.
    image:
      src: media/shared/lockprev/lockprev-idea.svg
      alt: 'Du užrakinti telefonai. Kairėje žinutė rodo kodą 482 913, virš rodyklės – akis. Dešinėje ta pati žinutė be teksto.'
  - title: Atidarykite pranešimų nustatymus
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite nustatymus – paspauskite krumpliaratį. Paspauskite **Pranešimai** (1). Slinkite žemyn ir paspauskite **Pranešimai užrakinimo ekrane** (2).

      „Samsung“ telefone ši eilutė vadinasi „Slėpti turinį, kai užrakinta“.
    image:
      src: media/shared/lockprev/lockprev-open-android.svg
      alt: 'Du telefonai. 1 – nustatymų sąraše apibrėžta eilutė su varpelio ženklu. 2 – kitame ekrane, žemesnėje skiltyje, apibrėžta pirmoji eilutė.'
      marked: [Pranešimai, Pranešimai užrakinimo ekrane]
    tip: Pradžios ekrane krumpliaračio nėra? Perbraukite aukštyn – jis bus visų programėlių sąraše. Neradote? Nustatymų paieškoje įrašykite „užrakin“.
  - title: Paslėpkite tekstą
    kind: do
    only: [android]
    away: true
    text: |
      Išjunkite jungiklį **Rodyti visuomenę jaudinantį turinį** (1) – jis pasislinks į kairę ir taps pilkas.

      „Samsung“ telefone vietoj to pasirinkite „Slėpti, kai užrakinta“.
    image:
      src: media/shared/lockprev/lockprev-off-android.svg
      alt: 'Telefono ekranas. Viršuje trys pasirinkimai, žemiau eilutė su jungikliu. 1 – apibrėžtas jungiklis, jis dar įjungtas, žalias.'
      marked: [Rodyti visuomenę jaudinantį turinį]
  - title: Atidarykite peržiūrų nustatymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite telefono nustatymus – pradžios ekrane paspauskite pilką krumpliaratį. Paspauskite **Pranešimai** (1), tada viršuje – **Rodyti peržiūras** (2).
    image:
      src: media/shared/lockprev/lockprev-open-iphone.svg
      alt: 'Du „iPhone“ ekranai. 1 – nustatymų sąraše apibrėžta eilutė su raudonu varpeliu. 2 – kitame ekrane apibrėžta trečioji eilutė viršuje.'
      marked: [Pranešimai, Rodyti peržiūras]
  - title: Pasirinkite „Kai atrakinta“
    kind: do
    only: [iphone]
    away: true
    text: Paspauskite **Kai atrakinta** (1) – varnelė persikels prie šios eilutės. „iPhone“ telefonuose su „Face ID“ ji dažnai jau būna ten – tada nieko keisti nereikia. Užrakintame ekrane liks tik programėlės pavadinimas, be teksto.
    image:
      src: media/shared/lockprev/lockprev-pick-iphone.svg
      alt: '„iPhone“ ekranas su trimis pasirinkimais. Varnelė prie pirmojo. 1 – apibrėžtas antrasis.'
      marked: [Kai atrakinta]
  - title: Ką matysite dabar
    kind: read
    text: Žinutės ir kodai ateis kaip anksčiau, tik užrakintame ekrane bus be teksto. Atrakinkite telefoną, ir tekstas atsiras. Be ekrano užrakto šis nustatymas nieko neslepia.
    image:
      src: media/shared/lockprev/lockprev-after.svg
      alt: 'Du telefonai. Kairėje užrakintas: žinutė be teksto. Dešinėje atrakintas: ta pati žinutė su kodu 482 913.'
---
Telefonas dar neturi ekrano užrakto? Pirmiausia jį įjunkite – kaip tai padaryti, rodo pamoka [„Užrakinkite telefoną PIN kodu“](lesson:49-screen-lock). „iPhone“ su veido atpažinimu („Face ID“) tekstą parodo, kai į ekraną pažiūrite jūs. O kodo iš SMS niekam nesakykite, net „banko darbuotojui“ telefonu.
