---
# Facts checked 2026-12-14 (not learner text):
# - ChatGPT works without an account "in supported countries, including Europe and the UK"; chats are
#   not saved while logged out: https://help.openai.com/en/articles/9125172-how-can-i-use-chatgpt-without-an-account
# - chatgpt.com answers a script with a check for robots (HTTP 403), so every picture is a drawing of
#   ChatGPT's own layout without its words (public/media/shared/chatgpt/): the address, the name, the real
#   places of the buttons. Real screenshots are an option: capture/manual/05-first-ai-question.md.
# - ChatGPT's buttons are described by place and shape, not by name. Named in the tip of step 1, as
#   chatgpt.com shows them logged out in Lithuanian (read off the page 2026-12-16): "Prisijungti" and
#   "Registruotis nemokamai" at the top, the question field in the middle. On a phone only
#   "Prisijungti" shows, at the top right (review round clear-r2, 2026-12-19).
# - Cookie window: chatgpt.com, signed out, EU, phone, read 2026-12-19: „Naudojame slapukus“, keys
#   **Atmesti nebūtinus** / **Priimti visus** (short version, step 1; rule first-visit). Read again live
#   2026-12-20 (phone, LT): the same keys. Step 1's picture is this window (cookies.svg), not the address bar.
# Translating: the step 4 tip says AI also understands text typed without Lithuanian letters.
#   Name your own language's letters, or drop that sentence.
id: 05-first-ai-question
status: published
order: 5
group: ai
reviewed: 2026-12-19
title: Pirmasis klausimas dirbtiniam intelektui
summary: Kas yra dirbtinis intelektas (DI) ir kaip jo ko nors paklausti paprastais žodžiais. Jokių specialių komandų, jokio „teisingo“ būdo.
minutes: 15
recipe: how-to
practiceFirst: true
level: confident
ai-stage: ask
teaches: [ask-ai]
uses: [type-text]
short:
  - Dirbtinis intelektas (DI) – tai programa, su kuria kalbatės paprastais žodžiais, raštu arba balsu.
  - Žemiau paspauskite **Atidaryti chatgpt.com** (paskyros nereikia). Pirmiausia atsivėrė langas apie slapukus? Paspauskite **Atmesti nebūtinus**.
  - Parašykite klausimą taip, kaip klaustumėte žmogaus. Atsakymas per ilgas ar per sudėtingas? Parašykite „trumpiau“ arba „paaiškink paprastai“.
  - DI kartais klysta, nors kalba užtikrintai. Svarbius dalykus pasitikrinkite.
  - Niekada nerašykite jam slaptažodžių, kortelės numerių ar asmens kodo.
open: https://chatgpt.com
explain:
  image: media/shared/explain/ai-helper.svg
  alt: Žmogus prie stalo užduoda klausimą. Pagalbininkas, už kurio – pilnos knygų lentynos, paduoda tris atsakymus. Du pažymėti žalia varnele, vienas – raudonu kryžiuku.
  lines:
    - DI – tarsi pagalbininkas, perskaitęs visą biblioteką.
    - Klausiate savais žodžiais. Jis iškart atsako, irgi paprastais žodžiais.
    - Atsako iš to, ką prisimena. Kartais suklysta, bet kalba vis tiek užtikrintai.
    - Todėl tai, kas svarbu, pasitikrinkite dar kitur.
steps:
  - title: Atidarykite „ChatGPT“
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Pirma užbaikite praktiką šiame ekrane. Tada paspauskite **Atidaryti chatgpt.com** – tikrasis „ChatGPT“ atsivers naujame skirtuke.

      Langas apie slapukus? Paspauskite **Atmesti nebūtinus**. Paskyros nereikia.
    image:
      src: media/shared/chatgpt/cookies.svg
      alt: 'Kompiuterio naršyklė ir telefonas, abiejuose – chatgpt.com. Apačioje langas apie slapukus su dviem mygtukais: apibrėžtas šviesus „Atmesti nebūtinus“, šalia tamsus „Priimti visus“.'
      marked: [Atmesti nebūtinus]
    tip: '„ChatGPT“ – viena iš dirbtinio intelekto programėlių. **Prisijungti** puslapio viršuje (kompiuteryje ir **Registruotis nemokamai**) skirti paskyrai. Jos nereikia: klausimą rašykite laukelyje per vidurį.'
  - title: Parašykite klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį ekrano viduryje arba apačioje. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Kaip pašalinti kalkes iš virdulio?**

      Paspauskite apvalų mygtuką su rodykle.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio ar asmens kodo.
  - title: Perskaitykite atsakymą
    kind: do
    text: |
      Atsakymas atsiranda po kelių sekundžių, žodis po žodžio. Palaukite, kol tekstas sustos.

      Ilgą atsakymą slinkite pirštu arba pelės ratuku.
    image:
      src: media/shared/chatgpt/answer.svg
      alt: „ChatGPT“ puslapis. Viršuje dešinėje – klausimas, po juo – atsakymas. Atsakymas apibrėžtas.
    warning: DI kartais klysta, nors rašo užtikrintai. Kai tai svarbu – sveikata, pinigai, dokumentai – pasitikrinkite kitur.
  - title: Paprašykite trumpiau arba paprasčiau
    kind: do
    text: |
      DI prisimena, apie ką kalbate. Klausimo kartoti nereikia.

      Tame pačiame laukelyje parašykite trumpą prašymą, pavyzdžiui, **Trumpiau** arba **Paaiškink paprastais žodžiais** (1). Vėl paspauskite mygtuką su rodykle. Po jūsų prašymu atsiras naujas, trumpesnis atsakymas (2).
    image:
      src: media/shared/chatgpt/shorter.svg
      alt: „ChatGPT“ puslapis su ilgu atsakymu. Po juo skaičiumi 1 pažymėtas trumpas prašymas, skaičiumi 2 – naujas, trumpesnis atsakymas.
      marked: [Trumpiau]
    tip: Rašybos klaidos netrukdo. DI supras ir be lietuviškų raidžių.
  - title: Užduokite savo klausimą
    kind: do
    text: |
      Dabar paklauskite to, kas rūpi jums. Keli pavyzdžiai:

      - Ką pagaminti vakarienei iš bulvių ir kiaušinių?
      - Kaip mandagiai atsisakyti kvietimo?
      - Paaiškink, kas yra palūkanos.
    image:
      src: media/shared/chatgpt/ask-more.svg
      alt: '„ChatGPT“ puslapis: klausimas, atsakymas, o apačioje – tuščias teksto laukelis naujam klausimui. Laukelis apibrėžtas.'
    tip: Neprisijungus pokalbiai neišsaugomi. Kitą kartą tiesiog pradėsite iš naujo.
---
Dirbtinis intelektas (DI) – tai programa, su kuria kalbatės paprastais žodžiais. Ji atsako per kelias sekundes. Specialių komandų nėra.

Paveikslėliai – „ChatGPT“ ekrano piešiniai be užrašų. Pažymėta vieta – ta, kurią reikia spausti.

Šią pamoką patogu skaityti viename įrenginyje, o klausimą rašyti kitame. Turite tik vieną? Tinka ir jis: kiekviename žingsnyje parašyta, kaip pereiti tarp šios pamokos ir „ChatGPT“.
