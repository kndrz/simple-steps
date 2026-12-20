---
# Facts checked 2026-12-14 on the makers' help pages (not learner text):
# - AI "can produce incorrect or misleading outputs", often called a hallucination:
#   https://help.openai.com/en/articles/8313428-does-chatgpt-tell-the-truth
# - On personal plans chats are used to improve the AI by default, and a switch turns that off:
#   https://help.openai.com/en/articles/7730893-data-controls-faq
# - "Human reviewers ... review some of the data"; do not enter what a reviewer must not see:
#   https://support.google.com/gemini/answer/13594961
# - Smart-ID: nobody ever needs your PIN1 or PIN2:
#   https://www.smart-id.com/help/faq/pin-codes/smart-id-asks-for-a-pin-code-without-you-initiating-the-authorisation/
# - Cookie window: chatgpt.com, signed out, EU, phone, read 2026-12-19: „Naudojame slapukus“, keys
#   **Atmesti nebūtinus** / **Priimti visus**; **Prisijungti** at the top right, no account needed to ask.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/ and
#   …/ai/), so there is nothing to capture.
id: 13-what-is-ai
status: published
order: 13
group: ai
title: Kas yra dirbtinis intelektas ir kiek juo pasitikėti
summary: Kas yra pokalbių DI, ką jis moka gerai, kur klysta ir ko jam niekada nerašyti.
minutes: 15
recipe: understand
level: confident
ai-stage: understand
teaches: [ai-limits, ai-private-data]
uses: [ask-ai]
reviewed: 2026-12-14
short:
  - Pokalbių DI – tai programa, kuri atsako paprastais žodžiais. Tai ne žmogus, ir jūsų ji nepažįsta.
  - 'DI gerai dirba su žodžiais: paaiškina, parašo, išverčia, sutrumpina ilgą tekstą, pasiūlo idėjų.'
  - DI gali klysti ir vis tiek kalbėti užtikrintai. Viską apie sveikatą, pinigus, teisę ir datas pasitikrinkite kitur.
  - Tai, ką parašote, nusiunčiama programėlę sukūrusiai įmonei ir ten saugoma.
  - Niekada nerašykite jam slaptažodžių, kortelės numerių ar asmens kodo.
explain:
  image: media/shared/explain/well-read-stranger.svg
  alt: Žmogus ir pagalbininkas prie stalo. Šalia pagalbininko – krūva knygų. Iš trijų jo eilučių dvi pažymėtos žalia varnele, viena – raudonu kryžiuku. Prie gretimo stalo kažkas užsirašinėja.
  lines:
    - DI – tarsi nepažįstamasis prie jūsų stalo, perskaitęs beveik viską.
    - 'Gera kompanija, kai reikia žodžių: paaiškinti, parašyti, išversti, sugalvoti.'
    - Jis niekada nesako „nežinau“. Klaidingas atsakymas skamba taip pat užtikrintai.
    - Prie gretimo stalo kažkas užsirašinėja. Todėl jokių slaptažodžių ir kortelių numerių.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 9 tip: Smart-ID, the app people in Lithuania sign in and confirm payments with
steps:
  - title: Programa, su kuria kalbatės
    kind: read
    text: |
      Pokalbių DI, dar vadinamas pokalbių robotu, yra programa. Jūs paprastais žodžiais parašote klausimą, o ji parašo atsakymą.

      „ChatGPT“, „Gemini“, „Claude“ ir „Copilot“ – tokios programėlės. Visos jos veikia labai panašiai.

      DI rašo kaip žmogus, bet tai ne žmogus.
    image:
      src: media/shared/ai/chat-answer.svg
      alt: Viršuje dešinėje – klausimas, po juo – DI atsakymas. Atsakymas apibrėžtas.
  - title: DI rašo labiausiai tikėtiną kitą žodį
    kind: read
    text: |
      Programa perskaitė labai daug tekstų ir išmoko, kokie žodžiai paprastai eina vienas po kito.

      Kai paklausiate, ji rašo atsakymą žodis po žodžio. Kaskart parenka labiausiai tikėtiną žodį.

      Ji nesitikrina faktų knygose. Ji rašo tai, kas skamba teisingai. Dažniausiai tai ir būna tiesa.
    image:
      src: media/shared/ai-basics/next-word.svg
      alt: Kairėje – krūva lapų su tekstu. Dešinėje – rašomas atsakymas su tuščia vieta kitam žodžiui. Iš trijų žodžių po juo vienas apibrėžtas.
    explain:
      image: media/shared/explain/by-ear.svg
      alt: Pagalbininkas groja gitara ir nežiūri į natų stovą už nugaros. Žmogus klausosi. Iš trijų natų ore dvi pažymėtos žalia varnele, viena – raudonu kryžiuku.
      lines:
        - DI atsako taip, kaip įgudęs muzikantas groja iš klausos.
        - Jis girdėjo tiek melodijų, kad nata po natos žino, kas paprastai eina toliau.
        - Į natas jis nežiūri. Dažniausiai melodija būna teisinga.
        - Klaidingą natą jis sugroja taip pat užtikrintai kaip teisingas.
    tip: Daugelis DI programėlių atsakydamos gali ir paieškoti internete. Tada jos parodo nuorodas, ir galite patikrinti, iš kur atsakymas.
  - title: Ką DI moka gerai
    kind: read
    text: |
      DI gerai dirba su žodžiais. Jis gali:

      - Paprastais žodžiais paaiškinti arba sutrumpinti laišką ar sutartį.
      - Parašyti arba sutvarkyti žinutę, laišką ar kainos pasiūlymą.
      - Pasiūlyti idėjų vakarienei, dovanai ar planui.
    image:
      src: media/shared/ai-basics/good-at.svg
      alt: 'Trys dalykai su žalia varnele: ilgas tekstas paverstas trumpu, lapas su pieštuku, lemputė.'
    tip: DI taip pat išverčia tekstą ir paaiškina sudėtingą žodį. Nesupratote atsakymo? Klauskite dar kartą. Klausti galima kiek norite kartų.
  - title: Ko DI nemoka
    kind: read
    text: |
      DI silpnas ten, kur faktas turi būti tikslus.

      - Datos, skaičiai, vardai, kainos, telefono numeriai. Juos jis gali išgalvoti.
      - Naujienos. Tai, ko jis išmoko, gali būti kelių mėnesių senumo.
      - Jūsų atvejis. Jis nežino jūsų sutarties, jūsų sveikatos ar to, kas naujo jūsų mieste.
    image:
      src: media/shared/ai-basics/bad-at.svg
      alt: 'Trys dalykai su raudonu kryželiu: kalendorius su klaustuku, laikrodis su atgal rodančia rodykle, smeigtukas žemėlapyje.'
    tip: Be to, DI per greitai sutinka. Paklauskite „Ar aš teisingai manau?“ – dažnai atsakys „taip“.
  - title: DI gali klysti ir vis tiek kalbėti užtikrintai
    kind: read
    text: |
      Tai svarbiausia, ką reikia žinoti apie DI.

      Klaidingas atsakymas atrodo lygiai taip pat kaip teisingas: toks pat ramus ir tvarkingas. „Nežinau“ DI sako retai.
    image:
      src: media/shared/ai-basics/same-look.svg
      alt: Du vienodai atrodantys atsakymai, tarp jų – lygybės ženklas. Po vienu – žalia varnelė, po kitu – raudonas kryželis.
    tip: DI nemeluoja tyčia. Jis tiesiog negali žinoti, kad klysta.
    warning: Išgalvotas įstatymas, vaisto dozė ar telefono numeris atrodo taip pat tikroviškai kaip ir tikras.
  - title: Tai, kas svarbu, pasitikrinkite
    kind: read
    text: |
      Kuo svarbesnis dalykas, tuo atidžiau tikrinkite.

      Sveikata, pinigai, teisė, dokumentai, terminai: klauskite žmogaus, kuris tai išmano, arba skaitykite oficialią svetainę. Tai gali būti gydytojas, vaistininkas, jūsų bankas ar laišką atsiuntusi įstaiga.
    image:
      src: media/shared/ai/ask-expert.svg
      alt: Dokumentas su klaustuku. Rodyklė rodo į žmogų prie stalo, kuris į klausimą atsako.
    tip: |
      Kasdienius dalykus galima tikrinti mažiau: sveikinimą, pirkinių sąrašą, idėją savaitgaliui.

      Greitas būdas pasitikrinti: tą patį klausimą užduokite dar kartą naujame pokalbyje. Jį pradėsite per programėlės meniu. Jei faktai skiriasi, bent vienas atsakymas klaidingas. Du vienodi atsakymai dar neįrodo, kad tai tiesa.
  - title: Išbandykite DI tuo, ką gerai išmanote
    kind: do
    open: https://chatgpt.com
    text: |
      Paspauskite **Atidaryti chatgpt.com**. Langas apie slapukus? Paspauskite **Atmesti nebūtinus**. Paskyros nereikia.

      Laukelyje paklauskite apie tai, ką gerai išmanote. Pavyzdžiui: **Kaip pakeisti automobilio padangą?** Paspauskite rodyklę.

      Skaitykite lėtai: kas teisinga, ko trūksta, kas klaidinga?
    image:
      src: media/shared/ai/chat-type.svg
      alt: DI programėlė, teksto laukelyje parašytos kelios eilutės. Visas laukelis apibrėžtas.
    tip: |
      Tema gali būti jūsų darbas, miestas ar pomėgis, tik be vardų ir klientų duomenų. Atsakymas parodys, kiek DI pasitikėti, kai klausiate apie tai, ko patys neišmanote.

      Galite atsidaryti ir kitą DI programėlę. Pamoka [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question) parodo, kaip tai padaryti.
  - title: Kur keliauja jūsų žodžiai
    kind: read
    text: |
      Tai, ką parašote, nelieka jūsų įrenginyje. Tekstas nusiunčiamas programėlę sukūrusiai įmonei ir ten saugomas.

      Kai kuriuos pokalbius gali skaityti įmonės darbuotojai.

      Gera taisyklė: rašykite tik tai, ką ramiai parodytumėte nepažįstamam žmogui.
    image:
      src: media/shared/ai-basics/stored.svg
      alt: Telefonas su žinute. Rodyklė rodo į įmonės kompiuterius, kuriuose saugoma ta pati žinutė. Į ją žiūri akis.
    explain:
      diagram: flow
      parts:
        - you
        - {show: mail-open, look: amber}
        - someone
        - archive
      alt: 'Iš kairės į dešinę: jūs, atviras geltonas laiškas, įmonės žmogus, kuris jį skaito, ir dėžė, kurioje jis lieka.'
      lines:
        - Tai, ką parašote, yra atviras laiškas, o ne užklijuotas.
        - Jis nukeliauja į įmonę, ir ten dirbantys žmonės gali jį perskaityti.
        - Paskui jis įdedamas į stalčių ir ten lieka.
        - Todėl rašykite tik tai, ką galėtų skaityti ir nepažįstamasis.
    tip: Daugelis programėlių iš jūsų pokalbių dar ir moko savo DI. Tai galima išjungti nustatymuose. Kaip tai padaryti kiekvienoje programėlėje, rodo pamoka [Kurį DI pasirinkti](lesson:15-choose-ai).
  - title: Ko niekada nerašyti
    kind: read
    text: |
      Niekada nerašykite DI:

      - Slaptažodžių, PIN kodų ir kodų iš banko ar programėlės.
      - Banko kortelės numerio.
      - Asmens kodo ar asmens dokumento nuotraukos.

      Klausiate apie laišką? Pirmiausia uždenkite vardą, adresą ir numerius.
    image:
      src: media/shared/ai-basics/never-type.svg
      alt: 'Trys dalykai su raudonu kryželiu: raktas su slaptažodžiu, banko kortelė su jos kodu, asmens dokumentas su jo numeriu.'
    tip: Lietuvoje svarbiausi – „Smart-ID“ PIN1 ir PIN2 kodai, kuriais prisijungiate ir patvirtinate mokėjimus. Pokalbyje su DI jiems ne vieta.
    warning: Kliento, kaimyno ar giminaičio asmens duomenų irgi nerašykite.
---
Pokalbių DI per kelias sekundes atsako beveik į bet kokį klausimą. Ši pamoka paprastais žodžiais paaiškina, kas tai yra, kada juo pasitikėti ir kada ne.

Išbandyti reikės tik vieną dalyką – 7 žingsnyje. Visa kita – skaitymui.
