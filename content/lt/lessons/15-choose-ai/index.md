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
# - Step 7: its Open key goes to chatgpt.com. Its cookie window (a phone, signed out, from the EU,
#   checked 2026-12-19): „Naudojame slapukus“, keys „Atmesti nebūtinus“ / „Priimti visus“. Copilot is a
#   link to copilot.com (copilot.microsoft.com redirects there; its cookie strip says "Accept" / "Reject"
#   in English also for a Lithuanian browser, checked 2026-12-19, see lesson 19).
# - Seen 2026-12-20 (clarity round 3, signed out, lt-LT, phone, iPhone and computer, from a data-centre address):
#   after Reject, copilot.com shows no text field, only the English page "Sign into Copilot" with a black
#   "Download the app" key on a phone ("Sign in" on a computer); a home connection may still get the chat.
#   So step 4 says it may ask for an account first, and step 8 names that page in sight: press nothing
#   there (in quotes, not bold), keep ChatGPT. Lesson 19 step 1 names the same page.
# Country (also country: below): short line 2, step 2, step 4 and the step 7 tip say that ChatGPT works
#   without an account: true in Lithuania; the English template says "in many countries".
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
reviewed: 2026-12-20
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
      „ChatGPT“, „Gemini“, „Claude“ ir „Copilot“ sukūrė skirtingos įmonės. Pradedančiajam jos daro tą patį.

      Kiekviena turi nemokamą versiją, atsako į parašytą ar pasakytą klausimą ir gali pažiūrėti į nuotrauką.

      Tad pasirinkite vieną. Pakeisti galėsite bet kada, prarasite tik senus pokalbius.
    image:
      src: media/shared/ai-basics/choose-alike.svg
      alt: 'Keturi telefonai greta. Kiekviename – tokia pati DI programėlė, skiriasi tik pavadinimas viršuje: ChatGPT, Gemini, Claude, Copilot.'
    tip: DI programėlių yra ir daugiau, ne tik šios keturios, ir visos veikia taip pat. Išmokę naudotis viena, mokėsite ir kitomis.
  - title: 'Greitas atsakymas: pradėkite nuo „ChatGPT“'
    kind: read
    text: |
      Nenorite lyginti? Pradėkite nuo „ChatGPT“.

      Jis žinomiausias, todėl aplinkiniai dažnai galės padėti. Be to, jį galima išbandyti be paskyros: atsidarote svetainę, parašote klausimą, perskaitote atsakymą.

      Kiekvieną žingsnį parodo pamoka [Pradėkite su „ChatGPT“](lesson:16-chatgpt).
    image:
      src: media/shared/ai-basics/choose-one.svg
      alt: 'Keturi telefonai su DI programėlėmis greta: ChatGPT, Gemini, Claude, Copilot. Pirmasis, ChatGPT, apibrėžtas.'
  - title: Arba rinkitės pagal tai, ką jau turite
    kind: read
    text: |
      1. Turite „Google“ paskyrą („Android“, „Gmail“): [„Gemini“](lesson:17-gemini).
      2. Prisijungiate prie savo „Windows“ ar „Outlook“: [„Copilot“](lesson:19-copilot).
      3. Neturite nė vienos ar nežinote: [„ChatGPT“](lesson:16-chatgpt).

      Tinka keli? Bet kuri tiks.
    image:
      src: media/shared/ai-basics/choose-have.svg
      alt: 'Trys atvejai, nuo kiekvieno rodyklė veda žemyn į programėlės pavadinimą. 1: telefonas su voku – Gemini. 2: stalinis kompiuteris – Copilot. 3: naršyklės langas – ChatGPT.'
    tip: 'Su jau turima paskyra registruotis nereikia. Prisijungimas prie „Windows“ ar „Outlook“ dažniausiai yra „Microsoft“ paskyra. Darbo paskyra priklauso darbdaviui: asmeniškiems klausimams jos nenaudokite.'
    warning: 'Programėlę atsidarykite mygtuku jos pamokoje: parduotuvėse būna kopijų.'
  - title: Ko kiekviena prašo iš jūsų
    kind: read
    text: |
      Paskyra visose nemokama ir išsaugo jūsų pokalbius.

      - „ChatGPT“: atsako ir be paskyros, bet tada niekas neišsaugoma.
      - „Gemini“: reikia „Google“ paskyros.
      - „Copilot“: gali pirmiausia paprašyti „Microsoft“ paskyros.
      - „Claude“: reikia paskyros. Registruojantis kodas ateina į mobilųjį telefoną.
    image:
      src: media/shared/ai-basics/trade-off.svg
      alt: Svarstyklės. Vienoje lėkštėje – žalias pliuso ženklas, kitoje – raudonas minuso ženklas.
    tip: Europos Sąjungoje „Gemini“ ir „Claude“ galima naudotis tik nuo 18 metų.
  - title: Nemokamos versijos užtenka
    kind: read
    text: |
      Kiekviena programėlė siūlys mokamą planą. Mokytis ir kasdien klausti jo nereikia.

      Pasiūlymą mokėti uždarykite mažu kryželiu arba žodžiais „Ne dabar“, „Ne, ačiū“.
    image:
      src: media/shared/ai-basics/free-enough.svg
      alt: DI programėlė, kurią uždengęs pasiūlymas su žvaigžde ir monetomis. Šalia plataus mokėjimo mygtuko – raudonas kryželis. Mažas kryželis, kuris pasiūlymą uždaro, apibrėžtas.
    tip: Nemokama versija turi ribą. Po daugelio klausimų programėlė paprašys palaukti arba ims atsakinėti paprasčiau. Grįžkite po kelių valandų arba tuo metu klauskite kitoje programėlėje.
    warning: Nemokamai versijai banko kortelės niekada nereikia. Puslapis, kuris jos prašo, ką nors parduoda arba yra kopija.
  - title: Jungikliai ir viena taisyklė
    kind: read
    text: |
      Pirmą dieną padarykite du dalykus.

      1. Nustatymuose išjunkite jungiklius, kurie leidžia programėlei mokytis iš pokalbių ir juos įsiminti. Kur jie, parodo kiekvienos programėlės pamoka.
      2. Įsiminkite, ko pokalbyje niekada nerašoma: slaptažodžių, kodų, banko kortelės numerių, asmens kodo.
    image:
      src: media/shared/ai-basics/training-off.svg
      alt: DI programėlės nustatymų sąrašas. Vidurinio nustatymo – apie mokymąsi iš jūsų pokalbių – jungiklis dar įjungtas ir apibrėžtas.
    tip: Dauguma programėlių turi ir pokalbį, kuris nelieka jūsų pokalbių sąraše. Dažnai jis vadinamas laikinuoju arba inkognito. Įmonė jį vis tiek kurį laiką saugo, todėl slaptažodžių ir kodų nerašykite ir ten.
  - title: Vis dar abejojate? Paklauskite dviejų
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      Sugalvokite tikrą, jums rūpimą klausimą. Paspauskite **Atidaryti chatgpt.com** ir jį užduokite. „ChatGPT“ adresas – chatgpt.com (pažymėta paveikslėlyje). Langas apie slapukus? Paspauskite **Atmesti nebūtinus**.

      Klausimą įsiminkite: kitame žingsnyje tą patį paklausite antros programėlės.
    image:
      src: media/shared/chatgpt/open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta chatgpt.com. Po ja – „ChatGPT“ puslapis su teksto laukeliu klausimui.
    tip: Daugelyje šalių „ChatGPT“ atsako be paskyros.
  - title: Paklauskite to paties „Copilot“ ir palyginkite
    kind: do
    open: {url: https://copilot.com, name: Copilot}
    text: |
      Paspauskite **Atidaryti copilot.com** ir užduokite tą patį klausimą. Juosta apie slapukus? Paspauskite atmetimo mygtuką (**Reject**).

      Matote „Sign into Copilot“? Programėlės atsisiuntimo („Download the app“) nespauskite: pasilikite „ChatGPT“. Kitaip pasilikite tą, kurios atsakymą supratote iš karto.
    image:
      src: media/shared/ai-basics/two-answers.svg
      alt: Viršuje – vienas klausimas, nuo jo rodyklės veda į du telefonus. Kiekviename – kitoks atsakymas. Telefonas su trumpesniu atsakymu apibrėžtas ir pažymėtas varnele.
    tip: 'Kai kuriuos lankytojus „Copilot“ pirmiausia prašo prisijungti su „Microsoft“ paskyra: kaip tai padaryti, rodo [„Copilot“ pamoka](lesson:19-copilot). Tiks ir bet kurios kitos dvi iš keturių. Kiekviena turi savo pamoką: [„ChatGPT“](lesson:16-chatgpt), [„Gemini“](lesson:17-gemini), [„Claude“](lesson:18-claude). Geriausios visiems nėra. Geriausia ta, kurios atsakymus suprantate.'
---
Niekas nemoka už tai, kad būtų paminėtas šioje pamokoje, ir ši svetainė iš jūsų pasirinkimo nieko neuždirba.

Raskite savo atvejį:

- Jei nenorite lyginti, pradėkite nuo [„ChatGPT“](lesson:16-chatgpt).
- Jei turite „Google“ paskyrą („Android“ telefoną, „Gmail“), pradėkite nuo [„Gemini“](lesson:17-gemini).
- Jei prisijungiate prie „Windows“ ar „Outlook“, pradėkite nuo [„Copilot“](lesson:19-copilot).

Kiekviena iš keturių turi savo pamoką: [„ChatGPT“](lesson:16-chatgpt), [„Gemini“](lesson:17-gemini), [„Claude“](lesson:18-claude), [„Copilot“](lesson:19-copilot). Visos keturios pradžiai nemokamos.
