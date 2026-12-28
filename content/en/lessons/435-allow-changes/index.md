---
# Safety lesson: the Windows window that asks whether to allow a program to make changes (User Account Control, UAC).
#   Not learner text.
# Translated from the Lithuanian lesson. Why: when a program from a website installs, the screen dims and a window asks
#   a question. Some people freeze and don't know what to press; others press "Yes" to anything, even when a "helper"
#   on the phone tells them to. Next door: 237 (install a program safely), 197 (a caller says to install a program).
# Facts (read 2026-12-28):
# - Microsoft Learn, "How User Account Control works"
#   (https://learn.microsoft.com/windows/security/application-security/application-control/user-account-control/how-it-works,
#   updated 2026-04-23): an administrator sees a consent prompt, a standard user a credential prompt; Windows first
#   works out the program's publisher; a grey background means a Windows program or a verified publisher's, yellow an
#   unsigned or untrusted one; the secure desktop dims the screen, and other tasks wait until you answer.
# - Microsoft Support, "User Account Control settings"
#   (https://support.microsoft.com/windows/security/user-account-control-settings, updated 2026-11-26): UAC is designed
#   to prevent unauthorised changes to Windows.
# - The source language's words for the window's question weren't found, so the lesson doesn't quote it and teaches
#   reading the program's name; nobody has seen the Yes and No buttons on a real screen (unverified).
# - Callers who tell you to install a program: as in lesson 197.
# Pictures: new wordless drawings in media/shared/allowchanges/. No country facts.
id: 435-allow-changes
status: published
unverified: "The window's question isn't quoted; nobody has seen the Yes and No buttons on a real screen"
order: 704
group: safe
reviewed: 2026-12-28
translatedFrom: {lang: lt, source: "d8df213e4ca4", practice: "76c05ad02614"}
title: Windows asks permission for a program? Check that you started it yourself
summary: When a program installs, the screen dims and Windows asks whether to allow it to make changes. Click “Yes” only if you've just started the program yourself.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [allow-changes]
skills: {allow-changes: Answer Windows' permission question}
uses: [install-program]
platforms: [windows]
short:
  - The screen dimmed and a window appeared? Windows is asking whether to allow a program to make changes to the computer.
  - Read the program's name in the window.
  - You've just started it yourself? Click **Yes**. Don't know what it is? Click **No**.
  - Someone on the phone tells you to click “Yes”? They're scammers; hang up.
steps:
  - title: What is it?
    kind: read
    text: |
      When a program wants to install or change the computer's settings, the screen dims and a window appears (1). Windows asks whether to allow that program to make changes. Until you answer, you can't click anything else.
    image:
      src: media/shared/allowchanges/window.svg
      alt: 'A dimmed computer screen. 1: in the middle, a light window with a program sign and two buttons at the bottom, outlined.'
  - title: What do you do?
    kind: read
    text: |
      You're not installing anything, and suddenly the screen dims and Windows asks permission for a program you don't know. What do you do?
    compare:
      - text: I click “Yes” to make the window go away
        why: No. You might let in a harmful program.
        good: false
      - text: I click “No”
        why: Right. Don't allow what you didn't start yourself.
        good: true
  - title: Read, then answer
    kind: read
    text: |
      Read the program's name in the window (1). Is it a program you've just started yourself? Click **Yes** (2). Don't know what it is, or didn't start anything? Click **No** (3).
    image:
      src: media/shared/allowchanges/answer.svg
      alt: 'The window, enlarged. 1: at the top, a line with the program''s sign and name, outlined. At the bottom, 2: the left button, outlined; 3: the right button, outlined.'
      marked: [Yes, No]
    tip: The top of the window is yellow? That means Windows doesn't know who made the program. Click “Yes” only if you know for sure where you got it.
  - title: When someone else tells you to
    kind: read
    text: |
      Once you click “Yes”, the program can change anything on the computer. So allow only a program you started yourself, from a place you trust.
    tip: The window asks for a password or a PIN? Type the one you use to sign in to the computer. Don't know it? Ask whoever looks after the computer.
    warning: A “bank” or “Microsoft” employee on the phone tells you to click “Yes”? They're scammers; click “No” and hang up.
---
The lesson [“Install a program on your computer safely”](lesson:237-install-program) shows how to install programs safely.

Why you shouldn't listen to “helpers” who call is explained in the lesson [“A caller says to install a program? Hang up”](lesson:197-remote-access-scam).
