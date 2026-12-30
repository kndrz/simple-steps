---
# Saugumo pamoka: netikras „Aš ne robotas“, kuris liepia spausti klavišus (vadinama „ClickFix“). Ne mokinio tekstas.
# Kodėl ši pamoka: puslapis prašo „patvirtinti, kad nesate robotas“, paspaudžiant „Windows“ ir R, tada Ctrl ir V, tada
# Enter („Mac“ – įklijuoti į „Terminal“). Taip žmogus pats paleidžia sukčių komandą, kuri įdiegia slaptažodžius ir banko
# duomenis vagiančią programą. 04 pamoka – bendrai apie sukčius.
# Faktai (skaityta 2026-12-26):
# - Microsoft Security blog „Think before you Click(Fix)“, 2025-08-21
#   (https://www.microsoft.com/en-us/security/blog/2025/08/21/think-before-you-clickfix-analyzing-the-clickfix-social-engineering-technique/):
#   netikras CAPTCHA liepia paspausti Win + R, įklijuoti ir paspausti Enter; tokiu būdu platinamos duomenų vagystės programos.
# - Krebs on Security, 2025-03-14 (https://krebsonsecurity.com/2025/03/clickfix-how-to-infect-your-pc-in-three-easy-steps/).
# - Tikras patikrinimas (pvz., „reCAPTCHA“) prašo pažymėti langelį arba išsirinkti paveikslėlius, klavišų derinių – niekada.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/fake-captcha/).
id: 167-fake-captcha
status: published
order: 407
group: safe
reviewed: 2026-12-26
title: Puslapyje liepiama spausti klavišus, kad įrodytumėte, jog nesate robotas? Tai apgaulė
summary: Tikras patikrinimas „Aš ne robotas“ visas vyksta pačiame puslapyje. Liepiama paspausti klavišų derinį ar ką nors įklijuoti? Uždarykite puslapį.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [fake-captcha]
skills: {fake-captcha: Atpažinti netikrą „Aš ne robotas“ patikrinimą}
platforms: [windows, mac]
sensitive: true
short:
  - Per tikrą patikrinimą prašoma pažymėti langelį, pasirinkti paveikslėlius ar sudėti dėlionę – visa tai pačiame puslapyje.
  - Puslapyje liepiama paspausti klavišų derinį (pavyzdžiui, „Windows“ ir R), ką nors įklijuoti ar atidaryti „Terminal“? Tai apgaulė.
  - Nieko nespauskite – uždarykite skirtuką.
  - Jau paspaudėte? Atjunkite internetą ir tame kompiuteryje neberašykite slaptažodžių. Skambinkite į banką.
steps:
  - title: Kaip atrodo apgaulė
    kind: read
    text: |
      Langelis „Aš ne robotas“ jau pažymėtas, bet puslapyje prašoma dar „patvirtinti“ – paspausti kelis klavišus ir Enter (1). Puslapis jau slapta nukopijavo sukčių komandą – įklijavę ją paleistumėte patys.
    image:
      src: media/shared/fake-captcha/fake-check.svg
      alt: 'Naršyklės langas. Kortelėje – pažymėtas langelis, po juo – trys eilutės klavišų. 1 – apibrėžtos klavišų eilutės.'
  - title: Ką daryti?
    kind: read
    text: |
      Puslapyje parašyta, kad be šio patvirtinimo toliau nepateksite.
    compare:
      - text: Padaryti, kas liepiama – juk tik keli klavišai
        why: Kompiuteryje įsidiegs programa, kuri vagia slaptažodžius ir banko duomenis.
        good: false
      - text: Nieko nespausti ir uždaryti skirtuką
        why: Tinka. Per tikrą patikrinimą niekada neprašoma spausti klavišų ar ką nors įklijuoti.
        good: true
  - title: Pamatėte tokį puslapį? Uždarykite skirtuką
    kind: read
    text: |
      Spustelėkite kryželį ant to skirtuko (1). Neužsidaro? Uždarykite visą naršyklę.
    image:
      src: media/shared/fake-captcha/close-tab.svg
      alt: 'Naršyklės langas su išblukusia kortele. 1 – apibrėžtas kryželis ant skirtuko viršuje.'
  - title: Jau paspaudėte?
    kind: read
    text: |
      Atjunkite internetą: ištraukite laidą arba išjunkite „Wi-Fi“. Tame kompiuteryje neberašykite slaptažodžių. Paskambinkite į banką. Telefonu pasikeiskite el. pašto ir banko slaptažodžius. Kompiuterį duokite patikrinti meistrui.
---
Tikras patikrinimas visas vyksta pačiame puslapyje, ir klavišų derinių per jį neprašoma. Kaip atpažinti kitus sukčius, rodo 4 pamoka.
