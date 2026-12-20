---
# Facts checked 2026-12-14 on Google's help pages (not learner text):
# - Signing in, "Add files", "New chat", "Temporary chat" (next to New chat; personal accounts only);
#   signed out only simple text questions work, on some devices, and the Android app needs an account:
#   https://support.google.com/gemini/answer/13275745
# - Gemini Live: phone app only ("At the bottom, tap Live", "End"), not in the web app, rolled out
#   gradually: https://support.google.com/gemini/answer/15274899
# - History and training: Settings > Gemini History (phone app: Menu > Settings > History under
#   "Data & privacy"), the box "Chat content including text & uploads" (on by default for adults),
#   "Turn off"; History itself: "On" > "Turn off"; chats are still kept "for around two months";
#   delete: "Delete" > "All time": https://support.google.com/gemini/answer/13278892
# - Temporary chats: not used for training, kept "around two months"; chats read by reviewers are
#   kept up to three years: Gemini Apps Privacy Hub, https://support.google.com/gemini?p=gaph_temp
# - Delete one chat: More > Delete (computer); Menu, touch and hold, Delete (phone app):
#   https://support.google.com/gemini/answer/13666746
# - The Lithuanian button names are the ones Google's Lithuanian help pages print (the same addresses
#   with ?hl=lt): Prisijungti, Pridėti failų, Naujas pokalbis, Laikinas pokalbis, Nustatymai,
#   „Gemini“ istorija, Istorija, Pokalbio turinys, įskaitant tekstą ir įkėlimus, Išjungti, Daugiau,
#   Ištrinti, Visas laikotarpis, Live, Baigti. Those pages say they may be translated by AI, and nobody
#   signed in to write this lesson: check the words on a real screen (capture/manual/ai-providers.md).
# - Seen 2026-12-18 in a phone-sized browser (Android and iPhone sizes, signed out): Menu (three lines)
#   at the top left, the plus at the left and the microphone at the right of the text field.
# - Cookie window (short version line 1, step 1 text): gemini.google.com opened signed out from the EU
#   shows Google's cookie window, button „Atmesti viską“ (checked live 2026-12-19, as on google.com).
# - Checked 2026-12-19 by curl: "Add files" opens Photos / Camera / Files on a phone's browser, "Upload
#   files" on a computer (lt help: „Nuotraukos“, „Įkelti failų“), https://support.google.com/gemini/answer/14903178;
#   in a phone's browser the training box is under Menu > Settings > History (lt „Istorija“),
#   https://support.google.com/gemini/answer/13278892 (Android); "Even if your settings do not allow
#   generative AI model training on your chat content … human reviewers" (Privacy Hub, gaph_temp above).
#   The help pages do not say whether deleting one chat asks again, so step 8 says "if it asks again".
# - Read 2026-12-20 (clarity round 3): live, signed out, lt-LT, a phone first shows Google's window with only
#   „Skaityti daugiau“ (and „Prisijungti“); „Priimti viską“ / „Atmesti viską“ / „Daugiau parinkčių“ show after
#   it (step 1, short line 1). The plus is „Įkėlimas ir įrankiai“ (no word on it); a phone's menu „Fotoaparatas“ /
#   „Nuotraukos“ / „Failai“, a computer's „Failų įkėlimas“ (not „Įkelti failų“ as the help page writes):
#   step 5 names the plus by its look. Google's lt help pages (fetched by curl the same day) print
#   „Nustatymai“, „Gemini“ istorija, „Istorija“ (Android, under „Duomenys ir privatumas“), „Pokalbio turinys,
#   įskaitant tekstą ir įkėlimus“, „Išjungti“, „Naujas pokalbis“, „Laikinas pokalbis“, „Daugiau“, „Ištrinti“,
#   „Visas laikotarpis“, „Live“, „Baigti“: every bold word was read live or there, so reviewed: 2026-12-20.
#   The help pages say they may be AI-translated, and nobody signed in: the signed-in screens stay to check.
# - Not on a help page: the microphone in the text field of the website and the look of the
#   "Add files" button (steps 4 and 5 name them by their signs).
# - Pictures: steps 1 to 5 are the real page of gemini.google.com before signing in, made by
#   capture/17-gemini.ts in each language. Steps 6 to 8 need an account: they are drawings of
#   Gemini's own layout without its words (public/media/shared/gemini/). A person may replace them
#   with real screenshots: capture/manual/ai-providers.md.
id: 17-gemini
status: published
order: 17
group: ai
title: Pradėkite su „Gemini“
summary: Atsidarykite „Gemini“ su savo „Google“ paskyra, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite DI mokymą iš savo pokalbių ir išmokite juos ištrinti.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - „Gemini“ – bendrovės „Google“ DI programėlė, su „Google“ paskyra nemokama. Žemiau paspauskite **Atidaryti gemini.google.com**. Langas apie slapukus? Paspauskite **Atmesti viską** (nėra jo – pirma **Skaityti daugiau**).
  - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, „Google“ paskyrą jau turite.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite į mikrofoną arba pridėkite nuotrauką (pliuso ženklas). Telefono programėlėje galima ir pokalbis balsu (**Live**).
  - 'Išjunkite DI mokymą iš savo pokalbių: **Nustatymai**, **„Gemini“ istorija**, nuimkite varnelę nuo **Pokalbio turinys, įskaitant tekstą ir įkėlimus**.'
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Asmeniškam klausimui rinkitės **Laikinas pokalbis**.
open: https://gemini.google.com
explain:
  image: media/shared/explain/counter-second.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Antrasis, po kvadratu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Gemini“ – vienas iš keturių langelių. Šis priklauso „Google“.
    - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, čia jau esate klientas.
    - Langelis jūsų pokalbius deda į aplanką ir iš jo mokosi, kol neuždraudžiate.
    - Dalį pokalbių skaito darbuotojai. Nesakykite to, ko neturėtų girdėti nepažįstamasis.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the national e-ID codes, "Smart-ID"
steps:
  - title: Atsidarykite „Gemini“
    kind: do
    open: {url: https://gemini.google.com, name: Gemini}
    text: |
      „Gemini“ – bendrovės „Google“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Paspauskite **Atidaryti gemini.google.com**: „Gemini“ atsivers naujame skirtuke. Langas apie slapukus? Paspauskite **Atmesti viską**. Nėra jo? Pirma paspauskite **Skaityti daugiau**.
    image:
      src: third-party/lt/17-gemini/1.webp
      alt: 'Naršyklės adreso eilutė su adresu gemini.google.com, ji apibrėžta. Po ja – „Gemini“ puslapis: viršuje dešinėje mygtukas „Prisijungti“, apačioje teksto laukelis klausimui.'
      credit: Gemini yra Google LLC prekių ženklas.
    tip: Šią pamoką darykite naršyklėje. Tik „Gemini“ programėlė telefonui turi pokalbį balsu (**Live**, 4 žingsnis). Diegiate ją? Patikrinkite, ar kūrėjas – „Google“.
  - title: Prisijunkite su „Google“ paskyra
    kind: do
    text: |
      Beveik viskam „Gemini“ reikia „Google“ paskyros. Turite „Gmail“ arba „Android“ telefoną? Vadinasi, ją jau turite.

      Paspauskite **Prisijungti** ir pasirinkite savo paskyrą arba įrašykite jos el. pašto adresą.

      „Gemini“ nemokama. Banko kortelės ji neprašo.
    image:
      src: third-party/lt/17-gemini/2.webp
      alt: „Gemini“ puslapis. Rodyklė rodo į apibrėžtą mygtuką „Prisijungti“ viršuje dešinėje.
      marked: [Prisijungti]
      credit: Gemini yra Google LLC prekių ženklas.
    tip: Dar neturite „Google“ paskyros? [Susikurkite el. pašto dėžutę](lesson:01-email). Toje pamokoje ją ir susikursite. Siūlo mokamą planą? Jo nereikia. Uždarykite tą pasiūlymą.
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle laukelio dešinėje.
    image:
      src: third-party/lt/17-gemini/3.webp
      alt: „Gemini“ puslapis, apačioje esančiame laukelyje parašytas klausimas. Rodyklė rodo į apibrėžtą apvalų mygtuką su rodykle laukelio dešinėje.
      credit: Gemini yra Google LLC prekių ženklas.
    tip: Atsakymas atsiras po kelių sekundžių. Per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question). Paveikslėliuose – puslapis prieš prisijungiant. Jūsų ekrane vietoje „Prisijungti“ bus jūsų paskyros ženklelis.
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Teksto laukelyje paspauskite mikrofoną ir kalbėkite. Žodžiai virsta tekstu. Išsiųskite jį kaip įprastai.

      Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: third-party/lt/17-gemini/4.webp
      alt: „Gemini“ puslapis. Rodyklė rodo į apibrėžtą mikrofoną teksto laukelio dešinėje.
      credit: Gemini yra Google LLC prekių ženklas.
    tip: 'Telefono programėlėje „Gemini“ galima ir pokalbis balsu. Ekrano apačioje paspauskite **Live**, ir „Gemini“ atsakys balsu. Norėdami baigti, paspauskite **Baigti**. Svetainėje **Live** nėra. „Google“ jį įjungia palaipsniui, todėl jūsų telefone jo dar gali nebūti.'
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      Paspauskite pliuso ženklą (**+**), tada **Nuotraukos**. Kompiuteryje – **Failų įkėlimas**. Pasirinkite nuotrauką.

      Parašykite klausimą ir išsiųskite. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: third-party/lt/17-gemini/5.webp
      alt: „Gemini“ puslapis. Rodyklė rodo į apibrėžtą pliuso ženklą teksto laukelio kairėje.
      marked: [+]
      credit: Gemini yra Google LLC prekių ženklas.
    tip: '„Gemini“ gali pažiūrėti į augalą, sugedusią detalę, laišką ar klaidą ekrane. Tam skirta visa pamoka, kurios pavyzdys – laiškas: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Pirma uždenkite nereikalingus vardus, adresus ir dokumentų numerius.
  - title: Išjunkite DI mokymą iš savo pokalbių
    kind: do
    text: |
      Telefone pirma atverkite meniu viršuje kairėje. Paspauskite **Nustatymai** (1), tada **„Gemini“ istorija** (2). Telefone – **Istorija**.

      Nuimkite varnelę nuo **Pokalbio turinys, įskaitant tekstą ir įkėlimus** (3). Paspauskite **Išjungti** (4).
    image:
      src: media/shared/gemini/history.svg
      alt: „Gemini“ puslapis. 1 – nustatymai su krumpliaračiu šoninio skydelio apačioje. 2 – eilutė su laikrodžiu mažame meniu. 3 – apibrėžtas pažymėtas žymimasis langelis. 4 – apibrėžtas tamsus mygtukas.
      marked: [Nustatymai, „Gemini“ istorija, 'Pokalbio turinys, įskaitant tekstą ir įkėlimus', Išjungti]
    tip: |
      Jei nieko nekeičiate, „Google“ gali naudoti jūsų pokalbius savo DI mokyti. Pokalbiai liks kaip buvę. Žmonių perskaitytas pokalbis saugomas iki trejų metų.

      Nenorite jokio pokalbių sąrašo? Lange **„Gemini“ istorija** viršuje paspauskite mygtuką, rodantį, kad istorija įjungta, tada **Išjungti**. „Google“ pokalbius vis tiek laiko apie du mėnesius.
    warning: 'Net ir išjungus, dalį pokalbių skaito žmonės: nerašykite paslapčių.'
  - title: Asmeniškiems dalykams – laikinas pokalbis
    kind: do
    text: |
      Meniu uždarytas? Atverkite jį (1). Šalia **Naujas pokalbis** (2) paspauskite **Laikinas pokalbis** (3): punktyru nupieštą kalbos burbulą.

      Klauskite kaip įprastai. Išėjus iš pokalbio, jo nebegalima atidaryti.
    image:
      src: media/shared/gemini/temporary.svg
      alt: „Gemini“ šoninis skydelis. 1 – meniu ženklas viršuje. 2 – naujo pokalbio eilutė su pieštuku. 3 – šalia jos apibrėžtas punktyru nupieštas pokalbio burbulas.
      marked: [Naujas pokalbis, Laikinas pokalbis]
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Dvi eilutės. Geltonas kalbos burbulas su rodykle į jūsų mėlyną aplanką, ant rodyklės – raudonas kryžiukas. Apačioje tas pats burbulas su rodykle į įmonės pastatą.
      lines:
        - Paprastai langelis kiekvieną pokalbį įsega į aplanką su jūsų vardu.
        - Laikinas pokalbis į aplanką neįsegamas. Kai išeinate, jo nebegalima atidaryti.
        - „Google“ savo kopiją vis tiek laiko apie du mėnesius.
        - Taigi į jūsų aplanką nepatenka nieko, bet paslaptis tai nėra.
    tip: Laikinas pokalbis nerodomas jūsų pokalbių sąraše ir nenaudojamas DI mokyti. „Google“ jį vis tiek laiko apie du mėnesius, kad paslauga veiktų ir būtų apsaugota.
    warning: 'Laikinas nereiškia slaptas: slaptažodžių, banko kodų ir asmens kodo čia irgi nerašykite.'
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      Telefone pirmiausia atverkite meniu viršuje kairėje.

      Šalia pokalbio paspauskite **Daugiau** (trys taškai) (1), tada **Ištrinti** (2). Jei paklaus dar kartą, vėl paspauskite **Ištrinti**. Kompiuteryje taškai atsiranda, kai pelė yra ant pokalbio.
    image:
      src: media/shared/gemini/delete.svg
      alt: „Gemini“ pokalbių sąrašas šoniniame skydelyje. Skaičiumi 1 – apibrėžti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
      marked: [Daugiau, Ištrinti]
    tip: 'Telefono programėlėje: paspauskite ir palaikykite pokalbį, tada **Ištrinti**. Visi pokalbiai iš karto: atidarykite **„Gemini“ istorija**, virš sąrašo paspauskite **Ištrinti**, tada **Visas laikotarpis**. Žmonių jau perskaityti pokalbiai lieka saugomi iki trejų metų, net ir ištrynus.'
    warning: Ištrinto pokalbio susigrąžinti negalima.
---
„Gemini“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Google“ turi ir mokamų planų. Mokytis jų nereikia.

Pirmieji penki paveikslėliai – tikras „Gemini“ puslapis. Paskutiniai trys – jo ekrano piešiniai be užrašų: tiems ekranams reikia paskyros.

Programėlės dažnai keičiasi. Mygtukas jūsų ekrane vadinasi kitaip? Ieškokite to, kuris daro tą patį.
