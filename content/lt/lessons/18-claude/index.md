---
# Facts checked 2026-12-14 on Anthropic's help pages (not learner text):
# - A phone number is required for every new account: a six-digit code by text message, "Verify code",
#   the number cannot be changed later (step 2, its tip): https://support.claude.com/en/articles/8287232
# - Sign-in: "Continue with Google", or type the address and "Continue with email" (an email with a login
#   link; step 2 tip): https://support.claude.com/en/articles/13189465-log-in-to-your-claude-account
# - Cookie window: claude.ai sets a consent cookie, so an EU visitor is asked first:
#   https://privacy.claude.com/en/articles/10023541-what-cookies-does-anthropic-use. Its keys, read live
#   signed out (2026-12-20 and 2026-12-24, phone): "Customize" / "Reject" / "Accept" (the Open key names
#   **Reject**, meta.cookieWindows).
# - 18 or older (short line 2): https://support.claude.com/en/articles/15171100-age-assurance-on-claude
# - Claude's menus do not exist in Lithuanian (11 languages, none of them Lithuanian), so the bold button
#   names are the English ones a Lithuanian reader sees (step 2 text says so):
#   https://support.claude.com/en/articles/10769299-what-languages-does-claude-support
# - Read live 2026-12-24 (a phone-sized browser, 360 x 640, lt-LT, Android, signed out): claude.ai opens
#   /login: the cookie window, a card "Get the app" with a "Download" key above the form (step 2 tip: do
#   not press it), then "Continue with Google", "Continue with Apple", an email field and "Continue with
#   email". What follows Continue with Google (the account chooser, the phone number, Verify code) was not
#   seen: nobody signed up.
# - Read again 2026-12-28 on Anthropic's help pages (claude.ai itself could not be opened from the machine
#   this was written on): "We require phone verification for all new users", a six-digit code by text
#   message, "Verify code", the number cannot be changed once verified (articles/8287232, dated 2026-11-24);
#   "Continue with Google", "Continue with Apple" (web and iPhone), "Continue with email" (a login link;
#   articles/13189465); "only available to people over 18" (articles/15171100, dated 2026-11-20); the menus'
#   languages are the same eleven, no Lithuanian (articles/10769299, dated 2026-10-23); the free plan's limit
#   "will reset every five hours" (articles/8602283).
# - 2026-12-28, walked as a newcomer: step 3 had "do not press links in the message" beside a sentence with
#   no link in it; the line now stands in step 4's tip, where the learner pastes a real message. Step 2's tip
#   says to choose the Google account and what "Verify code" means.
# - Step 1's example: Claude needs an account, so the question was not asked in Claude. The answer shown is
#   the real answer of signed-out chatgpt.com (lt-LT, 2026-12-24) to the same words, shortened, shown under
#   „DI programėlė“, not under Claude's name. Not asked live in Claude: check it there once somebody can.
# - claude.ai answers a script with a check for robots, and nobody signed up: the pictures are drawings
#   of Claude's own layout without its words (public/media/shared/claude/). Step 2's drawing (sign-in.svg)
#   rings the key "Continue with Google". A person may replace
#   them with real screenshots: capture/manual/ai-providers.md.
id: 18-claude
status: published
unverified: "the sign-in page and its cookie window were read live, signed out (2026-12-24); everything after Continue with Google (the phone number, the SMS code, Verify code) comes from Anthropic's help pages; nobody signed up to write this lesson, and step 1's answer is another AI app's (capture/manual/ai-providers.md)"
order: 18
group: ai
title: 'Išbandykite „Claude“'
summary: „Claude“ – bendrovės „Anthropic“ DI programėlė. Prisijunkite naudodami „Google“ paskyrą ir paprašykite išversti angliškus žodžius.
minutes: 5
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account]
uses: [email-address]
reviewed: 2026-12-24
short:
  - „Claude“ – bendrovės „Anthropic“ DI programėlė, su paskyra nemokama.
  - Registruojantis reikia „Google“ paskyros arba el. pašto adreso, taip pat mobiliojo telefono kodui gauti. Jums turi būti bent 18 metų.
  - Mygtukai angliški, bet rašyti galite lietuviškai. Angliškai parašytą laišką DI išvers ir paaiškins.
  - 'Išbandykite: žemiau paspauskite **Atidaryti claude.ai**.'
open: https://claude.ai
explain:
  image: media/shared/explain/counter-third.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Trečiasis, po trikampiu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „Claude“ – vienas iš keturių langelių. Šis priklauso „Anthropic“.
    - Čia aptarnaujami tik užsiregistravusieji – su el. pašto adresu ir mobiliuoju telefonu.
    - Langelis jūsų pokalbius deda į aplanką, kad vėliau galėtumėte tęsti.
steps:
  - title: Pažiūrėkite, kaip DI išverčia
    kind: read
    text: Štai kaip DI išverčia ir paaiškina angliškus žodžius.
    example:
      app: DI programėlė
      turns:
        - me: 'Išversk ir paaiškink paprastai: „Your parcel is held at customs. Please provide an invoice within 5 days.“'
        - ai: |
            Vertimas: „Jūsų siunta sulaikyta muitinėje. Prašome per 5 dienas pateikti sąskaitą faktūrą.“

            Paprastai tariant: siunta sustabdyta muitinėje, kol bus pateiktas dokumentas, patvirtinantis prekės vertę.

            Ką reikia padaryti:
            - Rasti pirkimo sąskaitą arba užsakymo patvirtinimą.
            - Per 5 dienas pateikti jį muitinei arba siuntos vežėjui.
  - title: Prisijunkite prie „Claude“
    kind: do
    open: {url: https://claude.ai, name: Claude}
    sensitive: true
    text: |
      Mygtukai angliški. Kodui reikės mobiliojo telefono. Telefone kortelės „Get the app“ nespauskite.
    there: Ten spauskite **Continue with Google**, įrašykite numerį ir SMS kodą, spauskite **Verify code**.
    image:
      src: media/shared/claude/sign-in.svg
      alt: Naršyklės langas, adreso eilutėje claude.ai. „Claude“ prisijungimo puslapyje apibrėžtas viršutinis mygtukas – „Google“ paskyrai. Po juo laukelis el. pašto adresui ir tamsus mygtukas.
      marked: [Continue with Google]
    tip: 'Po **Continue with Google** pasirinkite savo „Google“ paskyrą. **Verify code** reiškia „patvirtinti kodą“. Telefono numerio vėliau pakeisti negalima. Kodą skaitykite pranešime, žinutės neatidarę. Neturite „Google“ paskyros? Įrašykite el. pašto adresą ir spauskite **Continue with email**.'
  - title: Paklauskite „Claude“
    kind: do
    open: {url: https://claude.ai, name: Claude}
    text: |
      Paprašykite išversti tą patį sakinį.
    there: Ten įklijuokite tekstą į laukelį ir spauskite rodyklę.
    prompt: 'Išversk ir paaiškink paprastai: „Your parcel is held at customs. Please provide an invoice within 5 days.“'
    image:
      src: media/shared/claude/send.svg
      alt: „Claude“ puslapis, teksto laukelyje parašytas klausimas. Laukelio apatiniame dešiniajame kampe apibrėžtas mygtukas su rodykle.
      marked: [rodyklę]
    tip: 'Telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V.'
  - title: Dabar – jūsų laiškas
    kind: do
    text: |
      Turite laišką, kurio nesuprantate? Įklijuokite jį tame pačiame pokalbyje ir paprašykite paaiškinti. Užtenka reikalingų eilučių, be vardų, adresų ir sąskaitų numerių.
    image:
      src: media/shared/claude/send.svg
      alt: „Claude“ puslapis, teksto laukelyje parašytas klausimas. Laukelio apatiniame dešiniajame kampe apibrėžtas mygtukas su rodykle.
    tip: 'Telefone: palaikykite pirštą ant laukelio ir paspauskite **Įklijuoti**. Kompiuteryje: spustelėkite laukelį ir, laikydami nuspaustą Ctrl („Mac“ – Cmd), paspauskite V. Laiške yra nuoroda? Nespauskite jos, kol nežinote, kas laišką siuntė.'
---
Viskas, kas čia aprašyta, nemokama. „Anthropic“ turi ir mokamų planų – jų nereikia.

Paveikslėliai – „Claude“ ekrano piešiniai be užrašų. „Claude“ meniu lietuvių kalba nėra, bet rašyti jam galite lietuviškai.
