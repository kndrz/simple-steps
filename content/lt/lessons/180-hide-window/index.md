---
# Kompiuterio pamoka: paslėpti langą (sumažinti) ir jį susigrąžinti, pereiti iš lango į langą. Ne mokinio tekstas.
# Kodėl ši pamoka: pradedantieji netyčia spusteli brūkšnelį ir mano, kad langas (ar ši pamoka) dingo. Tai 98 pamokos
# (grįžti į kitą programėlę) kompiuterio dvynė; pamokos 106 (du langai greta), 103 (grąžinti skirtuką) ir 169 (pelė) šalia.
# Šaltiniai (skaityta 2026-12-26):
# - „Windows“: „The Alt + Tab keyboard shortcut allows you to quickly switch between open applications“ (Microsoft,
#   „How to multitask in Windows“, https://support.microsoft.com/windows/b4fa0333-98f8-ef43-e25c-06d4fb1d6960);
#   užduočių juosta „is usually located at the bottom of the screen“
#   (https://support.microsoft.com/topic/2b024363-851c-4d23-bb0d-800b58d194b2). Lango viršuje dešinėje – sumažinti,
#   padidinti, uždaryti.
# - „Mac“: geltonas mygtukas viršuje kairėje sumažina langą („Command-M“), uždarymas „doesn't quit the app“,
#   „Command-Tab“ perjungia programas (Apple, „Move and arrange app windows on Mac“,
#   https://support.apple.com/guide/mac-help/mchlp2469/mac). Sumažintas langas eina į juostos („Dock“) dalį dešinėje,
#   o jei įjungta „Minimize windows into application icon“ – į programos ženklą
#   (https://support.apple.com/guide/mac-help/mchlp1119/mac). „Command-Tab“ nepereina tarp tos pačios programos langų,
#   todėl antrasis langas – „Finder“, o ne naujas naršyklės langas.
# - „Chromebook“: „Minimize window: At the top right, select Minimize“; „Press and hold Alt, then tap Tab until you get to
#   the window you want to open“ (Google, „Multitask with windows & tabs“, https://support.google.com/chromebook/answer/177891).
# - Ctrl ir N atidaro naują langą „Chrome“, „Edge“ ir „Firefox“ naršyklėse.
# - „Mac“ taškų spalva – ne vienintelis ženklas: pamoka sako ir vietą (kairysis, vidurinis, dešinysis).
# Paveikslėliai – piešiniai be žodžių (media/shared/window/): ekranas su langu, jo brūkšnelis ir naršyklės ženklas
# apatinėje juostoje; tas pats „Mac“ ekrane su trimis taškais ir juosta su mažu lango paveikslėliu prieš šiukšlinę;
# klaviatūra su Alt ir Tab ir ekranas su langų perjungikliu; „Mac“ klaviatūra su „Command“ ir Tab ir juosta su
# šypsenėle; abiejų rūšių lango mygtukai (klausimui).
id: 180-hide-window
status: published
order: 420
group: device
reviewed: 2026-12-26
title: Paslėpkite langą ir susigrąžinkite jį
summary: Langas dingo? Greičiausiai jis tik paslėptas apačioje. Išmokite jį susigrąžinti ir pereiti iš vieno lango į kitą.
minutes: 3
recipe: how-to
level: start
teaches: [hide-window]
skills: {hide-window: Paslėpti langą ir jį susigrąžinti}
platforms: [windows, mac, chromebook]
short:
  - "„Windows“ ir „Chromebook“ kompiuteriuose langą paslepia brūkšnelis jo viršuje dešinėje, uždaro kryželis. Į kitą langą pereisite laikydami nuspaustą Alt ir paspaudę Tab."
  - "„Mac“ kompiuteryje langą paslepia geltonas taškas jo viršuje kairėje, uždaro raudonas. Į kitą programą pereisite laikydami nuspaustą Cmd ir paspaudę Tab."
  - Paslėptas langas lieka apatinėje juostoje. Spustelėkite jo piktogramą, ir jis grįš.
steps:
  - title: Paslėpti ar uždaryti?
    kind: read
    text: Langas dabar trukdo, bet netrukus jo vėl reikės. Ką su juo darote?
    compare:
      - text: Paslepiu – jis liks apatinėje juostoje
        why: Tinka. Paslėptas langas lieka atidarytas, tik jo nematyti.
        good: true
      - text: Uždarau ir vėliau atidarysiu iš naujo
        why: Galima, bet tai, ką rašėte ar skaitėte, gali dingti.
        good: false
      - text: Išskleidžiu per visą ekraną
        why: Tada jis užstos dar daugiau.
        good: false
  - title: Paslėpkite šį langą ir susigrąžinkite
    kind: do
    only: [windows, chromebook]
    away: none
    text: Lango viršuje dešinėje spustelėkite brūkšnelį (1) – langas su šia pamoka pasislėps. Tada apatinėje juostoje spustelėkite naršyklės piktogramą (2), ir pamoka grįš.
    image:
      src: media/shared/window/window-hide.svg
      alt: 'Ekranas su langu ir apatine juosta. 1 – lango viršuje dešinėje apibrėžtas brūkšnelis. 2 – apatinėje juostoje apibrėžta pirmoji piktograma, gaublys; virš jo rodyklė žemyn.'
    tip: Viršuje mygtukų nėra? Naršyklė užima visą ekraną – paspauskite F11 („Chromebook“ – viso ekrano klavišą viršutinėje eilėje). F11 neveikia? Laikydami nuspaustą Fn, paspauskite F11.
  - title: Paslėpkite šį langą ir susigrąžinkite
    kind: do
    only: [mac]
    away: none
    text: Lango viršuje kairėje spustelėkite vidurinį, geltoną tašką (1) – langas su šia pamoka nusileis į apatinę juostą. Ten, dešinėje, spustelėkite mažą jo paveikslėlį (2), ir pamoka grįš.
    image:
      src: media/shared/window/window-hide-mac.svg
      alt: 'Ekranas su langu ir apatine juosta. 1 – lango viršuje kairėje apibrėžtas vidurinis, geltonas taškas. 2 – juostos dešinėje, prieš šiukšlinę, apibrėžtas mažas lango paveikslėlis.'
    tip: Paveikslėlio nėra? Spustelėkite naršyklės piktogramą toje juostoje. Geltonas taškas pilkas? Langas užima visą ekraną – pirmiau spustelėkite žaliąjį.
  - title: Pereikite iš lango į langą
    kind: do
    only: [windows, chromebook]
    away: true
    text: Laikydami nuspaustą Ctrl, paspauskite N – atsidarys naujas, tuščias langas. Laikydami nuspaustą Alt (1), paspauskite Tab (2) – grįšite į pamoką. Lygiai taip grįžkite į tuščią langą ir uždarykite jį kryželiu.
    image:
      src: media/shared/window/window-switch.svg
      alt: 'Klaviatūra ir ekranas. 1 – apibrėžtas klavišas Alt apačioje. 2 – apibrėžtas kairysis antros eilės klavišas su rodykle. Ekrane – tamsi juosta su dviem langais, pirmasis apvestas.'
    tip: Langų daugiau nei du? Laikydami nuspaustą Alt, spauskite Tab, kol bus apvestas reikiamas, tada atleiskite Alt.
  - title: Pereikite iš lango į langą
    kind: do
    only: [mac]
    away: true
    text: Apatinėje juostoje, pačioje kairėje, spustelėkite šypsenėlę – „Finder“ (1). Atsidarys aplankų langas. Laikydami nuspaustą Cmd (2), paspauskite Tab (3) – grįšite į pamoką. Aplankų langą vėliau uždarykite raudonu tašku.
    image:
      src: media/shared/window/window-switch-mac.svg
      alt: 'Klaviatūra ir ekranas. 1 – ekrano juostoje apibrėžta pirmoji piktograma, šypsenėlė. 2 – apibrėžtas klavišas su kilpų ženklu apatinėje eilėje. 3 – klavišas su rodykle į brūkšnį antroje eilėje.'
    tip: Programų daugiau nei dvi? Laikydami nuspaustą Cmd, spauskite Tab, kol bus pažymėta reikiama, tada atleiskite Cmd.
---
Langas vis tiek dingo? Laikydami nuspaustą Alt, spauskite Tab, kol jį rasite („Mac“ – Cmd ir Tab). Netyčia uždarėte naršyklės skirtuką? [Grąžinkite jį](lesson:103-reopen-tab).
