---
# Kasdienė pamoka: atsakyti į el. laišką ir jį persiųsti („Gmail“). Ne mokinio tekstas.
# Faktai patikrinti 2026-12-26 („Gmail“ pagalba lietuviškai):
# - Atsakymas („Atsakymas į pranešimus sistemoje „Gmail““, https://support.google.com/mail/answer/6585?hl=lt):
#   telefone „Pranešimo apačioje palieskite…“, kompiuteryje „Po pranešimu spustelėkite…“: „Atsakyti“ – „siųskite
#   pranešimą siuntėjui“, „Atsakyti visiems“ – „siuntėjui ir visiems eilutėse „Kam:“ ir „Cc (kopija)““;
#   „Įveskite pranešimą“; „Siųsti“ (telefone – rodyklė viršuje, kaip 51 pamokoje).
# - Persiuntimas („El. laiško persiuntimas“, https://support.google.com/mail/answer/15162918?hl=lt): „El. laiško
#   apačioje palieskite Persiųsti“ (kompiuteryje „spustelėkite“), „El. laiške pridėkite gavėjus“, „Siųsti“.
# - Laukelį „Kam“ pagalba vadina „Kam:“; tekstas jį rašo kabutėse, ne paryškintą, kaip 51 pamoka.
# - Praktika saugi: mokinys persiunčia laišką sau, tada atsako į tą laišką – abu laiškai ateina jam pačiam.
# - „noreply“ adresai: tokių siuntėjų laiškų dėžutės paprastai niekas neskaito – todėl įžangos sakinys.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/email/email-reply-*.svg,
# email-forward-*.svg).
id: 116-reply-forward-email
status: published
order: 356
group: internet
reviewed: 2026-12-26
title: Atsakykite į laišką ar persiųskite jį
summary: Į laišką reikia atsakyti arba jį parodyti kitam? Tai daroma dviem mygtukais po laišku.
minutes: 4
recipe: how-to
level: everyday
teaches: [reply-email]
skills: {reply-email: Atsakyti į el. laišką ir jį persiųsti}
uses: [email-address, type-text]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite laišką.
  - Po laišku paspauskite **Atsakyti** – atsakymas nueis tam, kas laišką atsiuntė.
  - Norite tą patį laišką nusiųsti kitam žmogui? Paspauskite **Persiųsti** ir įrašykite jo adresą.
  - '**Atsakyti visiems** spauskite tik tada, kai atsakymą turi matyti visi, kam laiškas išsiųstas.'
  - Parašykite tekstą ir paspauskite **Siųsti**.
steps:
  - title: Kaip laišką nusiųsti kitam
    kind: read
    text: Gavote sąskaitą, kurią apmokės kitas šeimos narys. Kaip jam ją nusiųsti?
    compare:
      - text: Paspausti „Atsakyti“
        why: Ne. Atsakymas nueis įmonei, kuri sąskaitą atsiuntė.
        good: false
      - text: Perrašyti sąskaitą į naują laišką
        why: Galima, bet ilgai, ir lengva suklysti.
        good: false
      - text: Paspausti „Persiųsti“
        why: Tinka. Jis gaus tą patį laišką.
        good: true
  - title: Persiųskite laišką sau
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Pirma persiųsite laišką sau – tada turėsite į ką atsakyti. Programėlėje „Gmail“ atidarykite bet kurį laišką ir apačioje paspauskite **Persiųsti** (1).

      Eilutėje „Kam“ įrašykite savo el. pašto adresą ir viršuje paspauskite **Siųsti** (2).
    image:
      src: media/shared/email/email-forward-phone.svg
      alt: 'Du telefonai. Kairėje atidarytas laiškas, 1 – apačioje apibrėžtas antrasis mygtukas su rodykle į dešinę. Dešinėje naujas laiškas, 2 – viršuje dešinėje apibrėžta rodyklė.'
      marked: [Persiųsti, Siųsti]
    tip: Mygtukų apačioje nematote? Slinkite laišką iki galo žemyn.
  - title: Persiųskite laišką sau
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: Pirma persiųsite „Gmail“ laišką sau – tada turėsite į ką atsakyti.
    there: Ten atidarykite bet kurį laišką ir apačioje spustelėkite **Persiųsti** (1). Eilutėje „Kam“ įrašykite savo adresą ir spustelėkite **Siųsti**.
    image:
      src: media/shared/email/email-forward-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje, atidarytas laiškas. 1 – po laišku apibrėžtas antrasis mygtukas su rodykle į dešinę.'
      marked: [Persiųsti]
    tip: Mygtukų po laišku nematote? Slinkite laišką iki galo žemyn.
  - title: Atsakykite į laišką
    kind: do
    only: [android, iphone]
    away: true
    text: |
      Po minutės persiųstas laiškas atsiras gautų laiškų viršuje. Atidarykite jį ir apačioje paspauskite **Atsakyti** (1).

      Parašykite „Gavau“ ir paspauskite **Siųsti** (2). Atsakymas ateis jums, nes laišką siuntėte jūs.
    image:
      src: media/shared/email/email-reply-phone.svg
      alt: 'Du telefonai. Kairėje atidarytas laiškas, 1 – apačioje apibrėžtas pirmasis mygtukas su rodykle į kairę. Dešinėje atsakymas, 2 – viršuje dešinėje apibrėžta rodyklė.'
      marked: [Atsakyti, Siųsti]
    tip: Laiško nėra? Palaukite dar minutę ir patikrinkite, ar adresą įrašėte be klaidų.
  - title: Atsakykite į laišką
    kind: do
    only: [windows, mac, chromebook]
    text: |
      Po minutės persiųstas laiškas atsiras gautų laiškų viršuje. Atidarykite jį ir apačioje spustelėkite **Atsakyti** (1).

      Parašykite „Gavau“ ir spustelėkite **Siųsti**. Atsakymas ateis jums, nes laišką siuntėte jūs.
    image:
      src: media/shared/email/email-reply-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje, atidarytas laiškas. 1 – po laišku apibrėžtas pirmasis mygtukas su rodykle į kairę.'
      marked: [Atsakyti]
      unmarked: {Siųsti: later}
    tip: Laiško nėra? Palaukite dar minutę ir patikrinkite, ar adresą įrašėte be klaidų.
  - title: Dabar – tikras laiškas
    kind: do
    sensitive: true
    only: [android, iphone]
    away: true
    text: Į kurį laišką reikia atsakyti? Atidarykite jį, paspauskite **Atsakyti** (1), parašykite atsakymą ir paspauskite **Siųsti** (2).
    image:
      src: media/shared/email/email-reply-phone.svg
      alt: 'Du telefonai. Kairėje atidarytas laiškas, 1 – apačioje apibrėžtas pirmasis mygtukas su rodykle į kairę. Dešinėje atsakymas, 2 – viršuje dešinėje apibrėžta rodyklė.'
      marked: [Atsakyti, Siųsti]
    tip: Laiškas išsiųstas keliems žmonėms? „Atsakyti visiems“ spauskite tik tada, kai atsakymą turi matyti visi.
  - title: Dabar – tikras laiškas
    kind: do
    sensitive: true
    only: [windows, mac, chromebook]
    text: Į kurį laišką reikia atsakyti? Atidarykite jį, spustelėkite **Atsakyti** (1), parašykite atsakymą ir spustelėkite **Siųsti**.
    image:
      src: media/shared/email/email-reply-computer.svg
      alt: 'El. paštas kompiuterio naršyklėje, atidarytas laiškas. 1 – po laišku apibrėžtas pirmasis mygtukas su rodykle į kairę.'
      marked: [Atsakyti]
      unmarked: {Siųsti: later}
    tip: Laiškas išsiųstas keliems žmonėms? „Atsakyti visiems“ spauskite tik tada, kai atsakymą turi matyti visi.
---
Atsakant adreso ieškoti nereikia – jį įrašo pats paštas. Siuntėjo adrese yra žodis „noreply“? Tokiu adresu išsiųstų atsakymų niekas neskaito – įmonei parašykite kitu būdu. Naudojatės kitu el. paštu? Ieškokite rodyklės į kairę (atsakyti) ir rodyklės į dešinę (persiųsti).
