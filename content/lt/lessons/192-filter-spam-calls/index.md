---
# Pamoka: telefonas pats atsijoja šlamšto ir nežinomų numerių skambučius. Ne mokinio tekstas.
# Kodėl: 43 pamoka blokuoja po vieną numerį, o sukčių skambučių centrai numerius keičia kasdien. Vienas jungiklis
# atsijoja žinomą šlamštą („Android“) arba nutildo nežinomus numerius („iPhone“).
# Faktai patikrinti 2026-12-26:
# - „Android“ (programėlė „Telefonas“, „Google“): „Daugiau parinkčių › Nustatymai › Skambintojo ID ir šlamštas“, tada
#   „Filtruoti šlamšto skambučius“; filtruoti skambučiai rodomi skambučių istorijoje, apie juos nepranešama
#   (https://support.google.com/phoneapp/answer/3459196?hl=lt, skaityta 2026-12-26). Telefonuose su automatiniu
#   „Call Screen“ šio jungiklio nėra – šlamšto blokavimas yra jo parinktis (tas pats puslapis), todėl tai – patarime.
#   Numeriai, kurių nėra adresatuose, siunčiami „Google“ patikrinti (tas pats puslapis) – viena eilutė pabaigoje.
# - „Samsung“: „Telefonas › ⋮ › Nustatymai › Caller ID and spam protection › Block spam and scam calls“
#   (https://www.samsung.com/us/support/answer/ANS00088083/, skaityta 2026-12-26; JAV puslapis, ne visuose modeliuose).
#   Lietuviškų „Samsung“ puslapių su šiais žodžiais nerasta, todėl tekste – kabutėse, ne paryškinti.
# - „iPhone“ („iOS 26“): „Settings › Apps › Phone › Screen Unknown Callers“: „Never“, „Ask Reason for Calling“,
#   „Silence“ (https://support.apple.com/111106, skaityta 2026-12-26). Ten pat: išsaugoti adresatai visada
#   prisiskambina; užsienyje (tarptinkliniame ryšyje) tikrinimas neveikia; paskambinus pagalbos numeriu jis išsijungia
#   24 valandoms. Lietuviškas vadovas (https://support.apple.com/lt-lt/guide/iphone/iphe4b3f7823/ios, skaityta
#   2026-12-26): „Nustatymai“ › „Programos“ › „Telefonas“, parinktys „Niekada“, „Klausti skambinimo priežasties“,
#   „Nutildyti“ – be eilutės pavadinimo. Todėl „Tikrinti nežinomus skambintojus“ – neperskaitytas. „FaceTime“ dvynys
#   (https://support.apple.com/lt-lt/guide/iphone/iph37ef91d5e/ios): „Nutildyti nežinomus skambintojus“, „Nežinomi skambintojai“.
#   „Ask Reason for Calling“ gali kalbėti angliškai – nepatikrinta, todėl mokome „Nutildyti“, o vidurinė – tik patarime.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/spamcalls/*.svg).
id: 192-filter-spam-calls
status: published
order: 443
group: safe
reviewed: 2026-12-26
unverified: "„iPhone“ užrašo „Tikrinti nežinomus skambintojus“ ir filtro „Nežinomi skambintojai“ niekas nematė lietuviškame ekrane („Apple“ vadove – tik parinktys „Niekada“, „Klausti skambinimo priežasties“, „Nutildyti“, be pavadinimo); „Samsung“ eilučių „Skambintojo ID ir apsauga nuo šlamšto“, „Blokuoti šlamšto ir sukčių skambučius“ lietuviškai niekas neperskaitė"
title: Tegul telefonas pats atsijoja šlamšto skambučius
summary: Sukčiai kasdien skambina iš naujų numerių? Įjunkite vieną jungiklį, ir telefonas juos atsijos pats.
minutes: 4
recipe: how-to
level: everyday
teaches: [filter-calls]
uses: [save-contact]
skills: {filter-calls: Įjungti šlamšto skambučių filtrą}
platforms: [android, iphone]
short:
  - "Pirmiausia išsaugokite svarbius numerius: registratūros, kurjerio, darbdavio. Filtras išsaugotų numerių neliečia."
  - „Android“ telefone programėlėje **Telefonas** paspauskite ⋮ › **Nustatymai** › **Skambintojo ID ir šlamštas** ir įjunkite jungiklį **Filtruoti šlamšto skambučius**.
  - „iPhone“ telefone nustatymuose paspauskite **Programos** › **Telefonas** › **Tikrinti nežinomus skambintojus** ir pasirinkite **Nutildyti**.
  - Atsijotas skambutis gali nesuskambėti, ir pranešimo apie jį gali nebūti, todėl kartais peržiūrėkite skambučių sąrašą.
steps:
  - title: Kada to reikia
    kind: read
    text: Sukčiai kasdien skambina iš naujų numerių, tad blokuoti numerius po vieną nepadeda. Telefonas gali juos atsijoti pats. „iPhone“ filtras nutildo visus nežinomus numerius, net registratūros ar kurjerio, todėl pirmiausia [išsaugokite svarbius numerius](lesson:42-save-contact).
    image:
      src: media/shared/spamcalls/filter-idea.svg
      alt: 'Telefono skambučių sąrašas. Išsaugoti žmonės – juodi, su ragelio ženklu. Du skambučiai su skydo ženklu – pilki, su perbrauktu varpeliu.'
  - title: Atidarykite nustatymus
    kind: do
    only: [android]
    away: true
    text: |
      Atidarykite programėlę **Telefonas**. Viršuje dešinėje paspauskite ⋮, tada **Nustatymai** (1). Paspauskite **Skambintojo ID ir šlamštas** (2).

      „Samsung“ telefone ši eilutė vadinasi „Skambintojo ID ir apsauga nuo šlamšto“.
    image:
      src: media/shared/spamcalls/filter-open-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambučių sąraše atsidariusiame meniu apibrėžta antra eilutė. 2 – nustatymų sąraše apibrėžta eilutė su skydo ženklu.'
      marked: [Nustatymai, Skambintojo ID ir šlamštas]
      unmarked: {Telefonas: earlier}
    tip: Tokios eilutės nėra? Kai kuriuose telefonuose skambučius tikrina automatinis atsiliepimas, ir šlamšto blokavimas yra jo nustatymuose.
  - title: Įjunkite filtrą
    kind: do
    only: [android]
    away: true
    text: |
      Įjunkite jungiklį **Filtruoti šlamšto skambučius** (1). Įtartini skambučiai liks tik skambučių sąraše.

      „Samsung“ telefone įjunkite jungiklį viršuje ir sutikite. Įjunkite nustatymą „Blokuoti šlamšto ir sukčių skambučius“ ir pasirinkite švelnesnę parinktį – tik didelės rizikos skambučius.
    image:
      src: media/shared/spamcalls/filter-on-android.svg
      alt: 'Vienas „Android“ telefonas. Puslapyje su skydo ženklu dvi eilutės su jungikliais. 1 – apibrėžta antra eilutė, jos jungiklis įjungtas ir mėlynas.'
      marked: [Filtruoti šlamšto skambučius]
  - title: Atidarykite nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**, slinkite žemyn, paspauskite **Programos**, tada **Telefonas** (1). Slinkite žemyn ir paspauskite **Tikrinti nežinomus skambintojus** (2).
    image:
      src: media/shared/spamcalls/filter-open-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – programų sąraše apibrėžta eilutė su žaliu ragelio ženklu. 2 – kitame puslapyje apibrėžta atskira eilutė viduryje.'
      marked: [Telefonas, Tikrinti nežinomus skambintojus]
      unmarked: {Nustatymai: earlier, Programos: earlier}
    tip: Eilutės nerandate? Nustatymų viršuje esančioje paieškoje įrašykite „nežinomi“.
  - title: Pasirinkite „Nutildyti“
    kind: do
    only: [iphone]
    away: true
    text: Pasirinkite **Nutildyti** (1). Skambučiai iš nežinomų numerių nebeskambės – jie nukeliaus į balso paštą. Laukiate svarbaus skambučio (iš registratūros, kurjerio) ar persigalvojote? Kol kas pasirinkite viršutinę eilutę „Niekada“.
    image:
      src: media/shared/spamcalls/filter-on-iphone.svg
      alt: 'Vienas „iPhone“ telefonas. Trys parinktys viena po kita. 1 – apibrėžta trečioji, šalia jos mėlyna varnelė.'
      marked: [Nutildyti]
    tip: Pasirinkus vidurinę parinktį „Klausti skambinimo priežasties“, telefonas dar nesuskambėjęs paklausia skambinančiojo, kodėl jis skambina. Klausimą telefonas gali užduoti angliškai, todėl pirmiausia šią parinktį išbandykite.
---
Atsijotas skambutis gali nesuskambėti, ir pranešimo apie jį gali nebūti. Dažnai peržiūrėkite skambučių sąrašą ir balso paštą. „iPhone“ telefono sąraše jų nėra? Viršuje dešinėje paspauskite filtro ženklą ir pasirinkite „Nežinomi skambintojai“. Pamatėte registratūros numerį? Išsaugokite jį. Kad atpažintų šlamštą, „Google“ ir „Samsung“ patikrina numerius, kurių nėra jūsų adresatuose. Patys adresatai lieka telefone. Sukčius vis tiek prasprūdo? Padėkite ragelį ir užblokuokite jo numerį.
