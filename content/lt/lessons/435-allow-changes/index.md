---
# Saugumo pamoka: „Windows“ langas, kuriame klausiama, ar leisti programai atlikti pakeitimus (vartotojo abonemento
#   valdymas, UAC). Ne mokinio tekstas.
# Kodėl ši pamoka: įdiegiant programą iš svetainės, ekranas patamsėja ir atsiranda langas su klausimu. Vieni sustingsta
#   ir nebežino, ką spausti, kiti spaudžia „Taip“ bet kam – ir tada, kai to liepia telefonu skambinantis „pagalbininkas“.
#   Šalia – 237 (saugiai įsidiegti programą), 197 (skambina ir liepia įsidiegti programą).
# Faktai (skaityta 2026-12-28):
# - „Microsoft Learn“ „How User Account Control works“ (https://learn.microsoft.com/nl-nl/windows/security/application-security/application-control/user-account-control/how-it-works,
#   atnaujinta 2026-04-23): administratoriui rodomas sutikimo langas, paprastam naudotojui – langas su slaptažodžiu;
#   „Windows“ pirmiausia nustato programos leidėją; pilkas fonas – „Windows“ programa ar patvirtinto leidėjo programa,
#   geltonas – nepasirašyta ar nepatikima programa; saugus darbalaukis patamsina ekraną, ir kol neatsakysite, kiti
#   darbai sustabdomi.
# - „Microsoft“ pagalba „User Account Control settings“ (https://support.microsoft.com/lt-lt/windows/security/user-account-control-settings,
#   atnaujinta 2026-11-26): UAC saugo nuo neleistinų „Windows“ pakeitimų.
# - Lango klausimo lietuviškų žodžių nerasta, todėl pamoka jo necituoja ir moko skaityti programos pavadinimą;
#   mygtukai „Taip“ ir „Ne“ tikrame ekrane nematyti (unverified).
# - Skambinantys „pagalbininkai“, liepiantys įsidiegti programą: kaip 197 pamokoje.
# Paveikslėliai: nauji bežodžiai piešiniai media/shared/allowchanges/. Šalies faktų nėra.
id: 435-allow-changes
status: published
unverified: "Lango klausimo lietuviškų žodžių nerasta, todėl jis necituojamas; mygtukų „Taip“ ir „Ne“ tikrame ekrane niekas nematė"
order: 704
group: safe
reviewed: 2026-12-28
title: „Windows“ klausia leidimo programai? Patikrinkite, ar ją paleidote patys
summary: Įdiegiant programą, ekranas patamsėja ir „Windows“ klausia, ar leisti jai atlikti pakeitimus. Spustelėkite „Taip“ tik tada, kai programą ką tik paleidote patys.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [allow-changes]
skills: {allow-changes: Atsakyti į „Windows“ leidimo klausimą}
uses: [install-program]
platforms: [windows]
short:
  - Ekranas patamsėjo ir atsirado langas? „Windows“ klausia, ar leisti programai atlikti pakeitimus kompiuteryje.
  - Lange perskaitykite programos pavadinimą.
  - Ją ką tik paleidote patys? Spustelėkite **Taip**. Nežinote, kas tai? Spustelėkite **Ne**.
  - Kas nors telefonu liepia spustelėti „Taip“? Tai sukčiai – padėkite ragelį.
steps:
  - title: Kas tai?
    kind: read
    text: |
      Kai programa nori įsidiegti ar pakeisti kompiuterio nustatymus, ekranas patamsėja ir atsiranda langas (1). „Windows“ klausia, ar leisti tai programai atlikti pakeitimus. Kol neatsakysite, nieko kito spustelėti nepavyks.
    image:
      src: media/shared/allowchanges/window.svg
      alt: 'Patamsėjęs kompiuterio ekranas. 1 – viduryje apibrėžtas šviesus langas su programos ženklu ir dviem mygtukais apačioje.'
  - title: Ką darote?
    kind: read
    text: |
      Nieko nediegiate, o ekranas staiga patamsėja ir „Windows“ klausia leidimo nežinomai programai. Ką darote?
    compare:
      - text: Spustelėju „Taip“, kad langas dingtų
        why: Ne. Taip galite įsileisti kenkėjišką programą.
        good: false
      - text: Spustelėju „Ne“
        why: Tinka. Neleiskite to, ko nepaleidote patys.
        good: true
  - title: Perskaitykite ir atsakykite
    kind: read
    text: |
      Lange perskaitykite programos pavadinimą (1). Tai programa, kurią ką tik paleidote patys? Spustelėkite **Taip** (2). Nežinote, kas tai, ar nieko nepaleidote? Spustelėkite **Ne** (3).
    image:
      src: media/shared/allowchanges/answer.svg
      alt: 'Padidintas langas. 1 – viršuje apibrėžta eilutė su programos ženklu ir pavadinimu. Apačioje 2 – apibrėžtas kairysis mygtukas, 3 – apibrėžtas dešinysis mygtukas.'
      marked: [Taip, Ne]
    tip: Lango viršus geltonas? Tai reiškia, kad „Windows“ nežino, kas programą sukūrė. Spustelėkite „Taip“ tik tada, kai tikrai žinote, iš kur ją gavote.
  - title: Kai liepia kitas
    kind: read
    text: |
      Spustelėjus „Taip“, programa gali keisti viską kompiuteryje. Todėl leidimą duokite tik tai programai, kurią paleidote patys ir gavote iš patikimos vietos.
    tip: Lange prašoma slaptažodžio ar PIN kodo? Įrašykite tą, kuriuo prisijungiate prie kompiuterio. Jo nežinote? Paklauskite to, kas kompiuterį tvarko.
    warning: „Banko“ ar „Microsoft“ darbuotojas telefonu liepia spustelėti „Taip“? Tai sukčiai – spustelėkite „Ne“ ir padėkite ragelį.
---
Kaip saugiai įsidiegti programą, rodo pamoka [„Saugiai įsidiekite programą į kompiuterį“](lesson:237-install-program).

Kodėl skambinančių „pagalbininkų“ klausyti nereikia, paaiškinta pamokoje [„Skambina ir liepia įsidiegti programą? Padėkite ragelį“](lesson:197-remote-access-scam).
