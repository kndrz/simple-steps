---
# Facts checked 2026-12-14 on OpenAI's help pages (not learner text):
# - Works before you create an account "in supported countries, including in Europe"; logged out there
#   is one chat and nothing is saved: https://help.openai.com/en/articles/9125172
# - Voice: "Dictate" and "Start Voice" in the message box on the web, the Voice icon (sound waves) in
#   the phone app, the exit control ends it; limited on the free plan, counted over 24 hours:
#   https://help.openai.com/en/articles/9617425-chatgpt-voice-mode-faq
# - Photos: the + icon, then "Add photos & files"; free plans included:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq
# - Training: profile menu > Settings > Data controls > "Improve the model for everyone" (on by default
#   on personal plans; signed out, the choice is saved in that browser only; a thumbs up or down may
#   still send the whole chat): https://help.openai.com/en/articles/7730893-data-controls-faq
# - Temporary chat ("Temporary" or "Temporary chat"): not in the history, not used for training, a
#   copy may be kept up to 30 days: https://help.openai.com/en/articles/8914046-temporary-chat-faq
# - Delete: ••• > Delete > "Delete chat" (web); press and hold > Delete (phone app). All chats: Settings >
#   Data controls > "Delete all" (web), "Delete all chats" (iOS app), "Clear chat history" (Android app).
#   Erased from OpenAI's systems within 30 days. Archive only hides:
#   https://help.openai.com/en/articles/8809935-how-to-delete-and-archive-chats-in-chatgpt
# - Re-read 2026-12-18 (data controls, temporary chat, delete): on the web the profile menu opens
#   Settings; in the phone apps "Open the sidebar" first; signed out, "open Settings"; for Temporary
#   "On mobile, select the message box if you don't see the option", and check the label before typing.
#   Not on a help page: in a phone's browser the side menu is closed and opens with the button with
#   two lines at the top left; the new chat key is a pencil.
# - Lithuanian is in OpenAI's list of languages for menus (Settings > General > App language):
#   https://help.openai.com/en/articles/8357869-how-to-change-your-language-setting-in-chatgpt
# - Lithuanian labels read 2026-12-19 from chatgpt.com's lt message catalog (the page's
#   <link id="page-catalog">, then https://chatgpt.com/cdn/assets/startup-v2/optimized/assets/lt.09c6f286e3.json;
#   the hash in the name changes), each matched to its English defaultMessage by message id:
#   Registruotis / Registruotis nemokamai (Sign up / Sign up for free; ids from the offer and desktop
#   screens, so less sure), Diktuoti (Dictate), Pradėti pokalbį balsu (Start Voice), Pridėti nuotraukų ir
#   failų (Add photos & files), Nuostatos (Settings; the settings screen's own name, the profile menu's
#   line not seen), Duomenų valdymas (Data controls), Tobulinti modelį visiems (Improve the model for
#   everyone), Laikinas pokalbis (Temporary chat; no string for the short "Temporary"), Ištrinti /
#   Ištrinti pokalbį (Delete / Delete chat), Ištrinti viską / Ištrinti visus pokalbius (Delete all /
#   Delete all chats), Archyvuoti (Archive). No Lithuanian string for "Open sidebar" or the Android app's
#   "Clear chat history": the text says what those look like or do. Nobody saw the Lithuanian screen
#   signed in.
# - Read live 2026-12-20 (clarity round 3, signed out, lt-LT and en-GB, phone, iPhone and computer):
#   a phone shows only „Prisijungti“ / "Log in" at the top right (it opens „Prisijungti arba užsiregistruoti“:
#   „Tęsti su „Google““, „Tęsti su „Apple““, „Tęsti su telefonu“, an email field, „Tęsti“; no Microsoft);
#   a computer shows „Prisijungti“ and „Registruotis nemokamai“ / "Sign up for free" (step 2). The dictation
#   bar: a cross at the left, the wave line, the square „Stabdyti įrašymą“ / "Stop recording", then a blue
#   arrow „Pateikti padiktuotą tekstą“ / "Submit dictation" that sends at once (step 4). The + menu: on an
#   Android phone „Kamera“ / „Nuotraukos“ / „Failai“ (Camera / Photos / Files); on an iPhone the + opens the
#   phone's own photo chooser at once, no ChatGPT menu; on a computer „Pridėti nuotraukų“ / "Add photos"
#   (paper clip, first line), „Paieška saityn“ / "Web search", then greyed lines (step 5; signed in, OpenAI's
#   help says "Add photos & files"). Settings signed out: a phone's side menu has a gear without a word at
#   its foot (aria „Nuostatos“) > „Bendra“, „Duomenų valdymas“ > the switch „Patobulinti modelį visiems“ /
#   "Improve the model for everyone"; a computer's side menu has the line „Nuostatos“ with a gear, and its page
#   shows the switch under the heading „Duomenų valdymas“. Signed out the switch was already off (aria-checked
#   false, lt and en, with and without rejecting cookies), so step 6 says "already off? leave it". Signed out
#   there is no temporary-chat button and no chat list (steps 7, 8 say: skip). The signed-in words (your
#   name, the profile menu's line, whether the switch then says „Tobulinti“ as in the catalog, „Laikinas
#   pokalbis“, „Ištrinti“, „Ištrinti pokalbį“, „Archyvuoti“) are still the catalog's: unverified: stays.
# - Cookie window (short line 1, step 1): chatgpt.com on a phone, signed out, from the EU, checked
#   2026-12-19: „Naudojame slapukus“, keys „Atmesti nebūtinus“ / „Priimti visus“.
# - Dictation (step 4), read 2026-12-19 in chatgpt.com's shipped code (the message box's dictation bar,
#   icons stop-fill and xmark): while it records, a wave line with a filled square, „Stabdyti diktavimą“
#   ("Stop dictation": the words go into the text field to check), and a cross, „Atšaukti diktavimą“
#   ("Cancel dictation": the recording is thrown away). The help page says only "Select the microphone
#   icon (Dictate) to record a message ... You can edit the text before you send it":
#   https://help.openai.com/en/articles/12168547-voice-dictation-faq. The voice page above now opens
#   https://help.openai.com/en/articles/20001274-chatgpt-voice ("Select the exit control to end").
# - Temporary chat (step 7): the button is a dotted speech bubble without words; once it is on, the
#   screen says „Laikinas pokalbis“ (message id chatgptConversations.home.temporaryHero).
# - A thumbs up or down: "the entire conversation associated with that feedback may be used to train
#   OpenAI models" (https://help.openai.com/en/articles/7730893, re-read 2026-12-19).
# - Not read off a real screen: the words on the sign-up buttons, what the sign-up asks for and the
#   place of "Temporary"; also what the sign-up asks for (an email code?), the side-menu button of a
#   phone's browser (two lines?), the three dots there and the shape of the voice exit button (a cross?).
# - chatgpt.com answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of ChatGPT's own layout without its words (public/media/shared/chatgpt/). A person may
#   replace them with real screenshots: capture/manual/ai-providers.md.
id: 16-chatgpt
status: published
unverified: the first page, the sign-up window, the photo menu and the settings were read live, signed out (2026-12-20); what the sign-up asks for, your name and the profile menu, the switch's name when signed in, the place of Temporary and the delete words come from OpenAI's help pages and its message catalog; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 16
group: ai
title: Pradėkite su „ChatGPT“
summary: Atsidarykite „ChatGPT“, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite DI mokymą iš savo pokalbių ir išmokite juos ištrinti.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-14
short:
  - „ChatGPT“ – bendrovės „OpenAI“ DI programėlė. Klausti raštu nemokama. Žemiau paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.
  - Nemokama paskyra išsaugo jūsų pokalbius. Be jos klausti irgi galima, bet niekas neišsaugoma.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (mikrofonas) arba pridėkite nuotrauką (pliuso ženklas).
  - 'Išjunkite DI mokymą: **Nuostatos**, **Duomenų valdymas**, **Patobulinti modelį visiems**.'
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Asmeniškam klausimui rinkitės laikiną pokalbį.
open: https://chatgpt.com
explain:
  image: media/shared/explain/counter-first.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Pirmasis, po apskritimu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „ChatGPT“ – vienas iš keturių langelių toje pačioje salėje, pats žinomiausias.
    - Čia galima klausti ir nepasisakius, kas esate. Tada jūsų pokalbių aplanko nėra.
    - Su nemokama paskyra langelis tokį aplanką turi, kad vėliau galėtumėte tęsti.
    - Iš to aplanko jis dar ir mokosi, kol neuždraudžiate. Pamokoje parodyta, kur.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the national e-ID codes, "Smart-ID"
steps:
  - title: Atsidarykite „ChatGPT“
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ – bendrovės „OpenAI“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Paspauskite **Atidaryti chatgpt.com**: „ChatGPT“ atsivers naujame skirtuke. Jo adresas – chatgpt.com (pažymėta paveikslėlyje). Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.
    image:
      src: media/shared/chatgpt/open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta chatgpt.com. Po ja – „ChatGPT“ puslapis su teksto laukeliu klausimui.
    tip: 'Šiai pamokai likite naršyklėje. Programėlę galite įsidiegti vėliau: parduotuvėje patikrinkite, ar kūrėjas – „OpenAI“. Yra programėlių panašiais pavadinimais.'
  - title: Susikurkite nemokamą paskyrą
    kind: do
    away: notice
    text: |
      Nemokama paskyra išsaugo jūsų pokalbius. Paspauskite **Registruotis nemokamai** (1). Telefone jo nėra: spauskite **Prisijungti**, tinka ir naujai paskyrai.

      Lange (2) įrašykite el. pašto adresą arba rinkitės „Google“ ar „Apple“. Ekranas paklaus vardo ir gimimo datos. Gali tekti įrašyti kodą iš el. pašto.
    image:
      src: media/shared/chatgpt/sign-up.svg
      alt: „ChatGPT“ puslapis. Skaičiumi 1 pažymėtas registracijos mygtukas viršuje dešinėje. Skaičiumi 2 – atsidaręs langas su trimis prisijungimo būdais ir laukeliu el. pašto adresui.
      marked: [Registruotis nemokamai]
    tip: Klausti galima ir be paskyros, bet tada niekas neišsaugoma. Dar neturite el. pašto adreso? [Pirmiausia susikurkite](lesson:01-email). Siūlo mokamą planą? Jo nereikia. Uždarykite tą langą.
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį ir parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite apvalų mygtuką su rodykle.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas atsiras po kelių sekundžių. Per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Paspauskite mikrofoną (1) ir pasakykite klausimą. Tada paspauskite kvadratėlį (2), ne mėlyną rodyklę: žodžiai atsiras teksto laukelyje. Patikrinkite juos ir išsiųskite.

      Pirmą kartą leiskite naudotis mikrofonu.
    image:
      src: media/shared/chatgpt/voice.svg
      alt: 'Du „ChatGPT“ puslapiai. Kairėje 1 žymi mikrofoną teksto laukelyje. Dešinėje, kol kalbate, laukelį užpildo banguota linija; 2 žymi apvalų mygtuką su kvadratėliu jo gale.'
    tip: |
      Mėlyna rodyklė žodžius išsiunčia iš karto, nepatikrintus. Kryželis įrašą išmeta. Užvedus pelę, mikrofonas rodo užrašą **Diktuoti**, garso bangos – **Pradėti pokalbį balsu**. Kompiuteris be mikrofono? Šį žingsnį praleiskite.

      Apvalus mygtukas su garso bangomis šalia mikrofono pradeda pokalbį balsu. Jį baigia išėjimo mygtukas (dažnai kryželis). Pokalbyje balsu „ChatGPT“ atsako garsiai. Nemokamame plane pokalbis balsu turi dienos limitą. Kai jį pasieksite, „ChatGPT“ apie tai praneš. Rašyti galima toliau.
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      Paspauskite pliusą (**+**) (1), tada **Nuotraukos** (2). „iPhone“ vietoj to rodo savo meniu. Kompiuteryje – pirma eilutė, **Pridėti nuotraukų**. Pasirinkite nuotrauką.

      Parašykite klausimą ir išsiųskite, pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/chatgpt/phone-plus.svg
      alt: 'Telefonas, jo naršyklėje – „ChatGPT“, viršuje – chatgpt.com. Dešinėje padidinta ekrano apačia: 1 – pliuso ženklas prie teksto laukelio, 2 – antroji meniu eilutė su paveikslėliu.'
      marked: [+, Nuotraukos]
    tip: 'Kompiuterio meniu eilutė **Pridėti nuotraukų** turi sąvaržėlę. Prisijungus ji gali vadintis **Pridėti nuotraukų ir failų**. „iPhone“ meniu rinkitės nuotraukų biblioteką. „ChatGPT“ gali pažiūrėti į augalą, sugedusią detalę, laišką ar klaidą ekrane. Tam skirta visa pamoka, kurios pavyzdys – laiškas: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Pirma uždenkite vardus, adresus ir dokumentų numerius.
  - title: Išjunkite DI mokymą iš savo pokalbių
    kind: do
    text: |
      Telefone atverkite šoninį meniu: du brūkšniai viršuje kairėje.

      Paspauskite savo vardą (1) ir **Nuostatos** (2). Be paskyros spauskite krumpliaratį. **Duomenų valdymas** (3): išjunkite **Patobulinti modelį visiems** (4). Jau išjungtas? Palikite.
    image:
      src: media/shared/chatgpt/settings.svg
      alt: „ChatGPT“ nuostatos. 1 – jūsų vardas šoninio meniu apačioje. 2 – eilutė su krumpliaračiu mažame meniu. 3 – skyrius su duomenų ženklu. 4 – pirmasis jungiklis, dar įjungtas, apibrėžtas.
      marked: [Nuostatos, Duomenų valdymas, Patobulinti modelį visiems]
    tip: 'Be paskyros jungiklis galioja tik toje naršyklėje, su paskyra – visuose įrenginiuose. Telefone krumpliaratis be užrašo yra šoninio meniu apačioje, kompiuteryje tai eilutė **Nuostatos**. Jei nieko nekeičiate, „OpenAI“ gali naudoti jūsų pokalbius savo DI mokyti. Išjungus pokalbiai ir visa kita lieka kaip buvę.'
    warning: Nykštys po atsakymu vis tiek leidžia „OpenAI“ mokytis iš to pokalbio.
  - title: Asmeniškiems dalykams – laikinas pokalbis
    kind: do
    text: |
      Telefone atverkite šoninį meniu: du brūkšniai viršuje kairėje. Paspauskite pieštuką (1), tada punktyrinį debesėlį (2). Nėra? Spauskite teksto laukelį.

      Klauskite, kai parašyta **Laikinas pokalbis**. Be paskyros jo nėra: praleiskite.
    image:
      src: media/shared/chatgpt/temporary.svg
      alt: „ChatGPT“ puslapis su tuščiu nauju pokalbiu. 1 – apibrėžtas pieštukas naujam pokalbiui šoniniame meniu. 2 – viršuje dešinėje apibrėžtas punktyru nupieštas pokalbio burbulas.
      marked: [pieštuką, punktyrinį debesėlį]
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Dvi eilutės. Geltonas kalbos burbulas su rodykle į jūsų mėlyną aplanką, ant rodyklės – raudonas kryžiukas. Apačioje tas pats burbulas su rodykle į įmonės pastatą.
      lines:
        - Paprastai langelis kiekvieną pokalbį įsega į aplanką su jūsų vardu.
        - Laikinas pokalbis į aplanką neįsegamas. Kai išeinate, jo nebelieka jūsų sąraše.
        - „OpenAI“ savo kopiją vis tiek gali laikyti iki 30 dienų.
        - Taigi į jūsų aplanką nepatenka nieko, bet paslaptis tai nėra.
    tip: 'Laikinas pokalbis neišsaugomas jūsų pokalbių sąraše ir nenaudojamas DI mokyti. Kai išeinate, jis dingsta iš jūsų ekrano. „OpenAI“ saugumo sumetimais vis tiek gali laikyti kopiją iki 30 dienų.'
    warning: 'Laikinas nereiškia slaptas: slaptažodžių ir kodų nerašykite ir čia.'
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      Pokalbiai – šoniniame meniu. Telefone pirma atverkite jį: du brūkšniai viršuje kairėje. Kompiuteryje užveskite pelę ant pokalbio.

      Paspauskite tris taškus (1), **Ištrinti** (2) ir patvirtinkite: **Ištrinti pokalbį**. Be paskyros sąrašo nėra: praleiskite.
    image:
      src: media/shared/chatgpt/delete.svg
      alt: „ChatGPT“ pokalbių sąrašas šoniniame meniu. Skaičiumi 1 – apibrėžti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
      marked: [tris taškus, Ištrinti]
    tip: 'Telefone trijų taškų nematote? Paspauskite ir palaikykite pokalbio pavadinimą, tada pasirinkite ištrynimą ir patvirtinkite. Taip ir „ChatGPT“ programėlėje. Ištrintą pokalbį „OpenAI“ per 30 dienų ištrina iš savo sistemų. Visi pokalbiai iš karto: **Nuostatos**, **Duomenų valdymas**, tada **Ištrinti viską** (atkurti jų nebus galima). Programėlėje ieškokite **Ištrinti visus pokalbius** arba mygtuko, kuris išvalo pokalbių istoriją.'
    warning: '„Archyvuoti“ pokalbį tik paslepia, bet neištrina.'
---
„ChatGPT“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „ChatGPT“ turi ir mokamų planų. Mokytis jų nereikia.

Paveikslėliai – „ChatGPT“ ekrano piešiniai be užrašų, kaip jis atrodo kompiuteryje. Pažymėta vieta – ta, kurią reikia spausti.

Mygtukus vadiname taip, kaip juos rodo lietuviškas „ChatGPT“. Programėlės dažnai keičiasi. Jūsų ekrane mygtukas vadinasi kitaip? Ieškokite to, kuris daro tą patį.
