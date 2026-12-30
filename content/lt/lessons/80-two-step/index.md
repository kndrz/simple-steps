---
# Įrenginio pamoka: „Google“ paskyros (el. pašto) patvirtinimas dviem veiksmais. Ne mokinio tekstas.
# Kodėl ši pamoka: nutekėjęs ar atspėtas slaptažodis – dažniausias kelias, kuriuo perimamas el. paštas, o per jį ir
# kitos paskyros. Antras žingsnis telefone tą kelią uždaro.
# Faktai (skaityta 2026-12-25, https://support.google.com/accounts/answer/185839?hl=lt):
# - „Atidarykite „Google“ paskyrą“, „Sauga ir prisijungimas“, skiltyje „Kaip prisijungiate prie „Google“ pasirinkite
#   „Įjungti patvirtinimą dviem veiksmais“, „Atlikite ekrane pateiktus veiksmus“.
# - Atsarginiai kodai: „Patvirtinimas dviem veiksmais“ puslapyje, skiltis „Atsarginiai kodai“, „Gauti atsarginių kodų“
#   (https://support.google.com/accounts/answer/1187538?hl=lt).
# - Antras žingsnis gali būti „Google“ raginimas telefone, SMS ar balso kodas, autentifikavimo programėlė, atsarginiai
#   kodai, saugos raktas ar slaptaraktis.
# Ekranų niekas nematė (reikia prisijungti), todėl piešta bendrai ir unverified:.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/twostep/): paskyros puslapis su skydo eilute
# („iPhone“ – twostep-open-iphone.svg);
# sąrašo eilutė su telefono ženklu ir kitame puslapyje mėlynas mygtukas; klausimas telefone su įrenginio ir vietos
# langeliu, dviem mygtukais (dešinysis mėlynas). Jokių žodžių, tekstas – juostos.
id: 80-two-step
status: published
order: 308
group: safe
reviewed: 2026-12-25
sensitive: true
unverified: "Žodžiai paimti iš lietuviško „Google“ pagalbos puslapio; paskyros ekranų tikrame telefone niekas nematė"
title: Apsaugokite el. paštą telefonu
summary: Kas nors sužinojo slaptažodį? Įjungus patvirtinimą dviem veiksmais, jis vis tiek neprisijungs – reikės ir jūsų telefono.
minutes: 4
recipe: how-to
level: everyday
teaches: [two-step]
uses: [email-address, strong-password]
skills: {two-step: Įjungti patvirtinimą dviem veiksmais}
platforms: [android, iphone]
short:
  - Atidarykite „Google“ paskyrą ir joje – skiltį „Sauga ir prisijungimas“.
  - Pasirinkite „Patvirtinimas dviem veiksmais“ ir paspauskite „Įjungti“.
  - Nuo šiol telefonas klaus, ar tai jūs prisijungiate.
  - Ne jūs? Paspauskite „Ne“ ir pasikeiskite slaptažodį.
  - Iškart užsirašykite atsarginius kodus ir laikykite juos namie – jų reikės, jei pamesite telefoną.
steps:
  - title: Atidarykite saugos nustatymus
    kind: do
    only: [android]
    away: true
    text: Atidarykite „Google“ paskyrą. Nustatymuose paspauskite **Google**, tada **Tvarkyti „Google“ paskyrą**. Paspauskite **Sauga ir prisijungimas** (1).
    image:
      src: media/shared/twostep/twostep-open.svg
      alt: 'Telefonas su paskyros puslapiu. 1 – apibrėžta eilutė su skydo ženklu.'
      marked: [Sauga ir prisijungimas]
      unmarked: {Google: earlier, Tvarkyti „Google“ paskyrą: earlier}
    tip: Kompiuteryje ar telefono naršyklėje paskyra atsidaro adresu myaccount.google.com. Eilutės nematote? Viršutinę juostą perbraukite į kairę.
  - title: Atidarykite saugos nustatymus
    kind: do
    only: [iphone]
    away: true
    text: Atidarykite „Google“ paskyrą. „Gmail“ programėlėje paspauskite savo nuotrauką, tada **Tvarkyti „Google“ paskyrą**. Paspauskite **Sauga ir prisijungimas** (1).
    image:
      src: media/shared/twostep/twostep-open-iphone.svg
      alt: '„iPhone“ su paskyros puslapiu. 1 – apibrėžta eilutė su skydo ženklu.'
      marked: [Sauga ir prisijungimas]
      unmarked: {Tvarkyti „Google“ paskyrą: earlier}
    tip: Kompiuteryje ar telefono naršyklėje paskyra atsidaro adresu myaccount.google.com. Eilutės nematote? Viršutinę juostą perbraukite į kairę.
  - title: Įjunkite patvirtinimą dviem veiksmais
    kind: do
    away: true
    text: Skiltyje apie prisijungimą prie „Google“ paspauskite **Patvirtinimas dviem veiksmais** (1). Paspauskite **Įjungti** (2) ir vykdykite nurodymus ekrane. Įjungę ten pat paspauskite **Atsarginiai kodai** ir užsirašykite juos. Laikykite namie – jų reikės, jei pamesite telefoną.
    image:
      src: media/shared/twostep/twostep-on.svg
      alt: 'Du telefonai. 1 – sąraše apibrėžta eilutė su telefono ženklu. 2 – kitame puslapyje apačioje apibrėžtas mėlynas mygtukas.'
      marked: [Patvirtinimas dviem veiksmais, Įjungti]
      unmarked: {Atsarginiai kodai: later}
    tip: Kodus gausite paspaudę „Gauti atsarginių kodų“. Galima juos ir atsispausdinti. Be kodų ir be telefono prie pašto galite nebeprisijungti.
  - title: Patvirtinkite, kad tai jūs
    kind: do
    away: true
    text: Kitą kartą, kai prisijungsite naujame įrenginyje, telefonas paklaus, ar tai jūs. Perskaitykite, koks įrenginys ir kur (1). Tai jūs? Paspauskite „Taip“ (2).
    image:
      src: media/shared/twostep/twostep-prompt.svg
      alt: 'Telefonas su klausimu. 1 – apibrėžti įrenginio pavadinimas ir vieta. 2 – apačioje dešinėje apibrėžtas mėlynas mygtukas.'
    tip: Telefonas rodo kelis skaičius? Paspauskite tą, kuris parašytas ekrane, kur prisijungiate.
    warning: Klausimas atėjo, o jūs neprisijungiate? Paspauskite „Ne“ ir pasikeiskite slaptažodį. Kodo niekam nesakykite.
---
Slaptažodį pavogti galima, o telefoną – daug sunkiau. Tuo ir remiasi antrasis veiksmas.
