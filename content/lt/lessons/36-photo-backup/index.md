---
# Nauja tema (2026-12-24): nuotraukos išlieka, kai telefonas sudūžta ar dingsta. Ne mokinio tekstas.
# Faktai patikrinti 2026-12-24:
# - „Android“, „Google“ nuotraukos: „Viršuje dešinėje palieskite profilio nuotrauką arba inicialą. Palieskite
#   „Nuotraukų nustatymai“ ir tada „Atsarginė kopija“. Įjunkite arba išjunkite parinktį „Atsarginė kopija““
#   (https://support.google.com/photos/answer/6193313, skaityta hl=lt ir hl=en: Photos settings, Backup).
#   Būseną rodo profilio nuotrauka; baigus – „Atsarginis kopijavimas baigtas“ / „Backup complete“ (tas pats
#   puslapis ir https://support.google.com/photos/answer/9343402). Tikslių būsenos žodžių pamoka nekartoja: jų
#   yra keli, todėl rodomas debesėlis su varnele.
# - Ištrynus atsarginę kopiją turinčią nuotrauką, ji ištrinama ir kituose įrenginiuose; šiukšlinėje laikoma 30
#   dienų (https://support.google.com/photos/answer/6128858, skaityta hl=en).
# - „iPhone“: „Atidarykite „iPhone“ programą „Nustatymai“. Bakstelėkite savo vardą, tada bakstelėkite „iCloud“.
#   Palieskite „Nuotraukos“, tada įjunkite „Sinchronizuoti šį „iPhone““. Būsena: programoje „Nuotraukos“
#   palieskite „Kolekcijos“, tada paskyros mygtuką viršuje dešinėje
#   (https://support.apple.com/lt-lt/guide/iphone/iph961b96c4d/ios, „iOS 27“; angliškai
#   https://support.apple.com/108782: Settings, your name, iCloud, Photos, Sync this [device]).
#   „When you delete photos and videos on one device, they're deleted everywhere“; „Recently Deleted“ – 30 dienų
#   (https://support.apple.com/108782).
# - Laisvos vietos kiekis ir mokami planai pamokoje sąmoningai neminimi.
# - Programėlės „Google“ nuotraukos pavadinimas telefono ekrane lietuviškai – „Nuotraukos“ (piktograma – spalvotas
#   malūnėlis), todėl pamoka ją taip ir vadina.
# Visi paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/backup/).
id: 36-photo-backup
status: published
order: 255
group: device
reviewed: 2026-12-24
title: Išsaugokite nuotraukas, jei telefonas sugestų
summary: Telefonas gali sudužti ar dingti, o nuotraukos liks. Patikrinkite, ar daroma atsarginė kopija, įjunkite ją ir įsitikinkite, kad ji veikia.
minutes: 5
recipe: how-to
level: everyday
teaches: [photo-backup]
uses: [email-address]
platforms: [android, iphone]
short:
  - „Android“ telefone atidarykite programėlę **Nuotraukos**, paspauskite profilio nuotrauką ar raidę viršuje dešinėje, tada **Nuotraukų nustatymai**, **Atsarginė kopija** ir įjunkite jungiklį.
  - „iPhone“ telefone atidarykite programėlę **Nustatymai**, paspauskite savo vardą, **„iCloud“**, **Nuotraukos** ir įjunkite jungiklį **Sinchronizuoti šį „iPhone“**.
  - Pirmą kartą nuotraukos įkeliamos kelias valandas. Palikite telefoną prijungtą prie „Wi-Fi“ ir įkroviklio.
  - Naujame telefone prisijunkite prie tos pačios paskyros – nuotraukos vėl atsiras.
  - Telefone ištrinta nuotrauka dingsta ir iš atsarginės kopijos.
steps:
  - title: Kaip veikia atsarginė kopija
    kind: read
    text: Kai atsarginė kopija įjungta, telefonas pats siunčia nuotraukų kopijas į jūsų paskyrą. Naujame telefone jas vėl matysite.
    image:
      src: media/shared/backup/idea.svg
      alt: 'Iš kairės į dešinę: sudužęs telefonas su nuotraukomis, debesis su nuotraukomis ir naujas telefonas su tomis pačiomis nuotraukomis.'
  - title: Raskite atsarginės kopijos nustatymą
    kind: do
    only: [android]
    away: true
    text: Atidarykite programėlę **Nuotraukos**. Paspauskite profilio nuotrauką ar raidę viršuje dešinėje (1), tada **Nuotraukų nustatymai** (2) ir **Atsarginė kopija** (3). Matote ne savo vardą? Kopijos neįjunkite – nuotraukos keliautų į to žmogaus paskyrą.
    image:
      src: media/shared/backup/android-open.svg
      alt: 'Trys padidintos „Google“ nuotraukų ekranų dalys. 1 – apibrėžta profilio nuotrauka viršuje dešinėje. 2 – lange apibrėžta eilutė su krumpliaračiu. 3 – sąraše apibrėžta eilutė su debesėliu.'
      marked: [Nuotraukų nustatymai, Atsarginė kopija]
      unmarked: {Nuotraukos: earlier}
    tip: „Google“ programėlė **Nuotraukos** – su spalvotu malūnėliu. Rasite ją tarp visų programėlių. Ji prašo prisijungti? Prisijunkite prie „Google“ paskyros, kurią naudojate telefone.
  - title: Raskite atsarginės kopijos nustatymą
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite programėlę **Nustatymai**. Paspauskite savo vardą (1), **„iCloud“** (2), tada **Nuotraukos** (3). Viršuje – ne jūsų vardas? Kopijos neįjunkite – nuotraukos keliautų į to žmogaus paskyrą.
    image:
      src: media/shared/backup/iphone-open.svg
      alt: 'Trys padidintos „iPhone“ ekranų dalys. 1 – nustatymų viršuje apibrėžta eilutė su jūsų vardu. 2 – paskyros puslapyje apibrėžta eilutė su debesėliu. 3 – apibrėžta eilutė su nuotraukos ženklu.'
      marked: [„iCloud“, Nuotraukos]
      unmarked: {Nustatymai: earlier}
    tip: Viršuje nėra vardo, tik „Prisijunkite“? Prisijunkite prie „Apple“ paskyros ir grįžkite čia.
  - title: Įjunkite atsarginę kopiją
    kind: do
    only: [android]
    away: true
    text: Įjunkite jungiklį **Atsarginė kopija**. Jau įjungtas? Kopijos jau daromos.
    image:
      src: media/shared/backup/android-switch.svg
      alt: Telefone atsarginės kopijos puslapis. Apibrėžtas jungiklis pirmojoje eilutėje, dar išjungtas. Dešinėje ta pati eilutė padidinta.
      marked: [Atsarginė kopija]
    tip: Pirmą kartą nuotraukos gali būti įkeliamos kelias valandas. Palikite telefoną prijungtą prie „Wi-Fi“ ir įkroviklio.
  - title: Įjunkite atsarginę kopiją
    kind: do
    only: [iphone]
    away: true
    text: Įjunkite jungiklį **Sinchronizuoti šį „iPhone“**. Planšetėje vietoj žodžio „iPhone“ parašyta „iPad“. Jau įjungtas? Kopijos jau daromos.
    image:
      src: media/shared/backup/iphone-switch.svg
      alt: „iPhone“ nuotraukų nustatymų puslapis. Apibrėžtas jungiklis pirmojoje eilutėje, dar išjungtas. Dešinėje ta pati eilutė padidinta.
      marked: [Sinchronizuoti šį „iPhone“]
    tip: Pirmą kartą nuotraukos gali būti įkeliamos kelias valandas. Palikite telefoną prijungtą prie „Wi-Fi“ ir įkroviklio.
  - title: Pažiūrėkite, ar pavyko
    kind: do
    only: [android]
    away: true
    text: Spauskite rodyklę atgal, kol pamatysite savo nuotraukas. Paspauskite profilio nuotrauką ar raidę (1). Prie debesėlio (2) parašyta, kad baigta, ar kiek liko? Kopija veikia.
    image:
      src: media/shared/backup/android-done.svg
      alt: 'Dvi padidintos „Google“ nuotraukų ekranų dalys. 1 – apibrėžta profilio nuotrauka viršuje dešinėje. 2 – atsidariusiame lange apibrėžta eilutė su debesėliu ir varnele.'
    tip: 'Pirmą kartą visos nuotraukos įkeliamos per kelias valandas. Pažiūrėkite vėliau: bus parašyta, kad baigta.'
    warning: Parašyta, kad paskyroje trūksta vietos? Naujos nuotraukos nebekopijuojamos.
  - title: Pažiūrėkite, ar pavyko
    kind: do
    only: [iphone]
    away: true
    text: 'Atidarykite programėlę **Nuotraukos**, paspauskite **Kolekcijos** (1), tada apskritimą su savo nuotrauka ar raidėmis viršuje dešinėje (2). Po vardu parašyta, kad baigta, ar kiek dar liko? Abiem atvejais pavyko: kopija veikia.'
    image:
      src: media/shared/backup/iphone-done.svg
      alt: 'Dvi padidintos „iPhone“ nuotraukų ekranų dalys. 1 – apačioje apibrėžtas antrasis skirtukas. 2 – kitame ekrane apibrėžta jūsų nuotrauka viršuje dešinėje.'
      marked: [Kolekcijos]
      unmarked: {Nuotraukos: earlier}
    tip: 'Kopijos įkeliamos, kai telefonas prijungtas prie „Wi-Fi“. Po kelių valandų pažiūrėkite: bus parašyta, kad baigta.'
    warning: Parašyta, kad paskyroje trūksta vietos? Naujos nuotraukos nebekopijuojamos.
---
Telefone ištrinta nuotrauka dingsta ir iš atsarginės kopijos. Per klaidą ištrintą dar 30 dienų galima susigrąžinti.

Naujame telefone prisijunkite prie tos pačios „Google“ ar „Apple“ paskyros: nuotraukos atsiras pačios.

Nemokama vieta paskyroje ribota, o „Google“ paskyroje ją užima ir laiškai. Kai vieta baigiasi, kopijos nebedaromos, o laiškai gali nebeateiti. Už daugiau vietos reikia mokėti.

Paskyros el. pašto adresą ir slaptažodį užsirašykite į sąsiuvinį namie. Be jų naujame telefone nuotraukų galite nebeatgauti.
