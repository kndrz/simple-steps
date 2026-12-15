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
# - Not on a help page: the microphone in the text field of the website and the look of the
#   "Add files" button (steps 4 and 5 name them by their signs).
# - Every picture is a wordless drawing of a generic AI app (public/media/shared/ai/chat-*.svg).
# Country: step 3 warning (the national e-ID codes, "Smart-ID").
id: 17-gemini
status: published
order: 17
group: ai
title: Pradėkite su „Gemini“
summary: Atsidarykite „Gemini“ su savo „Google“ paskyra, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite DI mokymą iš savo pokalbių ir išmokite juos ištrinti.
minutes: 20
level: beginner
reviewed: 2026-12-14
short:
  - „Gemini“ – bendrovės „Google“ DI programėlė. Su „Google“ paskyra ji nemokama. Atsidarykite **gemini.google.com**.
  - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, „Google“ paskyrą jau turite.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (mikrofonas arba **Live** telefono programėlėje) arba pridėkite nuotrauką (**Pridėti failų**).
  - 'Išjunkite DI mokymą iš savo pokalbių: **Nustatymai**, **„Gemini“ istorija**, nuimkite varnelę nuo **Pokalbio turinys, įskaitant tekstą ir įkėlimus**.'
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Asmeniškam klausimui rinkitės **Laikinas pokalbis**.
explain:
  image: media/shared/explain/counter-second.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Antrasis, po kvadratu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Gemini“ – vienas iš keturių langelių toje pačioje salėje. Šis priklauso „Google“.
    - Turite „Gmail“ arba „Android“ telefoną? Vadinasi, čia jau esate klientas.
    - Langelis jūsų pokalbius deda į aplanką ir iš jo mokosi, kol neuždraudžiate.
    - Dalį pokalbių skaito darbuotojai. Nesakykite to, ko neturėtų girdėti nepažįstamasis.
steps:
  - title: Atsidarykite „Gemini“
    text: |
      „Gemini“ – bendrovės „Google“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Naršyklės adreso eilutėje įrašykite **gemini.google.com** ir paspauskite klavišą „Enter“.
    image:
      src: media/shared/ai/chat-open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė. Puslapyje po ja – teksto laukelis klausimui.
    tip: „Android“ telefone „Gemini“ programėlė gali jau būti. Jei ne, įsidiekite ją iš programėlių parduotuvės. Patikrinkite, ar kūrėjas – „Google“.
  - title: Prisijunkite su „Google“ paskyra
    text: |
      Beveik viskam „Gemini“ reikia „Google“ paskyros: išsaugotiems pokalbiams, nuotraukoms, balsui.

      Turite „Gmail“ arba „Android“ telefoną? Vadinasi, paskyrą jau turite. Paspauskite **Prisijungti** ir pasirinkite savo paskyrą.

      „Gemini“ nemokama. Banko kortelės ji neprašo.
    image:
      src: media/shared/ai/chat-sign-up.svg
      alt: Registracijos langas su dviem plačiais mygtukais. Viename – žmogaus ženklas, jau turimai paskyrai. Kitame – vokas, el. pašto adresui. Abu apibrėžti.
    tip: Dar neturite „Google“ paskyros? [Susikurkite el. pašto dėžutę](lesson:01-email). Toje pamokoje ją ir susikursite. Siūlo mokamą planą? Jo nereikia. Uždarykite tą langą.
  - title: Užduokite pirmąjį klausimą
    text: |
      Paspauskite teksto laukelį apačioje. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle laukelio dešinėje. Atsakymas atsiras po kelių sekundžių.
    image:
      src: media/shared/ai/chat-send.svg
      alt: DI programėlė, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    text: |
      Kompiuteryje: teksto laukelyje paspauskite mikrofoną ir kalbėkite. Žodžiai virsta tekstu. Išsiųskite jį kaip įprastai.

      Telefono programėlėje „Gemini“: ekrano apačioje paspauskite **Live**. Tai pokalbis balsu. „Gemini“ atsako balsu. Norėdami baigti, paspauskite **Baigti**.

      Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: media/shared/ai/chat-voice.svg
      alt: DI programėlės teksto laukelis. Jo dešinėje kartu apibrėžti mikrofonas ir apvalus mygtukas su garso bangomis.
    tip: '**Live** veikia tik telefono programėlėje, svetainėje jo nėra. „Google“ jį įjungia palaipsniui, todėl jūsų telefone jo dar gali nebūti.'
  - title: Paklauskite apie nuotrauką
    text: |
      „Gemini“ gali pažiūrėti į nuotrauką: augalą, sugedusią detalę, laišką, klaidą ekrane.

      Teksto laukelyje paspauskite pliuso ženklą (**Pridėti failų**). Pasirinkite nuotrauką, kaip rodo ekranas.

      Tada parašykite, ką norite sužinoti, ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/ai/chat-plus.svg
      alt: DI programėlės teksto laukelis. Jo kairėje apibrėžtas pliuso ženklas.
    tip: 'Tam skirta visa pamoka, kurios pavyzdys – laiškas: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Prieš siųsdami pažiūrėkite į nuotrauką. Uždenkite vardus, adresus ir dokumentų numerius, kurių „Gemini“ nereikia.
  - title: Išjunkite DI mokymą iš savo pokalbių
    text: |
      Jei nieko nekeičiate, „Google“ gali naudoti jūsų pokalbius savo DI mokyti. Tai galima išjungti. Pokalbiai lieka kaip buvę.

      Kompiuteryje: paspauskite **Nustatymai**, tada **„Gemini“ istorija**. Telefono programėlėje: paspauskite meniu, tada **Nustatymai**, tada **Istorija**.

      Nuimkite varnelę nuo **Pokalbio turinys, įskaitant tekstą ir įkėlimus**. Tada paspauskite **Išjungti**.
    image:
      src: media/shared/ai/chat-training-off.svg
      alt: DI programėlės nustatymai. Jungiklių sąraše pirmasis išjungtas ir apibrėžtas.
    tip: Nenorite jokio pokalbių sąrašo? Lange **„Gemini“ istorija** viršuje paspauskite užrašą, kad istorija įjungta, tada **Išjungti**. „Google“ pokalbius vis tiek laiko apie du mėnesius.
    warning: Dalį pokalbių skaito „Google“ dirbantys žmonės. Jų perskaitytas pokalbis saugomas iki trejų metų. Niekada nerašykite to, ko neturėtų matyti svetimas žmogus.
  - title: Asmeniškiems dalykams – laikinas pokalbis
    text: |
      Laikinas pokalbis nerodomas jūsų pokalbių sąraše ir nenaudojamas DI mokyti.

      Šalia **Naujas pokalbis** paspauskite **Laikinas pokalbis**. Telefone pirmiausia paspauskite meniu. Tada klauskite kaip įprastai.

      Kai iš pokalbio išeinate, jo nebegalima atidaryti.
    image:
      src: media/shared/ai/chat-temporary.svg
      alt: DI programėlė su tuščiu nauju pokalbiu. Viršuje apibrėžtas punktyru nupieštas pokalbio burbulas. Aplink pokalbį – punktyrinė linija.
    explain:
      image: media/shared/explain/not-filed.svg
      alt: Žmogus prie langelio kalbasi su pagalbininku. Kalbos burbulas nupieštas punktyru. Lentynose už pagalbininko – daug aplankų. Vienas mėlynas, ir jis lieka uždarytas.
      lines:
        - Paprastai langelis kiekvieną pokalbį įsega į aplanką su jūsų vardu.
        - Laikinas pokalbis į aplanką neįsegamas. Kai išeinate, jo nebegalima atidaryti.
        - „Google“ savo kopiją vis tiek laiko apie du mėnesius.
        - Taigi į jūsų aplanką nepatenka nieko, bet paslaptis tai nėra.
    tip: „Google“ laikiną pokalbį vis tiek laiko apie du mėnesius, kad paslauga veiktų ir būtų apsaugota.
    warning: Laikinas nereiškia slaptas. Slaptažodžiams, banko kodams ir asmens kodui čia taip pat ne vieta.
  - title: Ištrinkite nebereikalingus pokalbius
    text: |
      Jūsų pokalbių sąrašas yra šoniniame skydelyje. Jei jis paslėptas, viršuje paspauskite meniu.

      Kompiuteryje: užveskite pelę ant pokalbio, paspauskite **Daugiau** (trys taškai), tada **Ištrinti**.

      Telefono programėlėje: paspauskite ir palaikykite pokalbį, tada paspauskite **Ištrinti**.
    image:
      src: media/shared/ai/chat-delete.svg
      alt: Pokalbių sąrašas šoniniame meniu. Skaičiumi 1 pažymėti trys taškai šalia pokalbio. Skaičiumi 2 – eilutė su šiukšliadėže mažame meniu.
    tip: 'Visi pokalbiai iš karto: atidarykite **„Gemini“ istorija**, virš sąrašo paspauskite **Ištrinti**, tada **Visas laikotarpis**.'
    warning: Ištrynus pokalbis pašalinamas iš jūsų paskyros. Pokalbiai, kuriuos „Google“ dirbantys žmonės jau perskaitė, vis tiek lieka saugomi.
---
„Gemini“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Google“ turi ir mokamų planų. Mokytis jų nereikia.

Paveikslėliai – paprasti piešiniai. Tikroje programėlėje žodžių ekrane daugiau, bet mygtukai yra panašiose vietose.

Programėlės dažnai keičiasi. Mygtukas jūsų ekrane vadinasi kitaip? Ieškokite to, kuris daro tą patį.
