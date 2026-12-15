---
# Facts checked 2026-12-14 (not learner text):
# - Steps and button names (Add to Chrome, Add extension, Extensions, Remove from Chrome, Remove, Reviews):
#   https://support.google.com/chrome_webstore/answer/2664769 and https://support.google.com/chrome_webstore/answer/1050673
# - "Read and change all your data on all websites" is how Chrome itself words the widest permission
#   (Chromium source: chrome/app/generated_resources.grd).
# - The store's badges ("Established Publisher": identity verified, a good record; "Editors' Choice"),
#   which a publisher cannot buy: https://support.google.com/chrome_webstore/answer/1050673
# - Chrome switches off an extension that contains malware or breaks the store's rules:
#   https://support.google.com/chrome/answer/187443
# - Edge (step 3 tip): https://support.microsoft.com/microsoft-edge/add-turn-off-or-remove-extensions-in-microsoft-edge-9c0ec68c-2fbc-2f2c-9ff0-bdc76f46b026
# - Fake AI extensions (warnings of steps 2 and 5): two with over 900,000 downloads copied people's chats with AI
#   (January 2026): https://www.securityweek.com/chrome-extensions-with-900000-downloads-caught-stealing-ai-chats/
#   More than 30 with at least 260,000 users took emails and keys, one of them with a badge from the store
#   (February 2026): https://www.theregister.com/2026/02/12/30_chrome_extensions_ai/
# Pictures: wordless drawings of a generic browser and a generic store (public/media/shared/browser/),
# no company's screen. Nothing was installed and no account was used to write this lesson.
# Translating: write every button name in bold as Chrome shows it in your language. Google's help
# pages above exist in most languages (add ?hl=<code> to the address). This lesson has no country facts.
id: 20-browser-extensions
status: published
order: 20
group: ai
reviewed: 2026-12-14
title: "Browser extensions: add one safely"
summary: Small extra programs for your browser. What they can see, how to check one before you add it, and how to remove it.
minutes: 15
level: beginner
short:
  - An extension is a small extra program inside the browser on your computer. You need none to use the internet or AI.
  - Many extensions can read every page you open. Add one only when you know what you need it for.
  - Take it from the browser's own store, never from an advert or a pop-up window. For Chrome that is the **Chrome Web Store**.
  - 'Before you add one, check three things: who made it, what people write, and what it asks to see.'
  - 'You no longer use it? Remove it: the puzzle button, the three dots next to its name, then **Remove from Chrome**.'
explain:
  image: media/shared/explain/toolbox.svg
  alt: A person stands by an open toolbox with a hammer and a screwdriver in it. Someone else holds out one more tool, a yellow spanner.
  lines:
    - Your browser is a full toolbox. An extension is one more tool, made by someone else.
    - A good one saves work. The job gets done without it too.
    - 'Unlike a hammer, this tool can watch you: many extensions read every page you open.'
    - So get it from the proper shop, check who made it, and take out the ones you never use.
steps:
  - title: What an extension is
    text: |
      A browser is the program you open websites with. Chrome, Edge, Firefox and Safari are browsers.

      An extension is a small extra program that you add to the browser. One blocks adverts. Another checks your spelling or translates pages.

      Extensions are made for the browser on a computer. So this lesson is for a computer.
    image:
      src: media/shared/browser/extension.svg
      alt: A browser window. On the page there is a large puzzle piece. An arrow points from it to the puzzle button at the top right, which is circled.
    tip: You need no extension to use the internet, email or AI. Having none at all is a safe choice.
    confirm: false
  - title: What an extension can see
    text: |
      An extension works inside the pages you open. So many extensions can read those pages and change them.

      That means everything: what you read, what you type, your email, your bank page.

      Most extensions are honest. Some are made to steal. And an honest one can be sold to a new owner who is not.
    image:
      src: media/shared/browser/extension-sees.svg
      alt: A web page with a bank card and a password field. Next to them a large puzzle piece with an eye. Dotted lines go from the eye to the card and to the password.
    warning: In 2026, fake "AI assistant" extensions were caught copying people's chats and emails. Hundreds of thousands of people had added them.
    confirm: false
  - title: Open the store yourself
    text: |
      Extensions for Chrome come from one place: the Chrome Web Store, which Google runs.

      In the address bar, type **chromewebstore.google.com** and press the Enter key.

      Never add an extension from an advert or from an email. Never from a window that says you must install something.
    image:
      src: media/shared/browser/store-open.svg
      alt: A browser window with the address bar circled. Under it the store, with a search field and six extensions, each with its stars.
    tip: You use Edge? Press the three dots at the top right, then **Extensions**. A link there opens the store of Edge. The same checks apply.
  - title: Look at who made it
    text: |
      Press an extension in the store. Its own page opens. Under its name you see who offers it.

      Is it the company you expected? A spelling checker should come from the company that makes it, not from a name nobody knows.

      A small tick badge next to the maker means that Google has checked who the maker is.
    image:
      src: media/shared/browser/store-maker.svg
      alt: The page of one extension in the store. Under its name, the line with the maker and a small tick badge is circled.
    tip: "The surest way to the real one: open the company's own website and follow its link to the store."
  - title: Read what people write
    text: |
      On the same page, look at the stars and at the number of users (1). Then press **Reviews** (2).

      Read a few reviews, and start with the worst ones. They tell you what goes wrong.

      Be careful when all the reviews are short, alike and written within a few days. Reviews can be bought.
    image:
      src: media/shared/browser/store-reviews.svg
      alt: 'The stars and the number of users, marked 1. Under them three reviews, marked 2: one with five stars, one with one star and one with four.'
    warning: Many users and a badge are good signs. They are not proof. One of the fake AI extensions had a badge from the store.
  - title: Read what it asks for
    text: |
      Press **Add to Chrome**. A small window opens. It lists what the extension will be able to do.

      The widest permission is **Read and change all your data on all websites**. With it, the extension sees everything you do in the browser.

      A spelling checker needs that. A calculator does not. It asks for more than it needs? Press **Cancel**.
    image:
      src: media/shared/browser/extension-asks.svg
      alt: A small window with the name of the extension, two lines that each start with an eye, and two keys under them. The two lines are circled.
    explain:
      image: media/shared/explain/key-ring.svg
      alt: A person with a question holds a ring with every key of the house. A worker with a toolbox holds out a hand for the whole ring. Three doors are behind them.
      lines:
        - A permission is a key you hand over.
        - A plumber needs the key to the bathroom. One who asks for the key to every room wants more than the job needs.
        - '**Read and change all your data on all websites** is the whole key ring.'
        - Some honest tools do need it. You cannot see why? Press **Cancel**.
    tip: You agree with the list? Press **Add extension**. You only wanted to look? Press **Cancel**, and nothing is added.
  - title: Keep it where you can see it
    text: |
      A new extension often hides behind the puzzle button at the top right. Its name is **Extensions**. Press it (1).

      A list of your extensions opens. Press the pin next to the name (2).

      Now the extension has its own button next to the address bar. Press it when you need the extension.
    image:
      src: media/shared/browser/extension-pin.svg
      alt: The puzzle button at the top right, marked 1. In the list under it, the pin next to the first extension is circled and marked 2.
    tip: You added nothing? Then there is nothing to pin or to remove. Read this step and the next one for later.
  - title: Remove an extension
    text: |
      Press the puzzle button again. Next to the extension, press the three dots (1).

      In the menu, choose **Remove from Chrome** (2). Then confirm with **Remove**.

      The extension is gone at once. You can add it again later from the store.
    image:
      src: media/shared/browser/extension-remove.svg
      alt: The list of extensions. The three dots next to the first one are marked 1. In the menu that opened, the line with a bin is circled and marked 2.
    tip: Look through this list twice a year. Remove everything you do not use or do not remember adding.
  - title: Signs that something is wrong
    text: |
      Do not add an extension, or remove it, when you see one of these signs:

      1. Its name copies a well-known name and adds a word or two.
      2. A page or a window pushes you to install it, and hurries you.
      3. After you added it, adverts appear everywhere, or your search page has changed.

      Chrome can also switch an extension off by itself and say that it is not safe. Leave it off and remove it.
    image:
      src: media/shared/browser/extension-flags.svg
      alt: 'Three signs: 1, two extensions with almost the same name, the second with a question mark; 2, a window with a warning sign and a download key; 3, a page covered with small red windows.'
    tip: You typed a password while a bad extension was in the browser? Change that password. See [the passwords lesson](lesson:03-passwords).
    confirm: false
---
An extension adds something to your browser: it blocks adverts, checks spelling, translates. A bad one can read everything you do on the internet. This lesson shows how to tell them apart.

You need the Chrome browser on a computer. To follow the steps you do not have to add anything: you can look, and then press **Cancel**.

The pictures are simple drawings. The real screen has more words on it, but things sit in the same places.
