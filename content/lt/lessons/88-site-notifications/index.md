---
# Saugumo pamoka: sustabdyti svetainės pranešimus (netikrus „virusų“ įspėjimus ir reklamas). Ne mokinio tekstas.
# Kodėl ši pamoka: svetainė paklausia „Leisti pranešimus?“, žmogus paspaudžia „Leisti“, ir telefonas ar kompiuteris
# ima rodyti „Jūsų telefonas užkrėstas“ ir reklamas. Programėlės diegti nereikia: užtenka uždrausti tai svetainei.
# Faktai (2026-12-25):
# - Kompiuteris („Chrome“ pagalba „Pranešimų naudojimas norint gauti įspėjimus“, https://support.google.com/chrome/answer/3220216?hl=lt):
#   Daugiau › „Nustatymai“ › „Privatumas ir sauga“ › „Svetainės nustatymai“ › „Pranešimai“; skiltys
#   „Leidžiama siųsti pranešimus“ ir „Neleidžiama siųsti pranešimų“; „Blokuoti“; „Naudoti tylesnio susirašinėjimo funkciją“.
#   Prie svetainės sąraše – trijų taškų meniu („Blokuoti“, „Redaguoti“, „Pašalinti“): tie patys žodžiai to paties puslapio
#   iššokančiųjų langų dalyje; pranešimų sąraše jų niekas tikrame lietuviškame ekrane neperskaitė.
# - „Android“ „Chrome“: trys taškai › „Nustatymai“ › „Svetainės nustatymai“ › „Pranešimai“; sąraše prie svetainės
#   jungiklis, išjungta svetainė pereina į „Užblokuota“ (digitalcitizen.life, atnaujinta 2025-10-08; „Google“
#   pagalbos „Android“ skirtukas žingsnių neturi). Žodžiai „Nustatymai“, „Svetainės nustatymai“, „Pranešimai“ yra
#   „Chromium“ „Android“ vertimuose (browser_ui_strings_lt.xtb, android_chrome_strings_lt.xtb, skaityta 2026-12-25).
# - „iPhone“: svetainės pranešimus siųsti gali tik į pradžios ekraną įdėta svetainė („iOS 16.4“ ir naujesnės);
#   jos pranešimai išjungiami kaip programėlės (Nustatymai › Pranešimai).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/sitenotify/): telefonas su netikrais
# įspėjimais ir perbrauktas varpelis; „Chrome“ meniu ir nustatymai telefone; svetainių sąrašas su jungikliais;
# „Chrome“ nustatymai kompiuteryje; svetainių sąrašas su trijų taškų meniu.
id: 88-site-notifications
status: published
order: 320
group: safe
reviewed: 2026-12-25
unverified: "„Android“ „Chrome“ žodžiai – iš „Chromium“ vertimų, jungikliai sąraše – iš apžvalgos; kompiuterio meniu „Blokuoti“ – iš iššokančiųjų langų pagalbos; tikrame ekrane niekas nepatikrino"
title: Sustabdykite svetainės pranešimus
summary: Iššoka „virusų“ įspėjimai ir reklamos? Juos siunčia svetainė, kurioje kažkada paspaudėte „Leisti“. Uždrauskite jai siųsti pranešimus.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [site-notifications]
skills: {site-notifications: Sustabdyti svetainės pranešimus}
platforms: [android, windows, mac, chromebook]
short:
  - Netikrus „virusų“ įspėjimus dažnai siunčia svetainė, kuriai kažkada leidote siųsti pranešimus.
  - „Android“ telefone naršyklės „Chrome“ nustatymuose paspauskite „Svetainės nustatymai“ › „Pranešimai“ ir prie tos svetainės išjunkite jungiklį.
  - Kompiuteryje naršyklės „Chrome“ nustatymuose paspauskite „Privatumas ir sauga“ › „Svetainės nustatymai“ › „Pranešimai“ ir prie svetainės pasirinkite „Blokuoti“.
  - Svetainė klausia, ar leisti pranešimus? Mygtuko „Leisti“ nespauskite.
steps:
  - title: Iš kur tie „virusai“
    kind: read
    text: Paspaudus „Leisti“, svetainė gali siųsti reklamas ir netikrus įspėjimus. Tai ne virusas, o svetainės pranešimai. Nieko diegti nereikia. Svetainės adresas – pačiame pranešime.
    example:
      got:
        from: Chrome
        text: '**pigus-prizas.example** · Jūsų įrenginys užkrėstas! **Spauskite čia** ir išvalykite.'
    tip: Tokio pranešimo nespauskite. Jis veda į reklamą arba apgaulę.
  - title: Atidarykite svetainių nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Chrome“. Viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2). Žemiau paspauskite **Svetainės nustatymai** (3), tada **Pranešimai**.
    image:
      src: media/shared/sitenotify/sitenotify-open-android.svg
      alt: 'Du telefonai. 1 – viršuje dešinėje apibrėžti trys taškai. 2 – meniu apibrėžta eilutė su krumpliaračiu. 3 – kitame ekrane apibrėžta trečioji eilutė.'
      marked: [tris taškus, Nustatymai, Svetainės nustatymai]
      unmarked: {Pranešimai: later}
    tip: Pranešimą siunčia kita naršyklė, pavyzdžiui, „Samsung Internet“? Jos nustatymuose ieškokite žodžio „Pranešimai“. Naršyklės pavadinimas parašytas pačiame pranešime.
  - title: Išjunkite svetainės pranešimus
    kind: do
    only: [android]
    away: true
    text: Sąraše matysite svetaines, kurioms leidote siųsti pranešimus. Prie svetainės, kurios adresas buvo pranešime, išjunkite jungiklį (1). Neprisimenate adreso? Išjunkite jungiklius prie visų nepažįstamų.
    image:
      src: media/shared/sitenotify/sitenotify-off-android.svg
      alt: 'Telefonas su svetainių sąrašu. 1 – apibrėžtas pirmosios svetainės įjungtas, žalias jungiklis.'
      marked: [jungiklį]
    tip: Jungiklio nėra? Paspauskite svetainės eilutę ir jos puslapyje išjunkite pranešimus. Nenorite, kad svetainės apskritai klaustų? Išjunkite viršutinį jungiklį.
  - title: Atidarykite svetainių nustatymus
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Naršyklės „Chrome“ viršuje dešinėje paspauskite tris taškus (1), tada **Nustatymai** (2). Kairėje paspauskite **Privatumas ir sauga** (3), dešinėje – **Svetainės nustatymai** (4). Žemiau paspauskite **Pranešimai**.
    image:
      src: media/shared/sitenotify/sitenotify-open-computer.svg
      alt: 'Naršyklės langas. 1 – trys taškai viršuje dešinėje. 2 – jų meniu eilutė su krumpliaračiu. 3 – kairėje eilutė su skydo ženklu. 4 – dešinėje paskutinė eilutė su rodykle ›.'
      marked: [tris taškus, Nustatymai, Privatumas ir sauga, Svetainės nustatymai]
      unmarked: {Pranešimai: later}
    tip: Naudojatės kita naršykle, pavyzdžiui, „Edge“ ar „Safari“? Jos nustatymuose ieškokite žodžio „Pranešimai“.
  - title: Užblokuokite svetainę
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: Skiltyje „Leidžiama siųsti pranešimus“ raskite svetainę, kurios adresas buvo pranešime. Šalia jos paspauskite tris taškus (1), tada **Blokuoti** (2). Neprisimenate adreso? Užblokuokite visas nepažįstamas.
    image:
      src: media/shared/sitenotify/sitenotify-block-computer.svg
      alt: 'Naršyklės langas su svetainių sąrašu. 1 – prie antrosios svetainės apibrėžti trys taškai. 2 – jų meniu apibrėžta pirmoji eilutė.'
      marked: [tris taškus, Blokuoti]
---
Svetainė vėl klausia, ar leisti pranešimus? Mygtuko „Leisti“ nespauskite – ir tokių pranešimų nebus. „iPhone“ telefone svetainė pranešimų siųsti negali, nebent ją įsidėjote į pradžios ekraną. Tada jos pranešimus išjungsite kaip programėlės: atidarykite programėlę „Nustatymai“ ir paspauskite „Pranešimai“.
