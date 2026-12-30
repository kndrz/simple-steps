---
# Pamoka: išversti el. laišką „Gmail“. Ne mokinio tekstas.
# Kodėl ši pamoka: laiškai iš užsienio parduotuvių, darbdavių ar giminaičių užsienyje ateina kalba, kurios žmogus
#   neskaito. „Gmail“ laišką išverčia tame pačiame lange – nereikia nieko kopijuoti. Šalia – 152 (išversti tinklalapį),
#   315 (išversti dokumentą), 339 (patikrinti vertimą verčiant atgal).
# Faktai (skaityta 2026-12-28):
# - „Gmail“ pagalba „„Gmail“ pranešimų vertimas“ lietuviškai (https://support.google.com/mail/answer/13846620?hl=lt):
#   kompiuteryje – atidaryti pranešimą, spustelėti „Daugiau“, tada „Versti pranešimą“; „Android“ – palietus „Daugiau“,
#   „Versti pranešimą“; kai laiško kalba nesutampa su jūsų kalba, viršuje rodoma juosta su pasiūlymu išversti; kitą
#   kalbą galima pasirinkti viršuje; tinka tik „Google“ paskyroms, ne IMAP.
# - „Google Workspace Updates“ (2023-08, https://workspaceupdates.googleblog.com/2023/08/adding-gmail-translation-to-mobile.html):
#   vertimas atsirado „Gmail“ programėlėse „Android“ ir „iOS“.
# - „iPhone“ programėlės vertimo žodžių lietuviškai nerasta (pagalbos puslapis jo neaprašo), todėl pamoka žymima
#   unverified.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/translatemail/. Šalies faktų nėra.
id: 434-translate-email
status: published
unverified: "„Versti pranešimą“ paimta iš „Gmail“ pagalbos kompiuteriui ir „Android“; „iPhone“ programėlės žodžių niekas nematė; tikrame telefone niekas nepatikrino, ar tai laiško, o ne ekrano viršaus trys taškai"
order: 703
group: internet
reviewed: 2026-12-28
title: Laiškas angliškai ar kita kalba? „Gmail“ jį išvers
summary: Laišką iš užsienio parduotuvės ar darbdavio „Gmail“ išvers į jūsų kalbą dviem paspaudimais. Vertimas atsiras tame pačiame laiške.
minutes: 2
recipe: how-to
level: everyday
teaches: [translate-email]
skills: {translate-email: Išversti el. laišką}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - „Gmail“ pašte atidarykite laišką.
  - Laiško viršuje, šalia lenktos rodyklės, paspauskite tris taškus, tada **Versti pranešimą**.
  - Laiškas bus išverstas tame pačiame lange.
  - Vertimas nebūna tobulas – sumas ir datas svarbiame laiške palyginkite su originalu.
steps:
  - title: Išverskite laišką
    kind: do
    only: [windows, mac, chromebook]
    away: true
    text: „Gmail“ pašte atidarykite laišką. Laiško viršuje dešinėje, šalia lenktos rodyklės, spustelėkite tris taškus (1), tada **Versti pranešimą** (2).
    image:
      src: media/shared/translatemail/computer.svg
      alt: 'Laiškas naršyklės lange. 1 – laiško viršuje dešinėje apibrėžti trys taškai. 2 – atsidariusiame sąraše apibrėžta eilutė.'
      marked: [Versti pranešimą]
    tip: Laiško viršuje jau rodoma juosta su pasiūlymu išversti? Spustelėkite ją – tai tas pats.
  - title: Išverskite laišką
    kind: do
    only: [android, iphone]
    away: true
    text: Programėlėje „Gmail“ atidarykite laišką. Laiško viršuje dešinėje, šalia lenktos rodyklės, paspauskite tris taškus (1), tada **Versti pranešimą** (2).
    image:
      src: media/shared/translatemail/phone.svg
      alt: 'Du telefonai. 1 – laiško viršuje dešinėje apibrėžti trys taškai. 2 – kitame telefone, atsidariusiame sąraše, apibrėžta eilutė.'
      marked: [Versti pranešimą]
    tip: Norite versti į kitą kalbą? Ją pasirinksite vertimo juostoje laiško viršuje.
  - title: Perskaitykite vertimą
    kind: read
    text: |
      Vertimas atsiras tame pačiame laiške. Jis padeda suprasti esmę, bet nebūna tobulas. Sąskaitoje ar sutartyje sumas ir datas palyginkite su originalu.
    warning: Nepažįstamas siuntėjas prašo pinigų ar slaptažodžio? Vertimas laiško nepadaro tikru – tai gali būti sukčiai.
---
Svetainė kita kalba? Kaip ją išversti, rodo pamoka [„Skaitykite tinklalapį savo kalba“](lesson:152-translate-page).

Kaip išversti visą dokumentą, rodo pamoka [„Dokumentas kita kalba? Išverskite visą failą“](lesson:315-translate-file).
