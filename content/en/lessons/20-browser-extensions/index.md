---
# Facts checked 2026-12-14 (not learner text):
# - Steps and button names (Add to Chrome, Add extension, Extensions, Remove from Chrome, Remove):
#   https://support.google.com/chrome_webstore/answer/2664769 and https://support.google.com/chrome_webstore/answer/1050673
# - Step 5: the sort words ("Sort by", "Lowest to highest rating") are from the live reviews page, 2026-12-18.
# - Checked again 2026-12-20: "Add to Chrome", "… ratings", "Sort by", "Lowest to highest rating" and "Reject all" on the
#   live pages; "Add extension" on the help page above; Edge's "Extensions" and "Get Extensions for Microsoft Edge"
#   (step 3 tip) on Microsoft's help page above; the other names in Chromium's string files.
# - Step 5: the help page calls the way to the reviews "Reviews", but on the store's own page it is the line
#   under the stars, "… ratings" (seen on the real page 2026-12-15); the lesson uses the word on the screen.
# - "Read and change all your data on all websites" is how Chrome itself words the widest permission
#   (Chromium source: chrome/app/generated_resources.grd).
# - The store's badges ("Established Publisher": identity verified, a good record; "Editors' Choice"),
#   which a publisher cannot buy: https://support.google.com/chrome_webstore/answer/1050673
# - Chrome switches off an extension that contains malware or breaks the store's rules:
#   https://support.google.com/chrome/answer/187443
# - Edge (step 3 tip): https://support.microsoft.com/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026
# - Fake AI extensions (step 2 warning, step 5 tip): two with over 900,000 downloads copied people's chats with AI
#   (January 2026): https://www.securityweek.com/chrome-extensions-with-900000-downloads-caught-stealing-ai-chats/
#   More than 30 with at least 260,000 users took emails and keys, one of them with a badge from the store
#   (February 2026): https://www.theregister.com/2026/02/12/30_chrome_extensions_ai/
# - Edge (step 3): the Extensions button to the right of the address bar (or Settings and more > Extensions),
#   then "Get Extensions for Microsoft Edge", then "Get". In the Chrome Web Store, Edge shows "Get" and may ask
#   "Allow extensions from other stores" > "Allow" (the Edge help page above, checked 2026-12-19, again
#   2026-12-20). One route since 2026-12-20 (outside review): Edge users use the Chrome Web Store too; step 6
#   names Edge's "Get" and "Allow", step 8 its "Remove from Microsoft Edge" (same page: Extensions > More
#   actions > Remove from Microsoft Edge > Remove).
# - Cookie window (step 3 text): for a browser not signed in to Google (in the EU), chromewebstore.google.com
#   redirects to consent.google.com: "Before you continue to Google", buttons "Reject all" / "Accept all"
#   (live page, Chromium without an account, en-GB, checked 2026-12-19). Same line as lesson 22.
# Pictures: steps 3 to 5 are the real Chrome Web Store without signing in, made in each language by
# capture/20-browser-extensions.ts. The others are wordless drawings of a generic browser
# (public/media/shared/browser/): ideas, and the browser's own windows. Nothing was installed and no
# account was used to write this lesson.
# Translating: write every button name in bold as Chrome shows it in your language. Google's help
# pages above exist in most languages (add ?hl=<code> to the address). This lesson has no country facts.
id: 20-browser-extensions
status: published
translatedFrom: {lang: lt, source: "d282c5342901", practice: "b0bdc83f71a2"}
unverified: "Edge's words (Get, Allow, Add extension, Extensions, More actions, Remove from Microsoft Edge, Remove) come from Microsoft's help page (read 2026-12-22), not a real Edge screen; Chrome's words were read on the live store, Google's help pages and Chromium's string files"
order: 20
group: internet
reviewed: 2026-12-20
title: "Browser extensions: add one safely"
summary: Small extra programs for your browser. What they can see, how to check one before you add it, and how to remove it.
minutes: 15
recipe: stay-safe
level: confident
teaches: [browser-extension]
platforms: [windows, mac, chromebook]
short:
  - An extension is a small extra program inside the browser on your computer. You need none to use the internet or AI.
  - Many extensions can read every page you open. Add one only when you know what you need it for.
  - Take it from the browser's own store, never from an advert or a pop-up window. For Chrome that is the **Chrome Web Store**.
  - 'Before you add one, check three things: who made it, what people write, and what it asks to see.'
  - 'You no longer use it? Remove it: the button with a puzzle piece, the three dots next to its name, then **Remove from Chrome**.'
explain:
  image: media/shared/explain/toolbox.svg
  alt: A blue toolbox stands on the floor with a hammer and a screwdriver in it. A person stands on one side. On the other, someone else holds out one more tool, a yellow spanner.
  lines:
    - Your browser is your toolbox. An extension is a tool from someone else.
    - A good one saves work. The job gets done without it too.
    - 'Unlike a hammer, it can watch: many read every page you open.'
    - Get it from the proper shop. Check who made it. Remove unused ones.
steps:
  - title: What an extension is
    kind: read
    text: |
      A browser is the program you open websites with, such as Chrome or Edge. An extension is a small extra program you add to it. This lesson is for a computer.

      Added extensions are behind the button with a puzzle piece at the top right.
    image:
      src: media/shared/browser/extension.svg
      alt: A browser window. On the page there is a large puzzle piece. An arrow points from it to the puzzle button at the top right, which is circled.
    tip: Extensions are made for the browser on a computer. One blocks adverts, another checks spelling or translates pages. Having none at all is a safe choice.
  - title: What an extension can see
    kind: read
    text: |
      An extension works inside the pages you open. Many can read and change them: what you read, what you type, your email, your bank page.

      Most are honest. Some are made to steal.
    image:
      src: media/shared/browser/extension-sees.svg
      alt: A web page with a bank card and a password field. Next to them a large puzzle piece with an eye. Dotted lines go from the eye to the card and to the password.
    warning: In 2026, hundreds of thousands of people added fake AI extensions. These copied their chats and emails.
  - title: Open the store yourself
    kind: do
    open: {url: https://chromewebstore.google.com, name: Chrome Web Store}
    text: |
      Press **Open chromewebstore.google.com**: the Chrome Web Store opens in a new tab. A window about cookies? Press **Reject all**.

      In Edge, you can use this store too. Never add extensions from an advert or an email.
    image:
      src: third-party/en/20-browser-extensions/3.webp
      alt: A browser bar with the address chromewebstore.google.com, circled. Under it is the front page of the Chrome Web Store.
      credit: Chrome is a trademark of Google LLC.
    tip: |
      The Chrome Web Store belongs to Google. Take extensions for Chrome or Edge from there, never from a window that says you must install something.

      Edge also has a store of its own. If you use it, check the same things: who made it, what people write and what it asks for.
  - title: Look at who made it
    kind: do
    text: |
      Search the store for “translate”, press Enter and open Google Translate. Under its name, you see who offers it.

      The maker should be a company you know, not a name nobody knows. A tick badge next to the maker means that Google has checked who the maker is.
    image:
      src: third-party/en/20-browser-extensions/4.webp
      alt: The page of the extension Google Translate in the store. Under its name, an arrow points at the maker's name, Google, with a small tick badge. It is circled.
      credit: Chrome is a trademark of Google LLC.
    tip: "The picture shows Google Translate: to find it, search the store for **translate**. The surest way to the real one: open the company's own website and follow its link to the store."
  - title: Read what people write
    kind: do
    text: |
      Look at the stars and the number of users. Press the line under the stars that ends with **ratings**.

      Above the reviews, press **Sort by** and choose **Lowest to highest rating**. Read a few of the worst reviews.
    image:
      src: third-party/en/20-browser-extensions/5.webp
      alt: The same page of the extension. The line with the stars, the number of users and the year of the latest update is circled. An arrow points at the link “ratings” under the stars.
      marked: [ratings]
      unmarked: {Sort by: later, Lowest to highest rating: later}
      credit: Chrome is a trademark of Google LLC.
    tip: 'The stars are only a start. The worst reviews show what people complain about. Many users and a badge are good signs, not proof: one fake AI extension had a badge from the store.'
  - title: Read what it asks for
    kind: do
    text: |
      Press **Add to Chrome**. In Edge, press **Get**, then **Allow** if it asks. A window lists what the extension can do.

      The biggest is **Read and change all your data on all websites** (1): it sees everything. Too much, or not sure? Press **Cancel** (2): nothing is added. Fine with it? Press **Add extension** (3).
    image:
      src: media/shared/browser/extension-asks.svg
      alt: A small window with the name of the extension, two lines that each start with an eye, and two keys under them. 1 is the two lines, circled. 2 is the light key, circled. 3 is the dark key, circled.
      marked: [Read and change all your data on all websites, Cancel, Add extension]
      unmarked: {Add to Chrome: earlier, Get: earlier, Allow: earlier}
    explain:
      diagram: compare
      left: {parts: [someone, {show: key, look: amber}], mark: tick}
      right: {parts: [someone, {show: key, look: amber, many: true}], mark: cross}
      alt: 'Two sides. On the left, a worker gets one yellow key: a green tick. On the right, the same worker gets a whole stack of keys: a red cross.'
      lines:
        - A permission is a key you hand over.
        - A plumber needs the bathroom key, not the key to every room.
        - '**Read and change all your data on all websites** is the whole key ring.'
        - Some honest tools do need it. You cannot see why? Press **Cancel**.
    tip: A spelling checker needs that permission. A calculator does not. You only wanted to look? Press **Cancel** too.
  - title: Keep it where you can see it
    kind: do
    text: |
      You added nothing? Press **Continue**.

      At the top right, press the button with a puzzle piece, called **Extensions** (1). In the list, press the pin next to the extension's name (2). In Edge the sign may look different.
    image:
      src: media/shared/browser/extension-pin.svg
      alt: The puzzle button at the top right, circled and marked 1. In the list under it, the pin next to the first extension is circled and marked 2.
      marked: [Extensions]
    tip: Now the extension has its own button next to the address bar. Press it when you need the extension. In Edge the sign next to the name may look different. It does the same.
  - title: Remove an extension
    kind: do
    text: |
      You added nothing, or you keep it? Press **Continue**.

      Press the button with a puzzle piece again. Next to the extension you want to remove, press the three dots (1).

      In the menu, choose **Remove from Chrome** (2), in Edge **Remove from Microsoft Edge**. Then confirm with **Remove**.
    image:
      src: media/shared/browser/extension-remove.svg
      alt: The list of extensions. The three dots next to the first one are circled and marked 1. In the menu that opened, the line with a bin is circled and marked 2.
      marked: [Remove from Chrome, Remove from Microsoft Edge]
      unmarked: {Remove: later}
    tip: Remove everything you do not use or do not remember adding. You can add it again later from the store.
  - title: Signs that something is wrong
    kind: spot
    text: |
      One of these signs? Do not add the extension. Remove it if you did:

      - Its name copies a known name and adds a word or two (1).
      - A page or a window hurries you to install it (2).
      - Once it is added, adverts appear everywhere or your search page changes (3).

      Chrome turned it off as not safe? Remove it.
    image:
      src: media/shared/browser/extension-flags.svg
      alt: 'Three signs: 1, two extensions with almost the same name, the second with a question mark; 2, a window with a warning sign and a download key; 3, a page covered with small red windows.'
    tip: You typed a password while a bad extension was in the browser? Change that password. See [the passwords lesson](lesson:03-passwords).
---
An extension adds something to your browser: it blocks adverts, checks spelling, translates. A bad one can read everything you do on the internet. This lesson shows how to tell them apart.

You need Chrome or Edge on a computer. To follow the steps you do not have to add anything: you can look, and then press **Cancel**.
