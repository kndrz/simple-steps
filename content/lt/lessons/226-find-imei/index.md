---
# Facts checked (2026-12-26)
# Įrenginio pamoka: rasti telefono IMEI ir jį išsaugoti. Ne mokinio tekstas.
# Kodėl ši pamoka: pavogus ar pametus telefoną operatorius ar policija prašo IMEI, kad galėtų jį užblokuoti,
# o taisykla pagal jį atpažįsta telefoną. Rasti jį trunka minutę, jei padarote tai iš anksto.
# Faktai:
# - Kodas *#06#: Samsung, „How do I locate my phone's IMEI number?“ – „Dial *#06# via Phone app“
#   (https://www.samsung.com/ph/support/mobile-devices/how-do-i-locate-my-phone-imei-number); Tom's Guide – kodas
#   „works on any phone“, dviejų SIM telefonas rodo du numerius
#   (https://www.tomsguide.com/news/how-to-find-your-phones-imei-number-on-iphone-and-android).
# - „Android“: „Pixel“ pagalba lt, „IMEI ir kitų „Pixel“ telefono ID numerių radimas“ – „Atidarykite telefono
#   Nustatymų programą“, „Palieskite Apie telefoną, tada ieškokite IMEI“; IMEI yra ir „telefono dėžutėje“, ir ant
#   SIM kortelės dėklo; antrasis – „IMEI (2 SIM lizdas)“ (https://support.google.com/pixelphone/answer/10402530?hl=lt).
# - „Telefonas“ – „Google“ telefono programos vardas (docs/ui-labels.md, Phone help 6325463).
# - „iPhone“: „Settings“ › „General“ › „About“ („Apple“ 108037; lietuviško teksto puslapis neturi,
#   https://support.apple.com/lt-lt/108037). „Nustatymai“, „Bendrieji“ – applelocalization.com, iOS 26.7.1
#   (docs/ui-labels.md). Eilutės „About“ lietuviško žodžio applelocalization.com nerado (ieškota „About“, „Apie“),
#   todėl patarimas sako „viršutinė eilutė“. IMEI ir IMEI2 – GeneralSettingsUI · ModemIMEI, ModemIMEI2.
# - Telefono klaviatūros ženklas – devyni taškeliai („Google“ telefonas – apskritas mygtukas apačioje dešinėje,
#   „iPhone“ – skirtukas apačioje). Žodžio niekas nepatikrino, todėl tekstas aprašo ženklą.
# Pictures: piešiniai be žodžių, bendri visoms kalboms (media/shared/imei/): imei-dial.svg – telefonas su
# klaviatūra, viršuje surinkta *#06# (1), šalia padidintas langas su 15 skaitmenų (2); imei-save.svg – tas pats
# langas su ekrano kopijos miniatiūra kampe (1) ir šalia lapelis su užrašytu numeriu (2).
id: 226-find-imei
status: published
order: 495
group: device
reviewed: 2026-12-26
unverified: "Kodas *#06# ir kelias nustatymuose iš pagalbos puslapių; tikrame telefone jų niekas nepatikrino"
title: Raskite ir išsaugokite telefono IMEI
summary: Pavogus telefoną, operatorius ar policija paprašys IMEI. Raskite jį dabar – tai užtruks minutę.
minutes: 2
recipe: how-to
level: everyday
teaches: [find-imei]
uses: [screenshot]
skills: {find-imei: Rasti ir išsaugoti telefono IMEI}
platforms: [android, iphone]
short:
  - IMEI – 15 skaitmenų numeris; kiekvienas telefonas turi savo.
  - Atidarykite programėlę „Telefonas“ ir surinkite *#06# – numeris pasirodys iš karto.
  - Padarykite ekrano kopiją arba užsirašykite numerį ir laikykite su telefono dokumentais.
  - Pavogus telefoną, pagal IMEI jį galima užblokuoti.
steps:
  - title: Kur laikyti IMEI?
    kind: read
    text: |
      Pagal IMEI operatorius ar policija užblokuoja pavogtą telefoną, o taisykla jį atpažįsta. IMEI nėra paslaptis, bet laikykite jį su kitais telefono dokumentais.
    compare:
      - text: Tik pačiame telefone
        why: Dingus telefonui, numerio nepamatysite.
        good: false
      - text: Užrašytą – su telefono dokumentais
        why: Tinka. Rasite, kai prireiks.
        good: true
      - text: Paskelbtą socialiniame tinkle
        why: Nereikia. Jis reikalingas tik jums.
        good: false
  - title: Surinkite *#06#
    kind: do
    away: true
    text: Atidarykite programėlę „Telefonas“ ir skaičių klaviatūrą. Surinkite *#06# (1) – IMEI pasirodys iš karto (2).
    image:
      src: media/shared/imei/imei-dial.svg
      alt: 'Telefonas su skaičių klaviatūra. 1 – viršuje apibrėžtas surinktas kodas *#06#. 2 – šalia padidintame lange apibrėžtas 15 skaitmenų numeris.'
    tip: Klaviatūrą atidaro ženklas iš devynių taškelių. Kodas neveikia? „Android“ telefono nustatymuose paspauskite „Apie telefoną“, o „iPhone“ – „Bendrieji“ ir viršutinę eilutę. Du numeriai? Išsaugokite abu.
  - title: Išsaugokite numerį
    kind: do
    away: true
    text: Padarykite ekrano kopiją (1). Arba užsirašykite numerį ir laikykite su telefono dokumentais (2).
    image:
      src: media/shared/imei/imei-save.svg
      alt: 'Telefonas su IMEI langu. 1 – kampe apibrėžta ekrano kopijos miniatiūra. 2 – šalia apibrėžtas lapelis su užrašytu tuo pačiu numeriu.'
    detour: {lesson: 31-take-screenshot, label: 'Nemokate padaryti ekrano kopijos?'}
    tip: Ekrano kopija lieka telefone, todėl verta numerį ir užsirašyti. IMEI būna ir ant telefono dėžutės.
---
Telefonas dingo? Pirmiausia pabandykite jį rasti. Kaip tai padaryti, rodo pamoka [Pasiruoškite rasti pamestą telefoną](lesson:41-find-phone). Jei telefoną pavogė, paskambinkite operatoriui ir pasakykite IMEI.
