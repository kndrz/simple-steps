---
# Facts checked 2026-12-14 on Anthropic's help pages (not learner text):
# - A phone number is required for every new account: a six-digit code by text message, "Verify code",
#   the number cannot be changed later: https://support.claude.com/en/articles/8287232
# - Email sign-in (read by curl 2026-12-19): type the address, "Continue with email"; an email with the
#   subject "Secure link to log in to Claude.ai" brings a login link; opened on another device, the link
#   shows a code to type on the first one; opened on the same device, it opens Claude already signed
#   in ("automatically redirected to your logged-in Claude account", read 2026-12-20); or "Continue with Google":
#   https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
# - Cookie window (short version line 1, step 1): claude.ai sets a consent cookie
#   (anthropic-consent-preferences) beside analytics and marketing cookies, so an EU visitor is asked
#   first: https://privacy.claude.com/en/articles/10023541-what-cookies-does-anthropic-use (read
#   2026-12-19). Its keys, read live signed out (lt-LT and en-GB, 2026-12-20, clarity round 3): phone
#   "Customize" / "Reject" / "Accept", computer "Customize cookie settings" / "Reject all cookies" /
#   "Accept all cookies"; the lesson names **Reject**, the start of both. On Android a card "Get the app"
#   with a black "Download" key (it opens the app store) sits above the form: step 1 says not to press it.
# - 18 or older: https://support.claude.com/en/articles/15171100-age-assurance-on-claude
# - Voice mode on every plan, the free one included: on the web a sound wave symbol in the lower right
#   corner of the chat window and "Stop"; in the phone app the sound wave symbol next to the microphone;
#   spoken language under Settings > Capabilities > Voice; the list of voice languages (read
#   2026-12-18 and 2026-12-20) has Latvian and Estonian but not Lithuanian ("Languages other than English
#   are in beta"; "voice mode may start in your device's language"), so step 4 promises no Lithuanian
#   spoken answer: https://support.claude.com/en/articles/11101966-use-voice-mode
# - Photos: "+" in the lower left corner of the chat box, "Add files or photos"; phone app: "+", then
#   "Camera", "Photos" or "Files": https://support.claude.com/en/articles/8241126-upload-files-to-claude
# - Training: your name > Settings > Privacy > the switch under "Help Improve our AI models" (older
#   pages call it "Help improve Claude"):
#   https://privacy.claude.com/en/articles/12109829-how-do-i-change-my-model-improvement-privacy-settings
# - Kept up to 5 years for training when allowed; feedback (thumbs) kept 5 years; a deleted chat is
#   erased from the back end within 30 days:
#   https://privacy.claude.com/en/articles/10023548-how-long-do-you-store-my-data
# - Incognito chat: the ghost icon in the upper right corner of a new chat, a black border and the
#   label "Incognito chat", "x" to close; not in the history, not used for training, kept 30 days, on
#   every plan; the ghost shows "When starting a new chat", so step 7 starts one with the plus sign
#   first: https://support.claude.com/en/articles/12260368-use-incognito-chats
# - Delete: "⋮" > Delete > Delete (web); touch and hold > Delete (iPhone); open the chat, "⋮" > Delete
#   (Android); several: claude.ai/recents, "⋮" > Select > Select all > Delete:
#   https://support.claude.com/en/articles/8230524-delete-or-rename-a-conversation
# - Claude's menus do not exist in Lithuanian (11 languages, none of them Lithuanian), so the bold
#   button names are the English ones a Lithuanian reader sees, each with what it does:
#   https://support.claude.com/en/articles/10769299-what-languages-does-claude-support
# - Not read off a real screen (nobody signed up to write this lesson): the words on the sign-up
#   buttons. Check them: capture/manual/ai-providers.md.
# - claude.ai answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of Claude's own layout without its words (public/media/shared/claude/). A person may
#   replace them with real screenshots: capture/manual/ai-providers.md.
id: 18-claude
status: published
unverified: the sign-in page and its cookie window were read live, signed out (2026-12-20); everything after the login link (the phone number, Verify code) and every signed-in screen come from Anthropic's help pages; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 18
group: ai
title: Pradėkite su „Claude“
summary: Atsidarykite „Claude“, susikurkite nemokamą paskyrą, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite DI mokymą iš savo pokalbių ir išmokite juos ištrinti.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - „Claude“ – bendrovės „Anthropic“ DI programėlė, su paskyra nemokama. Žemiau paspauskite **Atidaryti claude.ai**. Langas apie slapukus? Paspauskite atmetimo mygtuką (**Reject**).
  - Registracijai reikia el. pašto adreso ir mobiliojo telefono kodui gauti. Turite būti bent 18 metų.
  - Klauskite paprastais žodžiais. Rašykite, pridėkite nuotrauką (pliuso ženklas) arba kalbėkite angliškai (mygtukas su garso bangomis).
  - 'Išjunkite DI mokymą iš savo pokalbių: nustatymai (**Settings**), privatumas (**Privacy**), DI mokymo jungiklis (**Help improve our AI models**).'
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Asmeniškam klausimui rinkitės inkognito pokalbį (vaiduoklio ženklas).
open: https://claude.ai
explain:
  image: media/shared/explain/counter-third.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Trečiasis, po trikampiu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Claude“ – vienas iš keturių langelių. Šis priklauso „Anthropic“.
    - Čia aptarnaujami tik užsiregistravusieji – su el. pašto adresu ir mobiliuoju telefonu.
    - Langelis jūsų pokalbius deda į aplanką, kad vėliau galėtumėte tęsti.
    - Ar jis iš to aplanko mokosi, lemia jungiklis. Patikrinkite jį pirmą dieną.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the national e-ID codes, "Smart-ID"
steps:
  - title: Atsidarykite „Claude“
    kind: do
    open: {url: https://claude.ai, name: Claude}
    text: |
      „Claude“ – bendrovės „Anthropic“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Paspauskite **Atidaryti claude.ai**: „Claude“ atsivers naujame skirtuke. Langas apie slapukus? Paspauskite atmetimo mygtuką (**Reject**). Programėlės atsisiuntimo („Download“) nespauskite.
    image:
      src: media/shared/claude/open.svg
      alt: 'Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta claude.ai. Po ja – „Claude“ prisijungimo puslapis: mygtukas jau turimai paskyrai, laukelis el. pašto adresui ir tamsus mygtukas.'
    tip: Vėliau telefone galite įsidiegti programėlę. Programėlių parduotuvėje ji vadinasi „Claude by Anthropic“. Yra programėlių panašiais pavadinimais.
  - title: Susikurkite nemokamą paskyrą
    kind: do
    away: notice
    text: |
      Įrašykite el. pašto adresą (1) ir paspauskite **Continue with email** (2). Pašte atidarykite laišką, paspauskite nuorodą ir tęskite atsivėrusiame puslapyje.

      Tada įrašykite mobiliojo telefono numerį ir gautą SMS kodą. Paspauskite **Verify code**.
    image:
      src: media/shared/claude/sign-up.svg
      alt: „Claude“ prisijungimo puslapis. 1 žymi laukelį el. pašto adresui, 2 – tamsų mygtuką po juo. Mygtukas „Google“ paskyrai virš jų nepažymėtas.
      marked: [Continue with email]
    tip: |
      Laiško tema – „Secure link to log in to Claude.ai“. Turite „Google“ paskyrą? Vietoj el. pašto galite paspausti **Continue with Google**. Laišką atidarėte kitame įrenginyje? Nuoroda parodys kodą: įrašykite jį ten, kur registruojatės.

      SMS kodas (šeši skaitmenys) atėjo į šį telefoną? Perskaitykite jį pranešime ekrano viršuje, žinutės neatidarę. Paskyra nemokama, bet turite būti bent 18 metų. Dar neturite el. pašto adreso? [Pirmiausia susikurkite](lesson:01-email). Siūlo mokamą planą? Jo nereikia.
    warning: 'Numerio vėliau pakeisti negalima: nurodykite savo.'
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle laukelio dešinėje.
    image:
      src: media/shared/claude/send.svg
      alt: „Claude“ puslapis, teksto laukelyje parašytas klausimas. Laukelio apatiniame dešiniajame kampe apibrėžtas mygtukas su rodykle.
    tip: Atsakymas atsiras po kelių sekundžių. Per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Lietuviškai balsu „Claude“ dar nekalba: kalbėkite angliškai arba praleiskite šį žingsnį. Teksto laukelyje paspauskite mygtuką su garso bangomis ir kalbėkite. Baigti naršyklėje – **Stop**.

      Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: media/shared/claude/voice.svg
      alt: „Claude“ puslapis. Teksto laukelio apatiniame dešiniajame kampe apibrėžtas mygtukas su garso bangomis.
      marked: [garso bangomis]
    tip: 'Telefono programėlėje šis mygtukas yra šalia mikrofono. Lietuvių kalbos „Anthropic“ balso kalbų sąraše dar nėra. „Claude“ jus girdi klaidingai? Tada rašykite. Kalbėjimo kalba nustatoma čia: nustatymai (**Settings**), galimybės (**Capabilities**), balsas (**Voice**).'
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      Paspauskite pliuso ženklą (**+**) (1), tada failų pridėjimą (**Add files or photos**) (2). Pasirinkite nuotrauką.

      Parašykite klausimą ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/claude/plus.svg
      alt: „Claude“ puslapis, po teksto laukeliu atidarytas pliuso ženklo meniu. 1 – pliuso ženklas laukelio apatiniame kairiajame kampe. 2 – pirmoji meniu eilutė su sąvaržėle.
      marked: [+, Add files or photos]
    tip: '„Claude“ gali pažiūrėti į augalą, sugedusią detalę, laišką ar klaidą ekrane. Telefono programėlėje po pliuso ženklo pasirinkite kamerą (**Camera**) arba nuotraukas (**Photos**). Tam skirta visa pamoka, kurios pavyzdys – laiškas: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Prieš fotografuodami uždenkite vardus, adresus ir dokumentų numerius, kurių nereikia.
  - title: Išjunkite DI mokymą iš savo pokalbių
    kind: do
    text: |
      Telefone pirmiausia atverkite meniu viršuje kairėje. Šoninio meniu apačioje paspauskite savo vardą (1), tada nustatymus (**Settings**) (2) ir privatumą (**Privacy**) (3).

      Išjunkite DI mokymo jungiklį (**Help improve our AI models**) (4).
    image:
      src: media/shared/claude/settings.svg
      alt: „Claude“ nustatymai. 1 – jūsų vardas šoninio meniu apačioje. 2 – eilutė su krumpliaračiu mažame meniu. 3 – skyrius su skydo ženklu. 4 – pirmasis jungiklis, dar įjungtas, apibrėžtas.
      marked: [Settings, Privacy, Help improve our AI models]
    tip: Kol jungiklis įjungtas, „Anthropic“ gali naudoti jūsų pokalbius savo DI mokyti ir laikyti juos iki penkerių metų. Išjungus pokalbiai lieka kaip buvę.
    warning: Paspaudus nykštį po atsakymu, „Anthropic“ tą pokalbį saugo penkerius metus.
  - title: Asmeniškiems dalykams – laikinas pokalbis
    kind: do
    text: |
      Meniu viršuje paspauskite pliuso ženklą (telefone meniu pirma atverkite). Tada viršuje dešinėje paspauskite vaiduoklio ženklą (1): atsiras juodas rėmelis ir užrašas **Incognito chat** (2).

      Baigę paspauskite **x** (3): pokalbis dings.
    image:
      src: media/shared/claude/temporary.svg
      alt: 'Du „Claude“ puslapiai, tarp jų rodyklė. Pirmajame 1 – apibrėžtas vaiduoklio ženklas viršuje dešinėje. Antrajame pokalbis apvestas juodu rėmeliu: 2 – užrašas viršuje kairėje, 3 – x viršuje dešinėje.'
      marked: [Incognito chat, x]
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Dvi eilutės. Geltonas kalbos burbulas su rodykle į jūsų mėlyną aplanką, ant rodyklės – raudonas kryžiukas. Apačioje tas pats burbulas su rodykle į įmonės pastatą.
      lines:
        - Paprastai langelis kiekvieną pokalbį įsega į aplanką su jūsų vardu.
        - Inkognito pokalbis į aplanką neįsegamas. Kai jį uždarote, jo nebelieka jūsų sąraše.
        - „Anthropic“ savo kopiją vis tiek laiko 30 dienų.
        - Taigi į jūsų aplanką nepatenka nieko, bet paslaptis tai nėra.
    tip: Laikiną pokalbį „Claude“ vadina inkognito pokalbiu. Jis neišsaugomas jūsų pokalbių sąraše ir nenaudojamas DI mokyti. „Anthropic“ jį vis tiek laiko 30 dienų.
    warning: 'Inkognito nereiškia slaptas: slaptažodžių ir kodų čia irgi nerašykite.'
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      Telefone pirmiausia atverkite šoninį meniu: mygtuką viršuje kairėje.

      Šalia pokalbio paspauskite tris taškus (**⋮**) (1), tada ištrynimą (**Delete**) (2) ir dar kartą **Delete**. Kompiuteryje taškai atsiranda, kai pelė yra ant pokalbio.
    image:
      src: media/shared/claude/delete.svg
      alt: „Claude“ pokalbių sąrašas šoniniame meniu. Skaičiumi 1 – apibrėžti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
      marked: [⋮, Delete]
    tip: |
      „Claude“ programėlėje: „iPhone“ telefone paspauskite ir palaikykite pokalbį, tada **Delete**. „Android“ telefone atidarykite pokalbį, viršuje dešinėje paspauskite **⋮**, tada **Delete**. „Anthropic“ ištrintą pokalbį iš savo sistemų ištrina per 30 dienų.

      Keli iš karto, kompiuteryje: atsidarykite [claude.ai/recents](https://claude.ai/recents). Šalia pokalbio paspauskite **⋮**, tada **Select**, **Select all** ir **Delete**.
    warning: Ištrinto pokalbio susigrąžinti negalima.
---
„Claude“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Anthropic“ turi ir mokamų planų. Mokytis jų nereikia.

Paveikslėliai – „Claude“ ekrano piešiniai be užrašų. Pažymėta vieta – ta, kurią reikia spausti.

Programėlės dažnai keičiasi. Mygtukas jūsų ekrane vadinasi kitaip? Ieškokite to, kuris daro tą patį.

„Claude“ meniu lietuvių kalba nėra. Mygtuką vadiname lietuviškai, o skliaustuose rašome jo užrašą anglų kalba, kurį matysite ekrane: nustatymai (**Settings**). Rašyti jam galite lietuviškai.
