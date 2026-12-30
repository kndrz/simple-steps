---
# Saugumo pamoka: „Google“ slaptažodžių tvarkyklės slaptažodžių patikra. Ne mokinio tekstas.
# Kodėl ši pamoka: kas išsaugo slaptažodžius „Google“ paskyroje, per minutę sužino, kurie jų nutekėję, pasikartoja
# ar silpni, ir žino, ką keisti pirmiausia. Kaip pakeisti – pamokos 03-passwords ir 76-reset-password.
# Facts checked 2026-12-26 (faktai patikrinti):
# - https://support.google.com/accounts/answer/9457609?hl=lt („Pažeistų slaptažodžių keitimas „Google“ paskyroje“):
#   kitose naršyklėse „Apsilankykite adresu passwords.google.com“, „Pasirinkite Eiti į Slaptažodžio tikrinimo
#   funkciją“ ir tada „Tikrinti slaptažodžius“, „Gali reikėti prisijungti“; nuoroda į patikrą –
#   https://passwords.google.com/checkup/start. „Chrome“ kompiuteryje: „Daugiau“ › „Slaptažodžiai ir automatinis
#   pildymas“ › „„Google“ slaptažodžių tvarkyklė“, „Kairėje pasirinkite Patikra“. Grupės: „atskleisti“, „silpni“,
#   „naudojami keliose paskyrose“; skyriai apie pažeistus, pakartotinai naudojamus ir nesudėtingus slaptažodžius;
#   „Rekomenduojame kuo greičiau pakeisti visus pažeistus slaptažodžius.“
# - Tas pats puslapis angliškai (https://support.google.com/accounts/answer/9457609?hl=en): „Go to Password
#   Checkup“, „Check passwords“; mygtuko „Change password“ prie paskyros puslapis neaprašo.
# Rezultatų ekrano niekas nematė (reikia prisijungti): grupių eilučių žodžiai ir mygtukas prie svetainės, kuris ją
# atidaro, todėl žingsniuose aprašyti ženklais ir vieta, o unverified: tai sako.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/pwcheck/*.svg), puslapis be įrenginio rėmo,
# viršuje adresas passwords.google.com, dešinėje padidinta: skydas su varnele ir mėlynas mygtukas; trys eilutės
# (raudonas trikampis, du kvadratai, žemi stulpeliai), sunumeruotos 1–3; svetainių sąrašas su mygtuku dešinėje.
id: 207-password-checkup
status: published
order: 477
group: safe
reviewed: 2026-12-26
sensitive: true
unverified: "Žodžiai paimti iš lietuviško „Google“ pagalbos puslapio; patikros rezultatų ekrano tikrame įrenginyje niekas nematė"
title: Patikrinkite savo slaptažodžius
summary: Slaptažodžius saugote „Google“ paskyroje? Per minutę sužinosite, kurie nutekėjo ar kartojasi ir ką keisti pirmiausia.
minutes: 3
recipe: how-to
level: confident
teaches: [password-checkup]
skills: {password-checkup: Patikrinti išsaugotus slaptažodžius}
uses: [email-address, reset-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite „Google“ [slaptažodžių patikrą](https://passwords.google.com/checkup/start) ir prisijunkite prie „Google“ paskyros.
  - Paspauskite „Tikrinti slaptažodžius“.
  - Pirmiausia pakeiskite pažeistus (nutekėjusius) slaptažodžius.
  - Paskui – tuos, kuriuos naudojate keliose paskyrose, ir silpnus.
steps:
  - title: Paleiskite patikrą
    kind: do
    open: {url: https://passwords.google.com/checkup/start, label: passwords.google.com, name: Google}
    text: Atsidarys „Google“ slaptažodžių tvarkyklė. Jei reikės, prisijunkite prie „Google“ paskyros.
    there: Ten paspauskite **Tikrinti slaptažodžius** (1).
    image:
      src: media/shared/pwcheck/pw-open.svg
      alt: 'Puslapis passwords.google.com. Dešinėje padidinta: skydas su varnele, po juo apibrėžtas mėlynas mygtukas, 1.'
      marked: [Tikrinti slaptažodžius]
    tip: 'Naršyklėje „Chrome“ patikrą rasite ir taip: paspauskite „Daugiau“, tada „Slaptažodžiai ir automatinis pildymas“. Atidarykite „Google“ slaptažodžių tvarkyklę ir kairėje paspauskite „Patikra“. „iPhone“ telefone slaptažodžius, išsaugotus „Apple“ programėlėje „Slaptažodžiai“, tikrina pati ta programėlė.'
  - title: Pažiūrėkite, kas rasta
    kind: do
    text: 'Patikra rodo tris grupes: pažeisti (1), naudojami keliose paskyrose (2) ir silpni (3). Pirmiausia paspauskite eilutę su raudonu trikampiu (1).'
    image:
      src: media/shared/pwcheck/pw-groups.svg
      alt: 'Puslapis passwords.google.com su trimis eilutėmis. 1 – su raudonu trikampiu. 2 – su dviem kvadratais. 3 – su žemais stulpeliais.'
      marked: [raudonu trikampiu]
    tip: Visur žalia? Keisti nieko nereikia. Grupės nėra? Vadinasi, joje nieko nerasta.
  - title: Pakeiskite nutekėjusį slaptažodį
    kind: do
    text: Prie svetainės paspauskite mygtuką dešinėje (1) – atsidarys ta svetainė. Ten pasikeiskite slaptažodį. Paskui pakeiskite ir keliose paskyrose naudojamus slaptažodžius.
    image:
      src: media/shared/pwcheck/pw-change.svg
      alt: 'Svetainių sąrašas su raudonu trikampiu viršuje. Dešinėje padidinta: prie pirmosios svetainės apibrėžtas mygtukas, 1.'
      marked: [mygtuką dešinėje]
    tip: Kaip pakeisti, rodo pamoka „Pamiršote slaptažodį? Susikurkite naują“. Naujas slaptažodis turi būti ilgas ir kitoks nei kitur, kaip pamokoje „Saugūs slaptažodžiai“.
---
Pažeistas slaptažodis dar nereiškia, kad kas nors prisijungė – tiesiog pakeiskite jį pirmą.
