---
# Pamoka: atidaryti el. laiške atsiųstą failą (priedą) ir, jei reikia, išsaugoti jį įrenginyje. Ne mokinio tekstas.
# Kodėl ši pamoka: sąskaitos, sutartys, mokyklos ar gydytojo dokumentai ateina el. paštu. 51 pamoka moko siųsti, o
#   atidaryti ir pasilikti – niekas. Kaimynės: 51 (nusiųsti dokumentą), 53 (rasti atsisiųstą failą), 04 (sukčiai).
# Faktai (skaityta 2026-12-27, https://support.google.com/mail/answer/30719?hl=lt):
# - Kompiuteris: „Pranešimo apačioje užveskite pelės žymeklį virš priedo. Spustelėkite „Atsisiųsti“.“ „Priedus naršyklė
#   išsaugo atsisiuntimų aplanke.“
# - „Android“: atidaryti laišką, „Palieskite „Atsisiųsti“ (taip pat „Išsaugoti Diske“).
# - „iPhone“: „Palieskite priedą, kad jį atidarytumėte“; „Ekrano apačioje pasirinkite vaizdo veiksmą“ – „Atsisiųsti“,
#   „Diskas“, „Nuotraukos“, „Bendrinti“. Failui: „In the top right, tap Save to Drive“
#   (https://support.google.com/mail/answer/30719?hl=en&co=GENIE.Platform%3DiOS).
# - Saugumas: „If the email looks suspicious, don't reply and don't download the attachment.“ (ten pat). Todėl viena rami
#   eilutė: netikėto failo iš nepažįstamojo neatidaryti.
# Mygtukai be žodžių aprašomi pagal išvaizdą (rodyklė žemyn, trikampis), kaip 236 pamokoje.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/attach/).
id: 243-open-attachment
status: published
order: 512
group: internet
reviewed: 2026-12-27
unverified: "Tikrame ekrane niekas nematė: ar „iPhone“ „Gmail“ apačios ženklų juosta tokia pati PDF failui kaip nuotraukai ir ar kompiuteryje Esc uždaro priedo peržiūrą"
title: Atidarykite el. laiške atsiųstą failą
summary: Gavote laišką su sąskaita ar nuotrauka? Atidarykite priedą ir, jei reikia, išsaugokite jį savo įrenginyje.
minutes: 3
recipe: how-to
level: everyday
teaches: [open-attachment]
skills: {open-attachment: Atidaryti ir išsaugoti el. laiško priedą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Atidarykite laišką su sąvaržėle. Priedas – laiško apačioje.
  - Paspauskite priedą – jis atsidarys.
  - Norite failą pasilikti? Paspauskite rodyklę žemyn – failas išsisaugos jūsų įrenginyje.
  - Netikėto failo iš nepažįstamo siuntėjo neatidarykite.
steps:
  - title: Kokį priedą atidaryti?
    kind: read
    text: Laišką su failu sąraše žymi sąvaržėlė. Atidarykite priedą, kurio laukėte arba kurį atsiuntė pažįstamas žmogus.
    compare:
      - text: Sąskaita, kurios laukėte, nuo įprasto siuntėjo
        why: Atidarykite. Siuntėją pažįstate, laiško laukėte.
        good: true
      - text: Netikėtas „skubus“ failas iš nepažįstamojo
        why: Neatidarykite – taip dažnai siunčiami virusai. Laišką ištrinkite.
        good: false
  - title: Atidarykite priedą
    kind: do
    only: [android, iphone]
    away: true
    text: Programėlėje „Gmail“ atidarykite laišką su sąvaržėle (1). Laiško apačioje paspauskite priedą (2) – jis atsidarys telefone.
    image:
      src: media/shared/attach/attach-open-phone.svg
      alt: 'Du telefonai. 1 – laiškų sąraše apibrėžta eilutė su sąvaržėle. 2 – atidaryto laiško apačioje apibrėžta priedo kortelė.'
    tip: Naudojatės kitu el. paštu? Priedas ten irgi būna laiško apačioje.
  - title: Atidarykite priedą
    kind: do
    only: [windows, mac, chromebook]
    open: {url: https://mail.google.com, name: Gmail}
    text: Laišką su failu atidarysite „Gmail“ svetainėje. Priedas būna laiško apačioje.
    there: Ten atidarykite laišką su sąvaržėle ir apačioje spustelėkite priedo kortelę (1).
    image:
      src: media/shared/attach/attach-open-computer.svg
      alt: '„Gmail“ svetainė. 1 – atidaryto laiško apačioje apibrėžta priedo kortelė.'
    tip: Naudojatės kitu el. paštu? Priedas ten irgi būna laiško apačioje.
  - title: Išsaugokite telefone
    kind: do
    only: [android]
    away: true
    text: Norite failą pasilikti? Grįžkite į laišką. Priedo kortelėje paspauskite atsisiuntimo ženklą – rodyklę žemyn (1). Failas išsisaugos telefone, atsisiuntimų aplanke.
    image:
      src: media/shared/attach/attach-save-android.svg
      alt: 'Telefonas su atidarytu laišku. Dešinėje padidinta priedo kortelė. 1 – apibrėžtas ženklas su rodykle žemyn, šalia jo – trikampis.'
    tip: Šalia esantis trikampis išsaugo failą „Google“ diske – internete, ne telefone.
  - title: Išsaugokite telefone
    kind: do
    only: [iphone]
    away: true
    text: Norite failą pasilikti? Atidaryto priedo apačioje paspauskite atsisiuntimo ženklą – rodyklę žemyn (1). Failas išsisaugos telefone.
    image:
      src: media/shared/attach/attach-save-iphone.svg
      alt: 'Telefonas su atidarytu dokumentu. Apačioje – keturi ženklai. Dešinėje jie padidinti: 1 – apibrėžtas pirmasis ženklas su rodykle žemyn.'
    tip: Apačioje ženklų nėra? Viršuje dešinėje paspauskite trikampį – failas išsisaugos „Google“ diske.
  - title: Išsaugokite kompiuteryje
    kind: do
    only: [windows, mac, chromebook]
    text: Norite failą pasilikti? Paspauskite Esc – peržiūra užsidarys. Užveskite pelės žymeklį ant priedo kortelės ir spustelėkite rodyklę žemyn (1). Failas išsisaugos atsisiuntimų aplanke.
    image:
      src: media/shared/attach/attach-save-computer.svg
      alt: '„Gmail“ svetainė. Ant priedo kortelės užvestas pelės žymeklis, kortelė patamsėjusi. 1 – apibrėžtas apvalus ženklas su rodykle žemyn.'
    tip: Šalia esantis trikampis išsaugo failą „Google“ diske – internete, ne kompiuteryje.
---
Failas liks laiške, kol laiško neištrinsite. Išsaugoti verta, kai norite failą atsispausdinti ar nusiųsti kitur. Kur rasti išsaugotą failą, rodo pamoka [„Raskite atsisiųstą failą“](lesson:53-find-download).

Laiško su priedu neturite, o pabandyti norite? Nusiųskite sau nuotrauką, kaip rodo pamoka [„Nusiųskite dokumentą el. paštu“](lesson:51-send-attachment).
