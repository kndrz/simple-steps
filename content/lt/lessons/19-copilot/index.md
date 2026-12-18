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
# - Pictures: step 2 is Microsoft's real sign-in page, made by capture/19-copilot.ts in each language.
#   copilot.microsoft.com sends a script to a page for companies, and nobody signed up: the other
#   pictures are drawings of Copilot's own layout without its words (public/media/shared/copilot/).
#   Where the settings and your name sit is drawn as in the app before the renewal: check it on a
#   real screen (capture/manual/ai-providers.md).
id: 19-copilot
status: published
unverified: the sign-in button, the menu of the plus sign and where the settings sit come from Microsoft's help pages and the older app; nobody signed in to write this lesson (capture/manual/ai-providers.md)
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
reviewed: 2026-12-14
short:
  - „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausti raštu nemokama. Žemiau paspauskite **Atidaryti copilot.microsoft.com**.
  - Jis atsako ir neprisijungus. Nemokama „Microsoft“ paskyra išsaugo jūsų pokalbius ir prideda balsą.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (balso mygtukas) arba pridėkite nuotrauką (pliuso ženklas).
  - „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Vis tiek išjunkite išsaugotus prisiminimus (**Saved memories**) ir reklamos suasmeninimą (**Allow ads personalization**).
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Laikino pokalbio „Copilot“ neturi. Asmeniško dalyko klauskite neprisijungę.
open: https://copilot.microsoft.com
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Ketvirtasis, po rombu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Copilot“ – vienas iš keturių langelių. Šis priklauso „Microsoft“.
    - Į paprastus klausimus jis atsako neklausdamas, kas esate.
    - Prisijungiate prie „Windows“ ar „Outlook“? Langelis jau saugo jūsų pokalbius.
    - Užrašai apie jus, reklama iš jūsų pokalbių – abu galima išjungti.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the national e-ID codes, "Smart-ID"
steps:
  - title: Atsidarykite „Copilot“
    kind: do
    open: {url: https://copilot.microsoft.com, name: Copilot}
    text: |
      „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Paspauskite **Atidaryti copilot.microsoft.com**: „Copilot“ atsivers naujame skirtuke. Adresas ten bus **copilot.com**: tai tas pats „Microsoft“ puslapis.
    image:
      src: media/shared/copilot/open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta copilot.microsoft.com. Po ja – „Copilot“ puslapis su teksto laukeliu klausimui apačioje.
    tip: „Copilot“ yra ir programėlė, skirta „Windows“ bei telefonams. Patikrinkite, ar kūrėjas – „Microsoft“.
  - title: Prisijunkite su „Microsoft“ paskyra
    kind: do
    text: |
      Į paprastus klausimus „Copilot“ atsako ir neprisijungus. Tada niekas neišsaugoma.

      Nemokama „Microsoft“ paskyra išsaugo jūsų pokalbius, prideda balsą ir ilgesnius pokalbius. Paspauskite prisijungimo mygtuką (**Sign in**). Atsidarys „Microsoft“ prisijungimo puslapis.

      Prie „Windows“ ar „Outlook“ prisijungiate el. pašto adresu? Tai ir yra „Microsoft“ paskyra: įrašykite tą adresą į laukelį. Jei jos neturite, tame pačiame puslapyje paspauskite **Sukurkite paskyrą**.
    image:
      src: third-party/lt/19-copilot/2.webp
      alt: „Microsoft“ prisijungimo puslapis. Apibrėžtas laukelis el. pašto adresui. Po mygtuku „Kitas“ rodyklė rodo į eilutę „Sukurkite paskyrą“.
      credit: Microsoft yra „Microsoft“ įmonių grupės prekių ženklas.
    tip: Dar neturite el. pašto adreso? [Pirmiausia susikurkite](lesson:01-email). Siūlo mokamą planą? Jo nereikia. Uždarykite tą pasiūlymą.
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite mygtuką su rodykle laukelio dešinėje. Atsakymas atsiras po kelių sekundžių.
    image:
      src: media/shared/copilot/send.svg
      alt: „Copilot“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Balsui reikia būti prisijungus, kaip 2 žingsnyje. Teksto laukelio dešinėje paspauskite balso mygtuką: mikrofoną arba garso bangas. „Copilot“ pasisveikina balsu. Tada kalbėkite.

      Tai pokalbis balsu. „Copilot“ atsako balsu. Pokalbio metu yra ir kitas mikrofono mygtukas: juo nutildote save, kol paspausite dar kartą. Norėdami baigti, paspauskite **X**.

      Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: media/shared/copilot/voice.svg
      alt: „Copilot“ puslapis. Teksto laukelio dešinėje apibrėžtas mikrofono mygtukas.
    tip: Pokalbis balsu turi laiko limitą ir gali baigtis pats. Rašyti galima toliau.
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      „Copilot“ gali pažiūrėti į nuotrauką: augalą, sugedusią detalę, laišką, klaidą ekrane.

      Šalia teksto laukelio paspauskite pliuso ženklą (**+**). Pasirinkite eilutę nuotraukai ar failui pridėti ir pasirinkite nuotrauką.

      Tada parašykite, ką norite sužinoti, ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/copilot/plus.svg
      alt: „Copilot“ puslapis. Teksto laukelio kairėje apibrėžtas pliuso ženklas.
    tip: 'Prieš priimdamas nuotrauką „Copilot“ gali paprašyti prisijungti. Nuotraukoms skirta visa pamoka: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Prieš siųsdami pažiūrėkite į nuotrauką. Uždenkite vardus, adresus ir dokumentų numerius, kurių „Copilot“ nereikia.
  - title: Išjunkite atmintį ir asmeninę reklamą
    kind: do
    text: |
      „Microsoft“ teigia, kad pokalbiai naujojoje „Copilot“ programėlėje jos DI modeliams mokyti nenaudojami. Todėl mokymo jungiklio nėra.

      Telefone pirmiausia atidarykite „Copilot“ meniu: mygtuką viršuje kairėje. Šoninio meniu apačioje paspauskite savo vardą, tada nustatymus (**Settings**, lietuviškai – „Parametrai“): eilutę su krumpliaračiu. Tada paspauskite suasmeninimą (**Personalization**) (1).

      Išjunkite išsaugotus prisiminimus (**Saved memories**): „Copilot“ nebekaups žinių apie jus. Išjunkite reklamos suasmeninimą (**Allow ads personalization**): reklama nebesirems jūsų pokalbiais. Abu jungikliai pažymėti (2).
    image:
      src: media/shared/copilot/settings.svg
      alt: „Copilot“ nustatymai. Skaičiumi 1 pažymėtas skyrius su žmogaus ženklu. Skaičiumi 2 – du išjungti jungikliai, apibrėžti kartu.
    tip: 'Nerandate **Personalization**? Tada jūsų „Copilot“ senesnis: profilio meniu atidarykite privatumo skiltį (**Privacy**). Ten išjunkite **Training on conversation activity** ir **Training on voice conversations**.'
    warning: Išjungus neištrinama tai, ką „Copilot“ apie jus jau išsaugojo. Šalia **Saved memories** paspauskite **Manage**, tada **Delete all memories**.
  - title: Asmeniškų dalykų klauskite neprisijungę
    kind: do
    text: |
      Laikino pokalbio „Copilot“ neturi. Artimiausias dalykas – klausti neprisijungus.

      Telefone pirmiausia atidarykite „Copilot“ meniu: mygtuką viršuje kairėje. Tada paspauskite savo vardą (1) ir atsijungimo eilutę (2): rodyklę, išeinančią pro duris. Jūsų pokalbiai paskyroje lieka.

      Tada užduokite klausimą. Niekas neišsaugoma paskyroje, ir „Copilot“ atsakymų jums nepritaiko.
    image:
      src: media/shared/copilot/sign-out.svg
      alt: '„Copilot“ puslapis. Skaičiumi 1 pažymėtas jūsų vardas šoninio meniu apačioje. Skaičiumi 2 – apibrėžta atsijungimo eilutė mažame meniu: rodyklė, išeinanti pro duris.'
    tip: Po kelių klausimų „Copilot“ gali paprašyti prisijungti. Galite tuo ir baigti. Arba prisijunkite, paklauskite ir po to pokalbį ištrinkite.
    warning: Neprisijungus nereiškia slaptai. Slaptažodžiams, banko kodams ir asmens kodui čia taip pat ne vieta.
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      7 žingsnyje atsijungėte? Pirmiausia vėl prisijunkite, kaip 2 žingsnyje.

      Jūsų pokalbiai yra kairėje, pokalbių sąraše (**Chats**). Telefone pirmiausia atidarykite „Copilot“ meniu: mygtuką viršuje kairėje.

      Raskite pokalbį, kurį norite pašalinti. Šalia jo paspauskite tris taškus (**More**) (1), tada ištrynimą (**Delete**) (2).
    image:
      src: media/shared/copilot/delete.svg
      alt: „Copilot“ pokalbių sąrašas šoniniame meniu. Skaičiumi 1 pažymėti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
    tip: 'Visi pokalbiai iš karto: atsidarykite [account.microsoft.com/privacy](https://account.microsoft.com/privacy) ir prisijunkite. Raskite **Copilot**, tada **Copilot apps**. Paspauskite **Delete all activity history**, tada **Clear**.'
---
„Copilot“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „Microsoft“ turi ir mokamų planų. Mokytis jų nereikia.

Antrojo žingsnio paveikslėlis – tikras „Microsoft“ prisijungimo puslapis. Kiti – „Copilot“ ekrano piešiniai be užrašų. Pažymėta vieta – ta, kurią reikia spausti.

Kiekvieną mygtuką vadiname lietuviškai, o skliaustuose rašome jo užrašą anglų kalba, kaip jį vadina „Microsoft“: pokalbiai (**Chats**). Jūsų „Copilot“ lietuviškas? Ieškokite mygtuko, kuris daro tą patį. Nustatymai „Microsoft“ programose vadinasi „Parametrai“.

2026 m. „Microsoft“ atnaujino „Copilot“ programėlę. Ši pamoka aprašo naująją. Programėlės dažnai keičiasi.
