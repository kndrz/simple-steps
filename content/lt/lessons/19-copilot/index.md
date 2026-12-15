---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); Microsoft's pages name both, and copilot.cloud.microsoft too.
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
# - Delete everything: the privacy dashboard (account.microsoft.com/privacy) > Copilot > Copilot apps >
#   "Delete all activity history" > "Clear":
#   https://support.microsoft.com/en-us/privacy/manage-your-copilot-activity-history-in-the-privacy-dashboard
# - Voice: "Select the Voice icon in the message composer", the Microphone icon mutes, the X icon ends,
#   sessions have a time limit; Lithuanian is in the list of spoken languages for personal accounts:
#   https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-voice-features-in-microsoft-365-copilot
#   https://support.microsoft.com/en-us/microsoft-365-copilot/supported-languages-for-microsoft-365-copilot
# - No temporary or private chat is described on any of these pages (step 7 says so).
# - Button names: Microsoft's Lithuanian help pages (the same addresses with lt-lt) are machine
#   translated ("Išsaugoti prisiminimai") and cannot be trusted for the words on the screen. So the
#   text says what each button does and gives Microsoft's English name in bold. Whoever sees the
#   Lithuanian screen replaces them (capture/manual/ai-providers.md). "Parametrai" is the word
#   Microsoft's Lithuanian programs use for Settings.
# - Not on a help page: the words on the sign-in button, the menu of the plus sign, signing out.
# - Every picture is a wordless drawing of a generic AI app (public/media/shared/ai/chat-*.svg).
# Country: step 3 warning (the national e-ID codes, "Smart-ID").
id: 19-copilot
status: published
order: 19
group: ai
title: Pradėkite su „Copilot“
summary: Atsidarykite „Microsoft Copilot“, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite tai, ką jis apie jus kaupia, ir išmokite ištrinti pokalbius.
minutes: 20
level: beginner
reviewed: 2026-12-14
short:
  - „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausti raštu nemokama. Atsidarykite **copilot.microsoft.com**.
  - Jis atsako ir neprisijungus. Nemokama „Microsoft“ paskyra išsaugo jūsų pokalbius ir prideda balsą.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (balso mygtukas) arba pridėkite nuotrauką (pliuso ženklas).
  - „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Vis tiek išjunkite **Saved memories** ir **Allow ads personalization**.
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Laikino pokalbio „Copilot“ neturi. Asmeniško dalyko klauskite neprisijungę.
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Ketvirtasis, po rombu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Copilot“ – vienas iš keturių langelių toje pačioje salėje. Šis priklauso „Microsoft“.
    - Į paprastus klausimus jis atsako neklausdamas, kas esate.
    - Jungiatės prie „Windows“ ar „Outlook“? Vadinasi, čia jau esate klientas, ir langelis saugo jūsų pokalbius.
    - Jis dar užsirašo šį tą apie jus, o reklama naudojasi jūsų pokalbiais. Abu dalykus galima išjungti.
steps:
  - title: Atsidarykite „Copilot“
    text: |
      „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Naršyklės adreso eilutėje įrašykite **copilot.microsoft.com** ir paspauskite klavišą „Enter“.
    image:
      src: media/shared/ai/chat-open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė. Puslapyje po ja – teksto laukelis klausimui.
    tip: Adresas tada pasikeičia į **copilot.com**. Tai tas pats „Microsoft“ puslapis. „Copilot“ yra ir programėlė, skirta „Windows“ bei telefonams. Patikrinkite, ar kūrėjas – „Microsoft“.
  - title: Prisijunkite su „Microsoft“ paskyra
    text: |
      Į paprastus klausimus „Copilot“ atsako ir neprisijungus. Tada niekas neišsaugoma.

      Nemokama „Microsoft“ paskyra išsaugo jūsų pokalbius, prideda balsą ir ilgesnius pokalbius. Paspauskite prisijungimo mygtuką (**Sign in**).

      Prie „Windows“ ar „Outlook“ jungiatės el. pašto adresu? Tai ir yra „Microsoft“ paskyra, ji tinka ir čia. Jei jos neturite, tame pačiame ekrane galite susikurti su savo el. pašto adresu.
    image:
      src: media/shared/ai/chat-sign-up.svg
      alt: Registracijos langas su dviem plačiais mygtukais. Viename – žmogaus ženklas, jau turimai paskyrai. Kitame – vokas, el. pašto adresui. Abu apibrėžti.
    tip: Dar neturite el. pašto adreso? [Pirmiausia susikurkite](lesson:01-email). Siūlo mokamą planą? Jo nereikia. Uždarykite tą langą.
  - title: Užduokite pirmąjį klausimą
    text: |
      Paspauskite teksto laukelį. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle laukelio dešinėje. Atsakymas atsiras po kelių sekundžių.
    image:
      src: media/shared/ai/chat-send.svg
      alt: DI programėlė, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    text: |
      Teksto laukelio dešinėje paspauskite balso mygtuką: mikrofoną arba garso bangas. „Copilot“ pasisveikina balsu. Tada kalbėkite.

      Tai pokalbis balsu. „Copilot“ atsako balsu. Mikrofono mygtukas išjungia ir vėl įjungia jūsų mikrofoną. Norėdami baigti, paspauskite **X**.

      Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: media/shared/ai/chat-voice.svg
      alt: DI programėlės teksto laukelis. Jo dešinėje kartu apibrėžti mikrofonas ir apvalus mygtukas su garso bangomis.
    tip: Balsui reikia „Microsoft“ paskyros. Pokalbis balsu turi laiko limitą ir gali baigtis pats. Rašyti galima toliau.
  - title: Paklauskite apie nuotrauką
    text: |
      „Copilot“ gali pažiūrėti į nuotrauką: augalą, sugedusią detalę, laišką, klaidą ekrane.

      Šalia teksto laukelio paspauskite pliuso ženklą (**+**). Pasirinkite eilutę nuotraukai ar failui pridėti ir pasirinkite nuotrauką.

      Tada parašykite, ką norite sužinoti, ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/ai/chat-plus.svg
      alt: DI programėlės teksto laukelis. Jo kairėje apibrėžtas pliuso ženklas.
    tip: 'Prieš priimdamas nuotrauką „Copilot“ gali paprašyti prisijungti. Nuotraukoms skirta visa pamoka: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Prieš siųsdami pažiūrėkite į nuotrauką. Uždenkite vardus, adresus ir dokumentų numerius, kurių „Copilot“ nereikia.
  - title: Išjunkite atmintį ir asmeninę reklamą
    text: |
      „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Todėl mokymo jungiklio nėra.

      Verta peržiūrėti du kitus jungiklius. Paspauskite nustatymus (**Settings**), tada **Personalization** (suasmeninimas).

      Išjunkite **Saved memories** (išsaugoti prisiminimai). Tada „Copilot“ nebekaups žinių apie jus. Išjunkite **Allow ads personalization** (leisti suasmeninti reklamą). Tada reklama nebesirems jūsų pokalbiais.
    image:
      src: media/shared/ai/chat-training-off.svg
      alt: DI programėlės nustatymai. Jungiklių sąraše pirmasis išjungtas ir apibrėžtas.
    tip: Senesnėje „Copilot“ programėlėje profilio meniu yra **Privacy** (privatumas). Ten išjunkite **Training on conversation activity** ir **Training on voice conversations**.
    warning: Išjungus neištrinama tai, ką „Copilot“ apie jus jau išsaugojo. Šalia **Saved memories** paspauskite **Manage**, tada **Delete all memories**.
  - title: Asmeniškų dalykų klauskite neprisijungę
    text: |
      Laikino pokalbio „Copilot“ neturi. Artimiausias dalykas – klausti neprisijungus.

      Atsijunkite profilio meniu. Arba atsidarykite copilot.microsoft.com privačiame naršyklės lange.

      Tada užduokite klausimą. Niekas neišsaugoma paskyroje, ir „Copilot“ atsakymų jums nepritaiko.
    image:
      src: media/shared/ai/chat-temporary.svg
      alt: DI programėlė su tuščiu nauju pokalbiu. Viršuje apibrėžtas punktyru nupieštas pokalbio burbulas. Aplink pokalbį – punktyrinė linija.
    tip: Po kelių klausimų „Copilot“ gali paprašyti prisijungti. Galite tuo ir baigti. Arba prisijunkite, paklauskite ir po to pokalbį ištrinkite.
    warning: Neprisijungus nereiškia slaptai. Slaptažodžiams, banko kodams ir asmens kodui čia taip pat ne vieta.
  - title: Ištrinkite nebereikalingus pokalbius
    text: |
      Jūsų pokalbiai yra sąraše **Chats** (pokalbiai) kairėje. Telefone pirmiausia atidarykite meniu, kad jį pamatytumėte.

      Raskite pokalbį, kurį norite pašalinti. Šalia jo paspauskite **More** (trys taškai), tada **Delete** (ištrinti).
    image:
      src: media/shared/ai/chat-delete.svg
      alt: Pokalbių sąrašas šoniniame meniu. Skaičiumi 1 pažymėti trys taškai šalia pokalbio. Skaičiumi 2 – eilutė su šiukšliadėže mažame meniu.
    tip: 'Visi pokalbiai iš karto: atsidarykite **account.microsoft.com/privacy** ir prisijunkite. Raskite **Copilot**, tada **Copilot apps**. Paspauskite **Delete all activity history**, tada **Clear**.'
---
„Copilot“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Microsoft“ turi ir mokamų planų. Mokytis jų nereikia.

Paveikslėliai – paprasti piešiniai. Tikroje programėlėje žodžių ekrane daugiau, bet mygtukai yra panašiose vietose.

Mygtukų pavadinimus rašome angliškai, kaip juos vadina „Microsoft“. Jūsų „Copilot“ lietuviškas? Ieškokite mygtuko, kuris daro tą patį. Nustatymai „Microsoft“ programose vadinasi „Parametrai“.

2026 m. „Microsoft“ atnaujino „Copilot“ programėlę. Ši pamoka aprašo naująją. Programėlės dažnai keičiasi.
