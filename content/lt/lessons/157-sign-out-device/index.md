---
# Saugos pamoka: atjungti seną ar pamestą telefoną nuo „Google“ paskyros. Ne mokinio tekstas.
# Kodėl ši pamoka: parduotas, pamestas ar pavogtas telefonas vis dar atidaro jūsų el. paštą; paskyros įrenginių sąrašas
# atjungia jį iš kito įrenginio. Pamokos 41 (rasti pamestą telefoną) ir 80 (apsaugoti el. paštą) šalia.
# Šaltiniai (skaityta 2026-12-26): myaccount.google.com › „Security & sign-in“ › „Your devices“ › „Manage all devices“ ›
# įrenginys › „Sign out“; to paties pavadinimo įrenginiai gali būti keli – atjunkite visus
# (https://support.google.com/accounts/answer/3067630). Užrakinti ar ištrinti: https://support.google.com/accounts/answer/7177579.
# Mygtukas atidaro įrenginių puslapį tiesiai (myaccount.google.com/device-activity).
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/devices/devices-signout.svg, devices-signout-computer.svg).
id: 157-sign-out-device
status: published
order: 397
group: safe
reviewed: 2026-12-26
unverified: "Eiga paimta iš „Google“ pagalbos anglų kalba; lietuviškų užrašų tikrame ekrane niekas nematė"
title: Atjunkite seną ar pamestą telefoną nuo „Google“ paskyros
summary: Telefoną pardavėte, pametėte ar jį pavogė? Atjunkite jį nuo paskyros iš kito įrenginio, ir jūsų el. paštas jame nebeatsidarys.
minutes: 3
recipe: how-to
level: everyday
sensitive: true
teaches: [sign-out-device]
skills: {sign-out-device: Atjungti įrenginį nuo paskyros}
uses: [strong-password]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Pametėte telefoną? Pirma pabandykite jį rasti.
  - Kitame įrenginyje atidarykite „Google“ paskyros įrenginių sąrašą ir prisijunkite.
  - Paspauskite seno ar pamesto telefono eilutę, tada „Atsijungti“.
  - Kelios eilutės tuo pačiu pavadinimu? Atjunkite visas.
  - Telefoną pavogė? Pakeiskite ir slaptažodį.
steps:
  - title: Kodėl atjungti
    kind: read
    text: |
      Telefonas, kuriame esate prisijungę, atidaro jūsų el. paštą ir nuotraukas. Kai telefonas nebe jūsų, atjunkite jį.
    compare:
      - text: Parduodu telefoną ir atjungiu jį nuo paskyros
        why: Tinka. Naujas savininkas jūsų laiškų nematys.
        good: true
      - text: Pametu telefoną ir laukiu, gal atsiras
        why: Rizikinga. Pirma pabandykite jį rasti, o neradę atjunkite.
        good: false
  - title: Atjunkite telefoną
    kind: do
    only: [android, iphone]
    open: {url: https://myaccount.google.com/device-activity, name: Google}
    text: |
      Mygtukas žemiau atidaro jūsų „Google“ paskyros įrenginių sąrašą.
    there: Ten prisijunkite, paspauskite seno ar pamesto telefono eilutę (1), tada **Atsijungti** (2).
    image:
      src: media/shared/devices/devices-signout.svg
      alt: 'Du telefonai su paskyros puslapiu. 1 – įrenginių sąraše apibrėžta eilutė su telefono ženklu. 2 – įrenginio puslapyje apibrėžtas mėlynas mygtukas.'
      marked: [Atsijungti]
    tip: Prašoma patvirtinti pamestame telefone? Pasirinkite kitą būdą, pavyzdžiui, SMS. Kelios eilutės tuo pačiu telefono pavadinimu? Atjunkite visas. Sąraše matote įrenginį, kurio nepažįstate? Atjunkite ir jį, tada pakeiskite slaptažodį.
  - title: Atjunkite telefoną
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://myaccount.google.com/device-activity, name: Google}
    text: |
      Mygtukas žemiau atidaro jūsų „Google“ paskyros įrenginių sąrašą.
    there: Ten prisijunkite, paspauskite seno ar pamesto telefono eilutę (1), tada **Atsijungti** (2).
    image:
      src: media/shared/devices/devices-signout-computer.svg
      alt: 'Du naršyklės langai su paskyros puslapiu. 1 – įrenginių sąraše apibrėžta eilutė su telefono ženklu. 2 – įrenginio puslapyje apibrėžtas mėlynas mygtukas.'
      marked: [Atsijungti]
    tip: Prašoma patvirtinti pamestame telefone? Pasirinkite kitą būdą, pavyzdžiui, SMS. Kelios eilutės tuo pačiu telefono pavadinimu? Atjunkite visas. Sąraše matote įrenginį, kurio nepažįstate? Atjunkite ir jį, tada pakeiskite slaptažodį.
---
Pamestą telefoną pirma pabandykite rasti ar išvalyti. Kaip tai padaryti, rodo pamoka „Pasiruoškite rasti pamestą telefoną“. Atjunkite po to: atjungto „Android“ telefono paieška nebematys. Telefoną pavogė? Pakeiskite ir „Google“ slaptažodį – sugalvokite naują, kaip rodo pamoka „Saugūs slaptažodžiai“.
