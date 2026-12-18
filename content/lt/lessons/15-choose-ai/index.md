---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - ChatGPT works before you create an account "in supported countries" (Europe is one); then nothing
#   is saved: https://help.openai.com/en/articles/9125172
# - Gemini: saving chats and the extra features need a Google Account; chats are kept in it until
#   you switch that off: https://support.google.com/gemini/answer/13278668
#   https://support.google.com/gemini/answer/13278892
# - Copilot can be used without signing in, with some features switched off:
#   https://www.microsoft.com/en-us/microsoft-copilot/for-individuals/termsofuse
# - Claude needs an account, and a phone number is checked when you sign up; its free plan has a
#   limit that starts again every five hours: https://support.claude.com/en/articles/8287232
#   https://support.claude.com/en/articles/8602283-about-free-claude-usage
# - Gemini is for 18 and older in the EEA; Claude is for 18 and older everywhere:
#   https://support.google.com/gemini/answer/13278668 https://support.claude.com/en/articles/15171100
# - Prices are left out on purpose: they differ by country and change often.
# - Every picture is a drawing shared by all languages (public/media/shared/ai-basics/); the only words
#   in them are the four app names, the same in every language.
#   The four apps are four plain shapes, never a company's sign.
# Country (also country: below): short line 2, step 2 and step 4 say that ChatGPT works without an
#   account: true in Lithuania; the English template says "in many countries".
id: 15-choose-ai
status: published
order: 15
group: ai
title: Kurį DI pasirinkti
summary: „ChatGPT“, „Gemini“, „Claude“ ar „Copilot“? Trumpas ir sąžiningas patarimas. Pradėkite nuo vieno, nemokamai, ir keiskite kada norite.
minutes: 10
recipe: understand
level: confident
ai-stage: understand
teaches: [choose-ai-app]
reviewed: 2026-12-14
short:
  - Pradedančiajam keturios didžiosios DI programėlės daro beveik tą patį. Pasirinkite vieną ir pradėkite. Pakeisti galėsite bet kada.
  - 'Nenorite lyginti? [Pradėkite su „ChatGPT“](lesson:16-chatgpt). Jis žinomiausias, ir jį galima išbandyti be paskyros.'
  - Turite „Google“ paskyrą („Android“ telefoną, „Gmail“)? Rinkitės [„Gemini“](lesson:17-gemini). Prisijungiate prie „Windows“ ar „Outlook“? Rinkitės [„Copilot“](lesson:19-copilot).
  - Nemokamos versijos užtenka. Kiekvieną pasiūlymą mokėti uždarykite.
  - Bet kurioje iš jų nustatymuose išjunkite, kad ji mokytųsi iš jūsų pokalbių ir juos įsimintų. Niekada nerašykite slaptažodžių ar banko duomenų.
explain:
  image: media/shared/explain/four-counters.svg
  alt: 'Salė su keturiais langeliais greta. Už kiekvieno – toks pat pagalbininkas, virš jo – ženklas su paprasta figūra: apskritimu, kvadratu, trikampiu, rombu. Žmogus žiūri į juos.'
  lines:
    - Keturios didžiosios DI programėlės – tarsi keturi langeliai toje pačioje salėje.
    - Už kiekvieno stovi beveik toks pat pagalbininkas, ir kiekvienas atsakys į jūsų klausimą.
    - Prie kurio nors jau esate klientas? Eikite ten – nereikės registruotis iš naujo.
    - Niekas nesupyks, jei rytoj išbandysite kitą langelį.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 4 tip: the age rule in the European Union
steps:
  - title: Jos labiau panašios nei skirtingos
    kind: read
    text: |
      „ChatGPT“, „Gemini“, „Claude“ ir „Copilot“ sukūrė keturios skirtingos įmonės. Pradedančiajam jos atlieka tą patį darbą.

      Kiekviena turi nemokamą versiją. Kiekviena atsako į parašytą ar pasakytą klausimą ir gali pažiūrėti į nuotrauką.

      Tad tai nėra didelis sprendimas. Pasirinkite vieną. Pakeisti galėsite kada panorėję, o prarasite tik senus pokalbius.
    image:
      src: media/shared/ai-basics/choose-alike.svg
      alt: 'Keturi telefonai greta. Kiekviename – tokia pati DI programėlė, skiriasi tik pavadinimas viršuje: ChatGPT, Gemini, Claude, Copilot.'
    tip: DI programėlių yra ir daugiau, ne tik šios keturios, ir visos veikia taip pat. Išmokę naudotis viena, mokėsite ir kitomis.
  - title: 'Greitas atsakymas: pradėkite nuo „ChatGPT“'
    kind: read
    text: |
      Nenorite lyginti? Pradėkite nuo „ChatGPT“.

      Priežastys dvi ir paprastos. Jis žinomiausias, todėl aplinkiniai dažnai galės jums padėti. Be to, jį galima išbandyti be paskyros: atsidarote svetainę, parašote klausimą, perskaitote atsakymą.

      Kiekvieną žingsnį parodo pamoka [Pradėkite su „ChatGPT“](lesson:16-chatgpt).
    image:
      src: media/shared/ai-basics/choose-one.svg
      alt: 'Keturi telefonai su DI programėlėmis greta: ChatGPT, Gemini, Claude, Copilot. Pirmasis, ChatGPT, apibrėžtas.'
  - title: Arba rinkitės pagal tai, ką jau turite
    kind: read
    text: |
      Jei paskyrą jau turite, registruotis nereikės. Paveikslėlyje raskite savo atvejį. Tinka keli? Rinkitės pirmąjį.

      1. Turite „Google“ paskyrą, nes naudojatės „Android“ telefonu ar „Gmail“. Rinkitės „Gemini“: [Pradėkite su „Gemini“](lesson:17-gemini).
      2. Prisijungiate prie „Windows“ ar „Outlook“. Dažniausiai tai „Microsoft“ paskyra. Rinkitės „Copilot“: [Pradėkite su „Copilot“](lesson:19-copilot).
      3. Neturite nė vienos arba nesate tikri. Rinkitės „ChatGPT“: [Pradėkite su „ChatGPT“](lesson:16-chatgpt).
    image:
      src: media/shared/ai-basics/choose-have.svg
      alt: 'Trys atvejai, nuo kiekvieno rodyklė veda žemyn į programėlės pavadinimą. 1: telefonas su voku – Gemini. 2: stalinis kompiuteris – Copilot. 3: naršyklės langas – ChatGPT.'
    warning: 'Programėlę atsidarykite mygtuku jos pamokoje. Parduotuvėje patikrinkite kūrėją: pasitaiko kopijų beveik tokiu pačiu pavadinimu.'
  - title: Ko kiekviena prašo iš jūsų
    kind: read
    text: |
      Nė viena nėra visai be sąlygų. Trumpai:

      - „ChatGPT“: atsako ir be paskyros, bet tada niekas neišsaugoma. Nemokama paskyra pokalbius išsaugo.
      - „Gemini“: veikia su jūsų „Google“ paskyra, kurioje pokalbiai ir išsaugomi.
      - „Copilot“: atsako ir neprisijungus. Nemokama „Microsoft“ paskyra pokalbius išsaugo.
      - „Claude“: reikia nemokamos paskyros. Registruojantis kodas ateina į mobilųjį telefoną.
    image:
      src: media/shared/ai-basics/trade-off.svg
      alt: Svarstyklės. Vienoje lėkštėje – žalias pliuso ženklas, kitoje – raudonas minuso ženklas.
    tip: Europos Sąjungoje „Gemini“ ir „Claude“ galima naudotis tik nuo 18 metų.
  - title: Nemokamos versijos užtenka
    kind: read
    text: |
      Kiekviena iš šių programėlių siūlys mokamą planą. Nei mokytis, nei kasdieniams klausimams jo nereikia.

      Nemokama versija turi ribą. Po daugelio klausimų programėlė paprašys palaukti arba ims atsakinėti paprasčiau. Grįžkite po kelių valandų arba tuo metu klauskite kitoje programėlėje.

      Atsirado pasiūlymas mokėti? Uždarykite jį mažu kryželiu arba rinkitės žodžius, pavyzdžiui, „Ne dabar“ ar „Ne, ačiū“.
    image:
      src: media/shared/ai-basics/free-enough.svg
      alt: DI programėlė, kurią uždengęs pasiūlymas su žvaigžde ir monetomis. Šalia plataus mokėjimo mygtuko – raudonas kryželis. Mažas kryželis, kuris pasiūlymą uždaro, apibrėžtas.
    warning: Nemokamai versijai banko kortelės niekada nereikia. Puslapis, prašantis kortelės numerio, ką nors parduoda arba yra kopija.
  - title: Jungikliai ir viena taisyklė
    kind: read
    text: |
      Kad ir kurią programėlę pasirinktumėte, pirmą dieną padarykite du dalykus.

      1. Atsidarykite nustatymus ir susiraskite jungiklius, kurie leidžia programėlei mokytis iš jūsų pokalbių ir juos įsiminti. Išjunkite juos.
      2. Įsiminkite, ko pokalbyje niekada nerašoma: slaptažodžių, kodų, banko kortelės numerių, asmens kodo.

      Kiekvienos programėlės pamoka parodo, kur tie jungikliai ir kaip jie vadinasi.
    image:
      src: media/shared/ai-basics/training-off.svg
      alt: DI programėlės nustatymų sąrašas. Vidurinio nustatymo – apie mokymąsi iš jūsų pokalbių – jungiklis išjungtas ir apibrėžtas.
    tip: Dauguma programėlių turi ir pokalbį, kuris nelieka jūsų pokalbių sąraše. Dažnai jis vadinamas laikinuoju arba inkognito. Įmonė jį vis tiek kurį laiką saugo, todėl slaptažodžių ir kodų nerašykite ir ten.
  - title: Vis dar abejojate? Paklauskite dviejų
    kind: do
    away: true
    text: |
      Sugalvokite tikrą, jums rūpimą klausimą. Užduokite jį vienoje programėlėje, tada lygiai tą patį – kitoje.

      Tiks bet kurios dvi iš keturių. Greičiausia – „ChatGPT“ ir „Copilot“: abu atsako ir be paskyros.

      Palyginkite atsakymus. Kurios programėlės atsakymą supratote iš karto? Tą ir pasilikite.

      Kiekviena turi savo pamoką: [„ChatGPT“](lesson:16-chatgpt), [„Gemini“](lesson:17-gemini), [„Claude“](lesson:18-claude), [„Copilot“](lesson:19-copilot).
    image:
      src: media/shared/ai-basics/two-answers.svg
      alt: Viršuje – vienas klausimas, nuo jo rodyklės veda į du telefonus. Kiekviename – kitoks atsakymas. Telefonas su trumpesniu atsakymu apibrėžtas ir pažymėtas varnele.
    tip: Geriausios visiems nėra. Geriausia ta, kurios atsakymus suprantate.
---
Niekas nemoka už tai, kad būtų paminėtas šioje pamokoje, ir ši svetainė iš jūsų pasirinkimo nieko neuždirba.

Raskite savo atvejį:

- Jei nenorite lyginti, pradėkite nuo [„ChatGPT“](lesson:16-chatgpt).
- Jei turite „Google“ paskyrą („Android“ telefoną, „Gmail“), pradėkite nuo [„Gemini“](lesson:17-gemini).
- Jei prisijungiate prie „Windows“ ar „Outlook“, pradėkite nuo [„Copilot“](lesson:19-copilot).

Kiekviena iš keturių turi savo pamoką: [„ChatGPT“](lesson:16-chatgpt), [„Gemini“](lesson:17-gemini), [„Claude“](lesson:18-claude), [„Copilot“](lesson:19-copilot). Visos keturios pradžiai nemokamos.
