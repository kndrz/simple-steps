---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); Microsoft's pages name both, and copilot.cloud.microsoft too.
# - The Open key goes to copilot.com (2026-12-19; it was copilot.microsoft.com, which redirects there).
# - First visit, signed out (Chromium without an account from the EU, lt-LT and en-GB, 2026-12-19):
#   copilot.com shows a page "Sign into Copilot", not the chat. On a computer it has a black "Sign in"
#   button; on a phone (412 px) a round account button at the top right whose label "Sign in" is hidden
#   (aria-label "Sign in"), "Download the app" (opens the app store) and sometimes "Upgrade Copilot".
#   Its FAQ says "Microsoft Copilot is free with a signed-in Microsoft account", while the help page above
#   still says sign-in isn't required. Maybe an effect of a data-centre address: check on a real phone
#   at home (capture/manual/ai-providers.md). Steps 1 and 2 name these buttons; nothing else relies on it.
#   Seen again 2026-12-20 (clarity round 3, lt-LT and en-GB, phone, iPhone and computer): only "Sign into
#   Copilot", and its "Go to Chat" also leads to login.microsoftonline.com. So step 7 no longer sends the
#   learner to sign out to ask in private (they may find no chat at all and must sign in again): it asks
#   signed in, then deletes that chat in step 8, a way that works either way.
#   Its sign-in link opens login.microsoftonline.com ("Neturite paskyros? Susikurkite!", "Tolyn"); the step 2
#   picture is that page, reached through copilot.com's own key (capture/19-copilot.ts, 2026-12-20).
# - Cookie strip (step 1 text): copilot.com shows Microsoft's strip "Accept" / "Reject" / "Manage cookies",
#   in English also for a Lithuanian browser (Chromium without an account, lt-LT, checked 2026-12-19).
# - A new Copilot app for web, desktop and phones since 2026-08-18. Its controls: Settings >
#   Personalization > "Saved memories" ("Manage" > "Delete all memories"), "One shared experience",
#   "Web search", "Allow ads personalization". Delete one chat: Chats list > "...More" > "Delete":
#   https://support.microsoft.com/en-us/privacy/microsoft-copilot/privacy-controls
# - "Prompts, responses, and your file contents when using the Microsoft Copilot app aren't used to
#   train foundation models": https://support.microsoft.com/en-us/privacy/microsoft-copilot/activity-history
# - The older app: profile > Privacy > "Training on conversation activity" and "Training on voice
#   conversations": https://support.microsoft.com/en-us/microsoft-copilot/microsoft-copilot-privacy-controls
# - Signed out: no personalization, and no training on those chats (written for the older app):
#   https://support.microsoft.com/en-us/topic/privacy-faq-for-microsoft-copilot-27b3a435-8dc9-4b55-9a4b-58eeb9647a7f
# - Delete everything: the privacy dashboard (account.microsoft.com/privacy) > Copilot > "Your Copilot app
#   activity history" > "Copilot apps" (copilot.microsoft.com) and "Copilot in Microsoft 365 apps" (it holds
#   "Chat in the Microsoft Copilot app") > "Delete all activity history" > "Clear" (read 2026-12-20; which one
#   holds copilot.com's chats in the renewed app is not said, so the step 8 tip names both):
#   https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard
# - Voice: "Select the Voice icon in the message composer", the Microphone icon mutes, the X icon ends,
#   sessions have a time limit (read again 2026-12-20); Lithuanian is in the list of spoken languages for personal accounts:
#   https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot
#   https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot
# - No temporary or private chat is described on any of these pages (step 7 says so).
# - Button names: Microsoft's Lithuanian help pages (the same addresses with lt-lt) are machine
#   translated ("Išsaugoti prisiminimai") and cannot be trusted for the words on the screen. So the
#   text says what each button does and gives Microsoft's English name in bold. Whoever sees the
#   Lithuanian screen replaces them (capture/manual/ai-providers.md). "Parametrai" is the word
#   Microsoft's Lithuanian programs use for Settings.
# - Not on a help page: the words on the sign-in button (read live instead), the plus sign and its menu
#   (the consumer page "File upload in Microsoft Copilot" now opens a page on file formats, 2026-12-20).
#   So reviewed: stays at 2026-12-14: **+** was not confirmed again in round 3.
# - Pictures: step 2 is Microsoft's real sign-in page, made by capture/19-copilot.ts in each language.
#   copilot.microsoft.com sends a script to a page for companies, and nobody signed up: the other
#   pictures are drawings of Copilot's own layout without its words (public/media/shared/copilot/).
#   Where the settings and your name sit is drawn as in the app before the renewal: check it on a
#   real screen (capture/manual/ai-providers.md).
id: 19-copilot
status: published
unverified: copilot.com's first page and Microsoft's sign-in page were read live, signed out (2026-12-20); what follows Tolyn, the plus sign and its menu, and where your name, the settings and the new-chat pencil (step 7) sit come from Microsoft's help pages and the older app; nobody signed in to write this lesson (capture/manual/ai-providers.md)
order: 19
group: ai
title: Pradėkite su „Copilot“
summary: Atsidarykite „Microsoft Copilot“, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite tai, ką jis apie jus kaupia, ir išmokite ištrinti pokalbius.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-20
short:
  - „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausti raštu nemokama. Žemiau paspauskite **Atidaryti copilot.com**. Juosta apie slapukus? Paspauskite atmetimo mygtuką (**Reject**).
  - Jis gali atsakyti ir neprisijungus arba pirma paprašyti prisijungti. Nemokama „Microsoft“ paskyra išsaugo jūsų pokalbius ir prideda balsą.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (balso mygtukas) arba pridėkite nuotrauką (pliuso ženklas).
  - „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Vis tiek išjunkite išsaugotus prisiminimus (**Saved memories**) ir reklamos suasmeninimą (**Allow ads personalization**).
  - 'Slaptažodžių ir kortelės PIN kodų DI siųsti nereikia. Laikino pokalbio „Copilot“ neturi: paklausę asmeniško dalyko, tą pokalbį ištrinkite.'
open: https://copilot.com
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Ketvirtasis, po rombu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Copilot“ – vienas iš keturių langelių. Šis priklauso „Microsoft“.
    - Į paprastus klausimus jis gali atsakyti ir neklausdamas, kas esate.
    - Prisijungiate prie „Windows“ ar „Outlook“? Langelis jau saugo jūsų pokalbius.
    - Užrašai apie jus, reklama iš jūsų pokalbių – abu galima išjungti.
steps:
  - title: Atsidarykite „Copilot“
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Paspauskite **Atidaryti copilot.com**: „Copilot“ atsivers naujame skirtuke. Langas apie slapukus? Paspauskite atmetimo mygtuką (**Reject**). Matote „Sign into Copilot“? Prisijungsite 2 žingsnyje.

      Programėlės atsisiuntimo („Download the app“) ir mokamo plano („Upgrade Copilot“) nespauskite.
    image:
      src: media/shared/copilot/open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta copilot.com. Po ja – „Copilot“ puslapis su teksto laukeliu klausimui apačioje.
    tip: 'Programėlę galima įsidiegti ir „Windows“ kompiuteryje bei telefone: tada patikrinkite, ar kūrėjas – „Microsoft“.'
  - title: Prisijunkite su „Microsoft“ paskyra
    kind: do
    away: notice
    text: |
      Paspauskite prisijungimo mygtuką (**Sign in**), telefone – apvalų viršuje dešinėje. Nėra? Jūs prisijungę: spauskite **Padariau, toliau**.

      „Microsoft“ puslapyje **Prisijungti**: turite „Gmail“? Žemiau spauskite **Tęsti naudojant Google**. Nėra paskyros? **Susikurkite!** Kitaip įrašykite asmeninį el. paštą, **Tolyn**.
    image:
      src: third-party/lt/19-copilot/2.webp
      alt: „Microsoft“ puslapis „Prisijungti“. Apibrėžtas laukelis el. pašto adresui, po juo rodyklė rodo į nuorodą „Susikurkite!“. Apačioje apibrėžtas mygtukas „Tęsti naudojant Google“.
      marked: [Susikurkite!, Tęsti naudojant Google]
      unmarked: {Sign in: earlier, Prisijungti: shown, Tolyn: shown}
      credit: Microsoft yra „Microsoft“ įmonių grupės prekių ženklas.
    tip: 'Neprisijungus „Copilot“ gali atsakyti į paprastus klausimus, bet niekas neišsaugoma. Dar neturite el. pašto adreso? Jį susikursite pamokoje „Susikurkite el. pašto dėžutę“, tada grįžkite čia. Siūlo mokamą planą? Jo nereikia. Uždarykite tą pasiūlymą.'
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį ir parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle.
    image:
      src: media/shared/copilot/send.svg
      alt: „Copilot“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas atsiras po kelių sekundžių. Per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje „Pirmasis klausimas dirbtiniam intelektui“.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Balsui reikia būti prisijungus. Teksto laukelio dešinėje paspauskite balso mygtuką: mikrofoną arba garso bangas. Naršyklė paklaus apie mikrofoną: leiskite. Mikrofono nėra? Spauskite **Padariau, toliau**.

      „Copilot“ pasisveikins. Kalbėkite, jis atsakys balsu. Norėdami baigti, paspauskite **X**.
    image:
      src: media/shared/copilot/voice.svg
      alt: „Copilot“ puslapis. Teksto laukelio dešinėje apibrėžtas mikrofono mygtukas.
      marked: [mikrofoną]
      unmarked: {X: later}
    tip: 'Pokalbio metu yra ir kitas mikrofono mygtukas: juo nutildote save, kol paspausite dar kartą. Pokalbis balsu turi laiko limitą ir gali baigtis pats. Rašyti galima toliau.'
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      Paspauskite pliuso ženklą (**+**) (1). Pasirinkite eilutę nuotraukai ar failui pridėti (2), tada nuotrauką. Įrenginyje nuotraukų nėra? Spauskite **Padariau, toliau**.

      Parašykite klausimą ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/copilot/plus.svg
      alt: '„Copilot“ puslapis. 1 – pliuso ženklas teksto laukelio kairėje. Virš jo atvertas meniu: 2 – pirmoji jo eilutė su paveikslėliu.'
      marked: [+]
    tip: '„Copilot“ gali pažiūrėti į augalą, sugedusią detalę, laišką ar klaidą ekrane. Prieš priimdamas nuotrauką jis gali paprašyti prisijungti. Nuotraukoms skirta visa pamoka: „Laiško nuotrauka – paklauskite DI“.'
  - title: Išjunkite atmintį ir asmeninę reklamą
    kind: do
    text: |
      Telefone pirma atverkite meniu viršuje kairėje. Paspauskite savo vardą, **Settings**, **Personalization** (1).

      Išjunkite prisiminimus (**Saved memories**) (2) ir, žemiau, reklamos suasmeninimą (**Allow ads personalization**) (3). Nėra **Personalization**? Paspaudę vardą – **Privacy**: išjunkite abu mokymo jungiklius.
    image:
      src: media/shared/copilot/settings.svg
      alt: '„Copilot“ nustatymai. 1 – skyrius su žmogaus ženklu. Jame keturi jungikliai, visi įjungti: 2 – pirmasis, 3 – paskutinis.'
      marked: [Personalization, Saved memories, Allow ads personalization]
      unmarked: {Settings: earlier, Privacy: later}
    tip: |
      Išsaugoti prisiminimai (**Saved memories**) – tai, ką „Copilot“ kaupia apie jus. Reklamos suasmeninimas (**Allow ads personalization**) – reklama pagal jūsų pokalbius. Mokymo jungiklio nėra: „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Nustatymai „Microsoft“ programose lietuviškai vadinasi „Parametrai“: eilutė su krumpliaračiu.

      Norite ištrinti ir tai, kas jau išsaugota? Spauskite **Manage**, tada **Delete all memories**. Atkurti nebus galima.

      Nerandate **Personalization**? Tada jūsų „Copilot“ senesnis. Du jungikliai privatumo skiltyje (**Privacy**): **Training on conversation activity** ir **Training on voice conversations**.
  - title: 'Pabandykite: paklauskite ir ištrinkite'
    kind: do
    text: |
      Laikino pokalbio „Copilot“ neturi. Pradėkite naują pokalbį: telefone pirma atidarykite meniu, tada paspauskite pieštuką (1) meniu viršuje. Paklauskite bet ko, pavyzdžiui: „Ką išvirti iš ryžių ir dviejų kiaušinių?“ Paspauskite rodyklę (2).

      Šį pokalbį ištrinsite 8 žingsnyje.
    image:
      src: media/shared/copilot/new-chat.svg
      alt: „Copilot“ puslapis. 1 – apibrėžta eilutė su pieštuku šoninio meniu viršuje. 2 – apibrėžtas apvalus mygtukas su rodykle laukelio dešinėje; laukelyje parašytas klausimas.
      marked: [pieštuką, rodyklę]
    tip: „Copilot“ pokalbius laiko, kad galėtumėte prie jų grįžti, kol jų neištrinsite.
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      Pokalbiai yra kairėje, sąraše (**Chats**). Telefone pirmiausia atidarykite meniu viršuje kairėje.

      Šalia nereikalingo pokalbio paspauskite tris taškus (**More**) (1), tada ištrynimą (**Delete**) (2). Kompiuteryje taškai atsiranda užvedus pelę. Atkurti nebus galima.
    image:
      src: media/shared/copilot/delete.svg
      alt: „Copilot“ pokalbių sąrašas šoniniame meniu. Skaičiumi 1 – apibrėžti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
      marked: [More, Delete]
      unmarked: {Chats: earlier}
    tip: 'Visi šios programėlės pokalbiai iš karto: atsidarykite [account.microsoft.com/privacy](https://account.microsoft.com/privacy) ir prisijunkite. Raskite **Copilot**. Skyriuje **Copilot apps** paspauskite **Delete all activity history**, tada **Clear**. Skyriaus **Copilot in Microsoft 365 apps** nelieskite: ten – tai, ką „Copilot“ darė „Word“, „Excel“ ir kitose programose.'
---
„Copilot“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Microsoft“ turi ir mokamų planų. Mokytis jų nereikia.

Antrojo žingsnio paveikslėlis – tikras „Microsoft“ prisijungimo puslapis. Kiti – „Copilot“ ekrano piešiniai be užrašų. Pažymėta vieta – ta, kurią reikia spausti.

Kiekvieną mygtuką vadiname lietuviškai, o skliaustuose rašome jo užrašą anglų kalba, kaip jį vadina „Microsoft“: pokalbiai (**Chats**). Jūsų „Copilot“ lietuviškas? Ieškokite mygtuko, kuris daro tą patį.

2026 m. „Microsoft“ atnaujino „Copilot“ programėlę. Ši pamoka aprašo naująją. Programėlės dažnai keičiasi.
