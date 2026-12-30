---
# Saugumo pamoka: netikra, nukopijuota draugo paskyra „Facebook“. Ne mokinio tekstas.
# Kodėl ši pamoka: sukčiai nukopijuoja tikro žmogaus nuotrauką ir vardą, siunčia kvietimus draugauti jo draugams, o
#   patvirtinus prašo pinigų ar kodo iš SMS žinutės; tikras draugas apie tai nežino.
# Faktai (skaityta 2026-12-28):
# - „Facebook“ pagalbos puslapiai be scenarijų neįsikelia, todėl pranešimo kelią skaitėme kitų aprašymuose (groovyPost
#   „How to Report a Fake Account on Facebook“, Dave's Computer Tips „How To Report Fake Facebook Friend Request“):
#   netikras profilis, trys taškai, „Report profile“, „Pretending to be someone“, „A friend“, tada pasirinkti draugą.
#   Lietuviškų užrašų niekas nematė (unverified), todėl žingsnis juos apibūdina, o ne cituoja.
# - Patikrinti senajame pokalbyje ar telefonu, nesiųsti pinigų ir kodų – tas pats patarimas kaip pamokose 75 ir 196.
# Paveikslėliai: nauji piešiniai be žodžių media/shared/fakeprofile/.
# Šalia: 75 („artimasis“ skambina ir prašo pinigų), 196 (draugas internete prašo pinigų), 273 („Facebook“ įrašų
#   auditorija).
id: 381-fake-friend-profile
status: published
unverified: "„Facebook“ pranešimo apie profilį užrašų lietuviškai niekas nematė"
order: 650
group: safe
reviewed: 2026-12-28
title: Draugas vėl kviečia draugauti? Gali būti, kad tai netikra jo paskyra
summary: Sukčiai nukopijuoja draugo nuotrauką ir vardą, o patvirtinus kvietimą prašo pinigų ar kodo. Prieš tvirtindami paklauskite paties draugo.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [fake-profile]
uses: [spot-scam]
skills: {fake-profile: Atpažinti netikrą draugo paskyrą}
platforms: [android, iphone, windows, mac, chromebook]
short:
  - Kvietimą draugauti atsiuntė žmogus, kuris jau yra jūsų draugas? Netvirtinkite.
  - Paklauskite jo senajame pokalbyje arba paskambinkite.
  - Paskyra netikra? Praneškite apie ją ir įspėkite draugą.
  - Jau patvirtinote, o „draugas“ prašo pinigų ar kodo? Nieko nesiųskite.
steps:
  - title: Pažįstamos kvietimas
    kind: read
    text: Gaunate Rūtos kvietimą draugauti, nors ji jau seniai yra jūsų draugų sąraše. Nuotrauka ta pati, bet paskyra nauja, joje vos kelios nuotraukos ir keli draugai.
    image:
      src: media/shared/fakeprofile/request.svg
      alt: 'Du profiliai su ta pačia nuotrauka. Kairėje – senas, su daug nuotraukų ir draugų. Dešinėje – naujas, beveik tuščias, su kvietimo draugauti mygtuku.'
  - title: Ką daryti?
    kind: read
    text: Gal Rūta tiesiog susikūrė naują paskyrą?
    compare:
      - text: Patvirtinti – juk tai Rūta
        why: Taip sukčiai patenka tarp jūsų draugų. Paskui jie prašo pinigų ar kodo iš SMS žinutės.
        good: false
      - text: Pirma paklausti Rūtos
        why: Tinka. Senajame pokalbyje ar telefonu tikroji Rūta atsakys, ar kūrė naują paskyrą.
        good: true
  - title: Paklauskite paties draugo
    kind: do
    away: true
    text: Atidarykite senąjį pokalbį su draugu (1) ir paklauskite, ar jis kūrė naują paskyrą (2). Dar geriau – paskambinkite.
    image:
      src: media/shared/fakeprofile/ask.svg
      alt: 'Du telefonai. 1 – kairėje, pokalbių sąraše, apibrėžtas pokalbis su draugo nuotrauka. 2 – dešinėje, atidarytame pokalbyje, apibrėžtas naujas klausimas.'
    tip: Draugas neatsako? Kvietimo kol kas netvirtinkite. Tikrasis draugas dėl to neįsižeis.
  - title: Praneškite apie netikrą paskyrą
    kind: do
    away: true
    text: Atidarykite netikrą profilį ir paspauskite tris taškus (1). Meniu pasirinkite eilutę, kuria pranešama apie profilį, ir nurodykite, kad jis apsimeta jūsų draugu (2).
    image:
      src: media/shared/fakeprofile/report.svg
      alt: 'Du telefonai. 1 – kairėje, profilyje, apibrėžtas mygtukas su trimis taškais. 2 – dešinėje, atsidariusiame sąraše, apibrėžta eilutė su vėliavėle.'
      marked: [tris taškus]
    tip: Pasakykite ir draugui – jis įspės kitus savo draugus.
  - title: Jau patvirtinote?
    kind: read
    text: „Draugas“ prašo pinigų, kodo iš SMS ar ragina paspausti nuorodą? Nieko nesiųskite ir nespauskite. Pašalinkite tą paskyrą iš draugų ir praneškite apie ją.
    image:
      src: media/shared/fakeprofile/remove.svg
      alt: 'Pokalbis su netikra paskyra. Žinutės su monetomis ir kodo langeliais perbrauktos raudonu kryžiumi.'
    warning: Jau pervedėte pinigus ar pasakėte kodą? Iškart skambinkite į banką ir praneškite policijai.
---
Netikrų paskyrų pasitaiko ir „Instagram“, „Messenger“ ar „Viber“ programėlėse. Taisyklė ta pati: pažįstamas žmogus rašo iš naujos paskyros – pirmiausia paklauskite jo paties.

Ką daryti, kai pinigų prašoma telefonu, rodo pamoka [Skambina „artimasis“ ir prašo pinigų](lesson:75-voice-clone-call). Jei jų prašo internete sutiktas žmogus, skaitykite pamoką [Draugas internete prašo pinigų? Sustokite](lesson:196-romance-scam).
