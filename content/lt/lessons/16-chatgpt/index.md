---
# Facts checked 2026-12-14 on OpenAI's help pages (not learner text):
# - Works before you create an account "in supported countries, including in Europe"; logged out there
#   is one chat and nothing is saved (step 1, test question 3): https://help.openai.com/en/articles/9125172
# - Dictation (step 3), read 2026-12-19 in chatgpt.com's shipped code (the message box's dictation bar,
#   icons stop-fill and xmark): while it records, a wave line with a filled square, „Stabdyti diktavimą“
#   ("Stop dictation": the words go into the text field to check), and a cross, „Atšaukti diktavimą“
#   ("Cancel dictation": the recording is thrown away). The help page says only "Select the microphone
#   icon (Dictate) to record a message ... You can edit the text before you send it":
#   https://help.openai.com/en/articles/12168547-voice-dictation-faq
# - Read live 2026-12-20 (clarity round 3, signed out, lt-LT and en-GB, phone, iPhone and computer):
#   a phone shows only „Prisijungti“ / "Log in" at the top right (it opens „Prisijungti arba užsiregistruoti“:
#   „Tęsti su „Google““, „Tęsti su „Apple““, „Tęsti su telefonu“, an email field, „Tęsti“; no Microsoft);
#   a computer shows „Prisijungti“ and „Registruotis nemokamai“ / "Sign up for free" (step 2: the drawing's
#   1 rings „Prisijungti“, the dark key at the top right, the phone's only key there and the left one of
#   a computer's two; that a computer's „Prisijungti“ opens the same window is not seen: chatgpt.com
#   answered a script with 403 on 2026-12-24, the phone's does). The dictation bar: a cross at the left,
#   the wave line, the square „Stabdyti įrašymą“ / "Stop recording", then a blue arrow „Pateikti
#   padiktuotą tekstą“ / "Submit dictation" that sends at once (step 3 tip).
# - Read live again 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, signed out): the cookie window
#   „Naudojame slapukus“, keys „Atmesti nebūtinus“ / „Priimti visus“; at the top left a round key with two
#   lines, „Atidaryti šoninę juostą“ (step 4), at the top right the dark „Prisijungti“, whose window has
#   „Tęsti su „Google““ first (step 2); in the box „Klauskite „ChatGPT““, the plus, the microphone
#   („Diktavimo pradžia“) and „Pradėti pokalbį balsu“.
# - The side menu (sidebar) holds the chats once signed in; read 2026-12-24, "Finding your chats, projects,
#   and files in ChatGPT" ("Open Search from the ChatGPT sidebar"; archived chats "do not appear in your
#   regular chat history"): https://help.openai.com/en/articles/10056348. Not seen: the list itself, where
#   step 4 picks the chat (the 2026-12-18 notes: in a phone's browser the side menu is closed and opens
#   with the key with two lines at the top left); what Google's account chooser shows. Nobody signed in.
# - 2026-12-28, walked as a newcomer who comes here after lessons 05 and 13 and knows no other AI app, maybe
#   has no email yet: step 1 no longer names three apps this learner has not met; step 2 says who has a
#   Google account already (Gmail, an Android phone), its tip names „Tęsti su „Apple““ (read live 2026-12-20,
#   above) and what to do with no email at all; step 3 says what the square does (the words go into the box),
#   and its tip what happened when AI starts to talk aloud (the key next to the microphone, „Pradėti pokalbį
#   balsu“, read live 2026-12-24 above, was pressed).
#   Not re-read that day: chatgpt.com could not be opened from the machine this was written on, and
#   help.openai.com neither. Still not seen by anyone: what a new account is asked after Google's account
#   chooser (a name, a date of birth?), so the lesson does not name it. Free accounts: unlimited text chats
#   since August 2026, training on by default, Settings > Data Controls > "Improve the model for everyone"
#   (Engadget, 2026-08-12, https://engadget.com/2234173/chatgpt-free-features-2026, read 2026-12-28).
# - chatgpt.com answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of ChatGPT's own layout without its words (public/media/shared/chatgpt/). Step 4 shows a
#   computer with the side menu's chat list and a phone's key with two lines (history.svg). A person
#   may replace them with real screenshots: capture/manual/ai-providers.md.
id: 16-chatgpt
status: published
unverified: the first page, the sign-in window and the dictation keys were read live, signed out (2026-12-20 and 2026-12-24); signing in with Google and the side menu's list of chats (step 4) come from OpenAI's help pages; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 16
group: ai
title: '„ChatGPT“ paskyra ir klausimas balsu'
summary: Prie „ChatGPT“ nemokamai prisijunkite naudodami „Google“ paskyrą, paklauskite balsu ir vėliau grįžkite prie pokalbio.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice]
uses: [email-address]
reviewed: 2026-12-24
short:
  - „ChatGPT“ – bendrovės „OpenAI“ DI programėlė. Klausti galima nemokamai.
  - Su nemokama paskyra pokalbiai išsaugomi, rytoj galėsite tęsti. Be paskyros rytoj pokalbio neberasite.
  - Paprasčiausia prisijungti ta pačia „Google“ paskyra kaip prie „Gmail“.
  - Nenorite rašyti? Laukelyje spauskite mikrofoną ir pasakykite klausimą. Prieš siųsdami pataisykite neteisingą žodį.
  - 'Išbandykite: žemiau paspauskite **Atidaryti chatgpt.com**.'
open: https://chatgpt.com
explain:
  image: media/shared/explain/counter-first.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Pirmasis, po apskritimu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - DI programėlių yra ne viena – tarsi keturi langeliai vienoje salėje. „ChatGPT“ – žinomiausias.
    - Čia galima klausti ir nepasisakius, kas esate. Tada jūsų pokalbių aplanko nėra.
    - Su nemokama paskyra langelis tokį aplanką turi, kad vėliau galėtumėte tęsti.
steps:
  - title: Kam reikia paskyros
    kind: read
    text: |
      Klausti galima ir be paskyros. Paskyra nemokama, o su ja jūsų pokalbiai išlieka.
    compare:
      - text: Be paskyros
        why: Rytoj šio pokalbio neberasite.
        good: false
      - text: Su paskyra
        why: Pokalbiai lieka, galite tęsti.
        good: true
  - title: Prisijunkite naudodami „Google“ paskyrą
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    sensitive: true
    text: |
      „ChatGPT“ tinka „Google“ paskyra: ją turite, jei naudojatės „Gmail“ arba „Android“ telefonu.
    there: Ten spauskite **Prisijungti** (1), **Tęsti su „Google“** (2) ir pasirinkite savo paskyrą.
    image:
      src: media/shared/chatgpt/sign-up.svg
      alt: „ChatGPT“ puslapis. 1 – tamsus mygtukas viršuje, dešinėje. 2 – atsidariusiame lange pirmasis iš trijų prisijungimo būdų.
      marked: [Prisijungti, Tęsti su „Google“]
    tip: Turite „iPhone“? Tinka ir **Tęsti su „Apple“**. „Google“ paskyros neturite? Lange įrašykite el. pašto adresą, spauskite **Tęsti** ir įrašykite kodą iš laiško. El. pašto dar neturite? Kol kas klauskite be paskyros. Siūlomas mokamas planas? Jo nereikia.
  - title: Paklauskite balsu
    kind: do
    text: |
      Laukelyje spauskite mikrofoną (1) ir pasakykite klausimą. Pavyzdžiui: „Kaip iškepti obuolių pyragą be cukraus?“

      Paspauskite kvadratėlį (2): žodžiai atsiras laukelyje. Neteisingą žodį pataisykite, tada spauskite siuntimo rodyklę.
    image:
      src: media/shared/chatgpt/voice.svg
      alt: Du „ChatGPT“ teksto laukeliai. Viršutiniame 1 žymi mikrofoną. Apatiniame, kol kalbate, matyti banguota linija; 2 žymi apvalų mygtuką su kvadratėliu, ne mėlyną rodyklę šalia.
      marked: [mikrofoną, kvadratėlį]
    tip: Pirmą kartą leiskite naudotis mikrofonu. Mėlyna rodyklė šalia kvadratėlio išsiunčia žodžius iškart, nepatikrintus. Kryželis įrašą išmeta. DI ėmė kalbėti balsu? Paspaudėte gretimą mygtuką, ne mikrofoną – užbaikite tą pokalbį ir spauskite mikrofoną. Mikrofono nėra? Klausimą parašykite.
  - title: Tęskite seną pokalbį
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Šis pokalbis liko sąraše. Telefone sąrašą atidaro dvi linijos viršuje kairėje (1).
    there: Ten atidarykite pokalbį apie pyragą (2), parašykite „O be kiaušinių?“ (3), spauskite rodyklę (4).
    image:
      src: media/shared/chatgpt/history.svg
      alt: Kairėje kompiuteris su chatgpt.com. 2 žymi pokalbį sąraše kairėje, 3 – laukelyje įrašytą, dar neišsiųstą tęsinį, 4 – apvalų mygtuką su rodykle. Dešinėje padidintas telefono kampas, 1 žymi dvi linijas.
      marked: [dvi linijas, rodyklę]
    tip: Kompiuteryje sąrašas matyti kairėje iš karto. Klausimo kartoti nereikia – DI prisimena pokalbį.
---
Viskas, kas čia aprašyta, nemokama. „ChatGPT“ turi ir mokamų planų – jų nereikia.

Paveikslėliai – „ChatGPT“ ekrano piešiniai be užrašų. Mygtukas jūsų ekrane vadinasi kitaip? Ieškokite to, kuris daro tą patį.
