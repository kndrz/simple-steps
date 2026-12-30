---
# Įrenginio pamoka: atsakyti į skambutį žinute tiesiai iš skambančio ekrano. Ne mokinio tekstas. 82 pamoka (skambinti,
# atsiliepti, perskambinti) ir 81 (SMS žinutė) – kaimynės: jų įgūdžiai – uses:, perskambinama 82 pamokos žodžiais.
# Kodėl ši pamoka: telefonas skamba po kriaukle, pas gydytoją ar susirinkime; vietoj šnibždesio ar nežinios – paruoštas
# atsakymas per kelias sekundes.
# Faktai (skaityta 2026-12-26):
# - „Google“ programėlė „Telefonas“: „Jei norite atmesti skambutį ir išsiųsti skambintojui teksto pranešimą, palieskite
#   „Pranešimas““ (ženklo alt – „Naujas pranešimas“); atsiliepti – „perbraukite dešinėn, kai telefonas užrakintas, arba
#   palieskite Atsiliepti“ (https://support.google.com/phoneapp/answer/2811745?hl=lt). Savi atsakymai: „Daugiau“ ›
#   „Nustatymai“ › „Greiti atsakai“, „Gerai“ (https://support.google.com/phoneapp/answer/2895524?hl=lt). Paruošti
#   atsakymai – „Android“ sistemos (AOSP Telecomm, values-lt): „Dabar negaliu kalbėti. Kas nutiko?“, „Netrukus
#   perskambinsiu.“, „Paskambinsiu vėliau.“, „Dabar negaliu kalb. Pask. vėliau.“, nustatymas „Greiti atsakai“
#   (https://android.googlesource.com/platform/packages/services/Telecomm/+/refs/heads/main/res/values-lt/strings.xml).
# - „Samsung“: „swipe up on the screen to view your Quick Decline messages“, „Tap on the Quick Decline message you would
#   like to send to the caller“; keičiami „Phone“ › trys taškai › „Settings“ › „Quick decline messages“
#   (https://www.samsung.com/au/support/mobile-devices/send-quick-decline-messages/, atnaujinta 2026-08-10). Lietuviško
#   „Samsung“ puslapio nerasta, todėl tekste – tik gestas, be ekrano žodžių (unverified).
# - „iPhone“ („iOS 27“ vadovas, https://support.apple.com/lt-lt/guide/iphone/iph3c9947bf/ios): paspauskite „Žinutė“, tada
#   pasirinkite numatytąjį atsakymą arba „Pritaikyta“; skambučio juostelę paspaudus atsiranda daugiau parinkčių; savi
#   atsakymai – „Nustatymai“ › „Programos“ › „Telefonas“ › „Atsakyti tekstine žinute“. Sistemos žodžiai („iOS 27.0.1“,
#   applelocalization.com): CallsDialer „Žinutė“ (SEND_MESSAGE), „Priminti“, „atsiliepti braukiant“; TelephonyUtilities
#   paruošti atsakymai „Atsiprašau, dabar negaliu kalbėti.“, „Aš pakeliui.“, „Ar galiu paskambinti vėliau?“;
#   ReplyWithMessageSettings „Atsakyti tekstine žinute“; užrakintame ekrane atsakyti žinute leidžia jungiklis „Atsakymas
#   žinute“ (Face ID ir kodo nustatymai).
# - Kuris ekranas: paveikslėliai rodo visą skambančio telefono ekraną su raudonu ir žaliu mygtukais (kaip 82 pamokoje), virš
#   jų – žinutės mygtukas; taip jį aprašo abu vadovai („palieskite Atsiliepti“, „Tap Message“). Užrakintame telefone vietoj
#   dviejų mygtukų – braukiama juosta, žinutės mygtukas lieka. Kai telefonu naudojatės, skambutis rodomas juostele viršuje
#   („the system UI displays a heads-up notification instead while the user actively uses the device“,
#   https://developer.android.com/training/notify-user/time-sensitive; „iPhone“ – „tap the call banner for more options“):
#   tai – patarime.
# - Mygtukų vietų tikrame telefone niekas nematė, todėl tekstas mygtuką vadina žodžiu ir ženklu (burbulas), vietos neminint.
# Paveikslėliai – piešiniai be žodžių, bendri visoms kalboms (media/shared/callreply/): skambantis „Android“ telefonas su
# mygtuku su burbulu virš raudono ir žalio ragelių, tada paruoštų atsakymų sąrašas (paskutinė eilutė – su pieštuku);
# skambantis „iPhone“ su laikrodžio ir burbulo mygtukais, tada atsakymų sąrašas ir atšaukimo mygtukas; skambučių sąrašas su
# pirmu įrašu ir rageliu šalia; skambantis telefonas be žymų – klausimui. Jokių žodžių, tekstas – juostos.
id: 216-reply-with-text
status: published
order: 486
group: talk
reviewed: 2026-12-26
unverified: "„Android“ skambančio ekrano mygtuko „Pranešimas“ (iš „Google“ pagalbos) ir „Samsung“ gesto niekas nematė tikrame telefone; ekranai nubraižyti bendrai"
title: Negalite kalbėti? Atsakykite žinute
summary: Telefonas skamba, o kalbėti negalite? Per kelias sekundes nusiųskite žinutę, kad perskambinsite vėliau.
minutes: 2
recipe: how-to
level: everyday
teaches: [reply-with-text]
uses: [phone-call, text-message]
skills: {reply-with-text: Atsakyti į skambutį žinute}
platforms: [android, iphone]
short:
  - Negalite kalbėti? Atsakykite žinute tiesiai iš skambučio ekrano – telefonas nutils, o skambinantysis gaus žinutę.
  - „Android“ telefone paspauskite **Pranešimas** – burbulo ženklą – ir pasirinkite paruoštą atsakymą. „Samsung“ telefone braukite aukštyn nuo ekrano apačios ir pasirinkite žinutę.
  - „iPhone“ telefone paspauskite **Žinutė** ir pasirinkite paruoštą atsakymą.
  - Kai galėsite kalbėti, perskambinkite.
steps:
  - title: Kada to reikia
    kind: read
    text: 'Telefonas skamba, o jūs po kriaukle, pas gydytoją ar susirinkime? Nereikia šnibždėti ar palikti žmogaus nežinioje: tiesiai iš skambučio ekrano nusiųskite trumpą žinutę.'
    example:
      got:
        from: Jūsų žinutė skambinančiajam
        text: Paskambinsiu vėliau.
  - title: Atsakykite žinute
    kind: do
    only: [android]
    away: true
    text: Telefonui skambant, paspauskite **Pranešimas** – burbulo ženklą (1). „Samsung“ telefone braukite aukštyn nuo apačios. Pasirinkite atsakymą (2).
    image:
      src: media/shared/callreply/reply-android.svg
      alt: 'Du „Android“ telefonai. 1 – skambančio telefono ekrane, virš raudono ir žalio ragelių, apibrėžtas apvalus mygtukas su burbulu. 2 – kitame ekrane apibrėžtas trečias paruoštas atsakymas.'
      marked: [Pranešimas]
    tip: Skambutis rodomas tik juostele ekrano viršuje? Paspauskite pačią juostelę – atsidarys visas ekranas. Norite parašyti savo atsakymus? Programėlėje „Telefonas“ paspauskite tris taškus, tada „Nustatymai“ › „Greiti atsakai“.
  - title: Atsakykite žinute
    kind: do
    only: [iphone]
    away: true
    text: Kai telefonas skamba, paspauskite **Žinutė** – burbulo ženklą (1). Pasirinkite paruoštą atsakymą (2). Telefonas nutils, o skambinantysis gaus žinutę.
    image:
      src: media/shared/callreply/reply-iphone.svg
      alt: 'Du „iPhone“ telefonai. 1 – skambančio telefono ekrane, virš žalio ragelio, apibrėžtas apvalus mygtukas su burbulu. 2 – kitame ekrane apibrėžtas pirmas paruoštas atsakymas.'
      marked: [Žinutė]
    tip: Skambutis rodomas tik juostele ekrano viršuje? Pirmiausia paspauskite ją – atsiras mygtukas „Žinutė“. Norite parašyti savo atsakymus? Atidarykite programėlę „Nustatymai“, tada „Programos“ › „Telefonas“ › „Atsakyti tekstine žinute“.
  - title: Perskambinkite
    kind: do
    away: true
    text: Kai galėsite, programėlėje „Telefonas“ atidarykite skambučių sąrašą. Tas skambutis – viršuje (1). Paspauskite jį ar ragelį (2).
    image:
      src: media/shared/callreply/reply-callback.svg
      alt: 'Telefonas su skambučių sąrašu. 1 – apibrėžtas pirmas įrašas. 2 – šalia jo apibrėžtas mažas žalias ragelis.'
    tip: Jūsų žinutė liko žinučių programėlėje, pokalbyje su tuo žmogumi. Ten ateis ir atsakymas.
---
Norite išbandyti iš anksto? Paprašykite artimo žmogaus jums paskambinti ir atsakykite žinute. Kai prireiks iš tikrųjų, jau žinosite, kur spausti.
