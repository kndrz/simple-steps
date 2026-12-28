---
# Facts checked 2026-12-14 on Microsoft's help pages (not learner text). This is the free Copilot for
# a personal Microsoft account, not Microsoft 365 Copilot for work.
# - Free; "Sign in isn't required, but signing in with your personal account gives you access to chat
#   history, image creation, longer conversations, voice interactions":
#   https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365.
# - Address: copilot.microsoft.com answers with a redirect to copilot.com (checked with a plain
#   request); the Open key goes to copilot.com.
# - Cookie strip: copilot.com shows Microsoft's strip "Accept" / "Reject" / "Manage cookies", in English
#   also for a Lithuanian browser (2026-12-19; the Open key names **Reject**, meta.cookieWindows).
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, Android, signed out, and a window the
#   size of a computer's): copilot.com shows the page "Sign into Copilot", not the chat, as on 2026-12-19
#   and 2026-12-20; its FAQ says "Microsoft Copilot is free with a signed-in Microsoft account". At the
#   top right on both: a round key (aria-label "Sign in"; it showed "ME"; step 2 there:). On a phone the
#   big black key under the title is "Download the app" (step 2 text: do not press it); on a computer it
#   is "Sign in", and the menu has "Plans and Pricing". The round key opens login.microsoftonline.com:
#   "Prisijungti", "Neturite paskyros? Susikurkite!", "Tolyn", "Tęsti naudojant Google", "Tęsti naudojant
#   Apple". What follows (Google's account chooser, a password or a code, the chat) was not seen: nobody
#   signed in. The wall may come from a data-centre address: on a home phone the chat may open at once
#   (step 2 tip; capture/manual/ai-providers.md).
# - Read again 2026-12-28 (copilot.com itself could not be opened from the machine this was written on):
#   Microsoft's page on the Copilot experiences (support.microsoft.com, topic
#   cfff4791-694a-4d90-9c9c-1eb3fb28e842, updated 2026-11-10) still says the free Copilot needs no sign-in and
#   that a personal account adds chat history, longer chats and voice. Since August 2026 signed-out visitors
#   are reported to get a wall instead of the chat, on the web "Sign in to chat" with Microsoft, Apple and
#   Google (Windows Report, 2026-08-18, https://windowsreport.com/?p=1505402); Microsoft has not said so
#   itself. This lesson's own visits of 2026-12-19 to 2026-12-24 saw the wall under the title "Sign into
#   Copilot", so the lesson keeps that title and keeps its line for a chat that opens at once.
# - 2026-12-28, walked as a newcomer: on a phone the big black key of that page is "Download the app", so
#   "do not press it" now stands in step 2's text, in sight, and "no need to pay, which accounts work" in its
#   tip, with "choose your account" after the Google key. Step 4 no longer says to delete words from AI's
#   answer (a chat's answer cannot be edited): the learner asks AI to take them out.
# - Test question 1: the first page sometimes showed "Upgrade Copilot" (2026-12-19).
# - Test question 2, a work account: prompts and responses are logged, kept and open to the employer's
#   audit and eDiscovery, and a retention policy can keep a copy of deleted chats:
#   https://learn.microsoft.com/copilot/privacy-and-protections and
#   https://learn.microsoft.com/en-us/purview/ai-m365-copilot (via a search, 2026-12-24).
# - Step 1's example: Copilot asks to sign in first, so the question was not asked in Copilot. The answer
#   shown is the real answer of signed-out chatgpt.com (lt-LT, 2026-12-24) to the same words, its four
#   emojis left out, shown under „DI programėlė“, not under Copilot's name. It added „prižiūrėtas“, a word
#   the question did not give (step 1 text). Not asked live in Copilot: check it there once somebody can.
# - Pictures: step 2 is Microsoft's real sign-in page, reached through copilot.com's own key
#   (capture/19-copilot.ts, 2026-12-20). Step 3 is a drawing of Copilot's layout without its words
#   (public/media/shared/copilot/send.svg): nobody signed in. A person may replace it with a real
#   screenshot: capture/manual/ai-providers.md.
id: 19-copilot
status: published
unverified: "copilot.com's first page and Microsoft's sign-in page were read live, signed out (2026-12-24); what follows Tęsti naudojant Google or Tolyn, and the chat itself, come from Microsoft's help pages; nobody signed in to write this lesson, and step 1's answer is another AI app's (capture/manual/ai-providers.md)"
order: 19
group: ai
title: 'Išbandykite „Copilot“'
summary: „Copilot“ – bendrovės „Microsoft“ DI programėlė. Prisijunkite naudodami „Google“ ar „Microsoft“ paskyrą ir paprašykite parašyti skelbimą.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - „Copilot“ – bendrovės „Microsoft“ DI programėlė. Klausti galima nemokamai.
  - Prisijungti tinka „Google“ arba „Microsoft“ paskyra. Mokamo plano nereikia.
  - DI kartais ko nors prideda pats. Ką jis parašė, perskaitykite prieš siųsdami kitiems.
  - 'Išbandykite: žemiau paspauskite **Atidaryti copilot.com**.'
open: https://copilot.com
explain:
  image: media/shared/explain/counter-fourth.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Ketvirtasis, po rombu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Copilot“ – vienas iš keturių langelių. Šis priklauso „Microsoft“.
    - Čia paprastai pirma paklausia, kas esate. Tinka „Google“ arba „Microsoft“ paskyra.
    - Darbe – darbdavio langelis. Ko ten klausiate, gali peržiūrėti įmonė.
steps:
  - title: Pažiūrėkite, kaip DI parašo skelbimą
    kind: read
    text: Štai kaip DI parašė skelbimą. Žodžio „prižiūrėtas“ jūs nesakėte – DI jį pridėjo pats.
    example:
      app: DI programėlė
      turns:
        - me: 'Parašyk skelbimą: parduodu dviratį, naudotas 2 metus, 120 eurų, Šiauliai.'
        - ai: |
            **PARDUODU DVIRATĮ!**

            Parduodu naudotą dviratį. Dviratis naudotas 2 metus, prižiūrėtas.

            Kaina – 120 €

            Vieta – Šiauliai

            Susidomėjus kreiptis asmenine žinute!
  - title: Prisijunkite prie „Copilot“
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    sensitive: true
    text: |
      Atsidarys puslapis „Sign into Copilot“. Telefone didelio mygtuko „Download the app“ nespauskite.
    there: Ten spauskite apvalų mygtuką viršuje dešinėje, tada **Tęsti naudojant Google**.
    image:
      src: third-party/lt/19-copilot/2.webp
      alt: „Microsoft“ puslapis „Prisijungti“ su laukeliu el. pašto adresui. Rodyklė rodo į apibrėžtą mygtuką „Tęsti naudojant Google“ apačioje.
      marked: [Tęsti naudojant Google]
      credit: Microsoft yra „Microsoft“ įmonių grupės prekių ženklas.
    tip: 'Mokėti nereikia: tinka „Google“ arba „Microsoft“ paskyra, o programėlės nereikia. Po **Tęsti naudojant Google** pasirinkite savo paskyrą. „Google“ paskyros neturite? Įrašykite el. pašto adresą ir spauskite **Tolyn**. Neturite jokios paskyros? Spauskite **Susikurkite!** ir darykite, ką nurodo „Microsoft“, – tai nemokama. Pokalbis atsidarė iš karto? Klausti galite ir neprisijungę, tik tada nieko neišsaugoma.'
  - title: Paklauskite „Copilot“
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Paprašykite skelbimo.
    there: Ten įklijuokite tekstą į laukelį ir spauskite rodyklę.
    prompt: 'Parašyk skelbimą: parduodu dviratį, naudotas 2 metus, 120 eurų, Šiauliai.'
    image:
      src: media/shared/copilot/send.svg
      alt: „Copilot“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
      marked: [rodyklę]
    tip: 'Telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Ką DI pridėjo pats, palikite tik tada, jei tai tiesa.'
  - title: Dabar – jūsų skelbimas
    kind: do
    text: |
      Tame pačiame pokalbyje parašykite, ką parduodate: daiktą, būklę, kainą ir miestą. DI pridėjo tai, ko nesakėte? Parašykite: „Išbrauk, ko nesakiau.“
    image:
      src: media/shared/copilot/send.svg
      alt: „Copilot“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Nieko neparduodate? Paprašykite parašyti kvietimą į gimtadienį arba skelbimą apie dingusį katiną.
---
Viskas, kas čia aprašyta, nemokama. „Microsoft“ turi ir mokamų planų – jų nereikia.

Antrojo žingsnio paveikslėlis – tikras „Microsoft“ prisijungimo puslapis, trečiojo – „Copilot“ ekrano piešinys be užrašų. Pirmasis „Copilot“ puslapis angliškas, bet rašyti galite lietuviškai.
