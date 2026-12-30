---
# Saugumo pamoka: atkūrimo telefono numeris ir el. pašto adresas „Google“ paskyroje. Ne mokinio tekstas.
# Kodėl ši pamoka: pamiršus slaptažodį ar kam nors perėmus paskyrą, „Google“ kodą siunčia į atkūrimo telefoną ar
# el. paštą; be jų paskyrą atgauti gali nepavykti. 76 pamoka (naujas slaptažodis) ir 80 (patvirtinimas dviem
# veiksmais) – šalia; 207 – tas pats „Google“ puslapių stilius.
# Faktai (skaityta 2026-12-27, https://support.google.com/accounts/answer/183723?hl=lt):
# - „Atidarykite „Google“ paskyrą“, „Spustelėkite „Sauga ir prisijungimas““, skiltyje „Kaip prisijungiate prie
#   „Google““ – „Atkūrimo telefono numeris“ ir „Atkūrimo el. pašto adresas“; „Gali tekti prisijungti“.
# - Telefonas – „Kad gautumėte prisijungimo kodą“, „Kad kitiems asmenims nebūtų leidžiama naudoti paskyros be jūsų
#   leidimo“; el. paštas – „Pasirinkite reguliariai naudojamą el. pašto adresą, bet ne tą, kurį naudojate prisijungdami
#   prie „Google“ paskyros“.
# - Pakeitimai gali įsigalioti iki 7 dienų; tą laiką kodai gali būti siunčiami ir senais duomenimis (pagalbos puslapis
#   švedų k., 2026-12-06 kopija).
# - Nuoroda https://myaccount.google.com/security atidaro skiltį „Sauga ir prisijungimas“ iškart.
# - Numerio ir kodo langų mygtukų pavadinimų pagalba nesako: pamoka rodo laukelius piešinyje.
# Paveikslėliai – piešiniai be žodžių (media/shared/recovery/): saugos puslapis su padidintu eilučių sąrašu; numerio
# laukelis ir šeši kodo langeliai su žinute; eilutė su voku ir el. pašto laukelis.
id: 293-google-recovery
status: published
order: 562
group: safe
reviewed: 2026-12-27
sensitive: true
unverified: "Eilučių pavadinimai paimti iš lietuviško „Google“ pagalbos puslapio; numerio ir kodo langų tikrame ekrane niekas nematė"
title: Pasiruoškite atgauti „Google“ paskyrą
summary: Pamiršote slaptažodį ar paskyrą kas nors perėmė? „Google“ atsiųs kodą į jūsų telefoną ar kitą el. paštą, jei juos pridėsite dabar.
minutes: 3
recipe: how-to
level: everyday
teaches: [recovery-info]
skills: {recovery-info: Pridėti atkūrimo telefono numerį ir el. pašto adresą}
uses: [email-address]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite „Google“ paskyros [saugos puslapį](https://myaccount.google.com/security) ir prisijunkite.
  - Paspauskite **Atkūrimo telefono numeris**, įrašykite numerį ir žinute gautą kodą.
  - Paspauskite **Atkūrimo el. pašto adresas** ir įrašykite kitą savo adresą, ne tą, kuriuo prisijungiate.
  - Pakeitę telefono numerį, atnaujinkite jį ir čia.
steps:
  - title: Kokį el. pašto adresą pridėti?
    kind: read
    text: Į atkūrimo el. paštą ateis kodas, kai į paskyrą patekti nebegalėsite. Todėl tinka ne kiekvienas adresas.
    compare:
      - text: Kitas jūsų el. paštas, kurį dažnai skaitote
        why: Tinka. Kodą pamatysite iškart.
        good: true
      - text: Tas pats adresas, kuriuo prisijungiate
        why: Netinka. Užrakintos paskyros laiškų neperskaitysite.
        good: false
      - text: Senas darbo el. paštas, kurio nebetikrinate
        why: Netinka. Kodas ateis ten, kur jo nepamatysite.
        good: false
    tip: Kito adreso neturite? Pakaks ir telefono numerio.
  - title: Atidarykite saugos puslapį
    kind: do
    open: {url: https://myaccount.google.com/security, label: myaccount.google.com, name: Google}
    text: Atsidarys „Google“ paskyros saugos puslapis. Prašoma prisijungti? Prisijunkite prie paskyros.
    there: Ten paspauskite **Atkūrimo telefono numeris** (1).
    image:
      src: media/shared/recovery/open.svg
      alt: 'Puslapis su eilučių sąrašu. Dešinėje padidinta: keturios eilutės, 1 – apibrėžta trečia, su telefono ženklu.'
      marked: [Atkūrimo telefono numeris]
    tip: Eilutės nematote? Slinkite žemyn iki skilties **Kaip prisijungiate prie „Google“**.
  - title: Įrašykite telefono numerį
    kind: do
    away: notice
    text: Įrašykite savo mobiliojo telefono numerį (1) ir paspauskite mėlyną mygtuką. Į telefoną ateis žinutė su kodu – įrašykite jį (2).
    warning: Kodo niekam nesakykite.
    image:
      src: media/shared/recovery/phone.svg
      alt: 'Du puslapiai. 1 – apibrėžtas numerio laukelis. 2 – kitame puslapyje apibrėžti šeši kodo langeliai, viršuje – žinutė su šešiais ženklais.'
    tip: Telefone kodą skaitykite pranešime, žinutės neatidarę. Numeris jau įrašytas? Patikrinkite, ar jis tikrai jūsų dabartinis.
  - title: Pridėkite el. pašto adresą
    kind: do
    text: Grįžkite į saugos puslapį ir paspauskite **Atkūrimo el. pašto adresas** (1). Įrašykite kitą savo adresą (2) ir paspauskite mėlyną mygtuką.
    image:
      src: media/shared/recovery/email.svg
      alt: 'Du puslapiai. 1 – sąraše apibrėžta eilutė su voko ženklu. 2 – kitame puslapyje apibrėžtas el. pašto laukelis.'
      marked: [Atkūrimo el. pašto adresas]
    tip: Jei „Google“ atsiųs kodą į tą adresą, atidarykite laišką ir įrašykite kodą.
---
Pamiršote slaptažodį? „Google“ atsiųs kodą į šį telefoną ar adresą, o kaip susikurti naują slaptažodį, rodo pamoka [„Pamiršote slaptažodį? Susikurkite naują“](lesson:76-reset-password).

Pakeitę telefono numerį ar el. paštą, čia juos ir atnaujinkite. Dar geriau paskyrą apsaugo patvirtinimas dviem veiksmais – [„Apsaugokite el. paštą telefonu“](lesson:80-two-step).
