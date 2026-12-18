---
# Facts checked 2026-12-14 on OpenAI's help pages (not learner text):
# - Works before you create an account "in supported countries, including in Europe"; logged out there
#   is one chat and nothing is saved: https://help.openai.com/en/articles/9125172
# - Voice: "Dictate" and "Start Voice" in the message box on the web, the Voice icon (sound waves) in
#   the phone app, the exit control ends it; limited on the free plan, counted over 24 hours:
#   https://help.openai.com/en/articles/9617425-chatgpt-voice-mode-faq
# - Photos: the + icon, then "Add photos & files"; free plans included:
#   https://help.openai.com/en/articles/8400551-chatgpt-image-inputs-faq
# - Training: profile menu > Settings > Data controls > "Improve the model for everyone" (on by default
#   on personal plans; signed out, the choice is saved in that browser only; a thumbs up or down may
#   still send the whole chat): https://help.openai.com/en/articles/7730893-data-controls-faq
# - Temporary chat ("Temporary" or "Temporary chat"): not in the history, not used for training, a
#   copy may be kept up to 30 days: https://help.openai.com/en/articles/8914046-temporary-chat-faq
# - Delete: ••• > Delete > "Delete chat" (web); press and hold > Delete (phone app). All chats: Settings >
#   Data controls > "Delete all" (web), "Delete all chats" (iOS app), "Clear chat history" (Android app).
#   Erased from OpenAI's systems within 30 days. Archive only hides:
#   https://help.openai.com/en/articles/8809935-how-to-delete-and-archive-chats-in-chatgpt
# - Re-read 2026-12-18 (data controls, temporary chat, delete): on the web the profile menu opens
#   Settings; in the phone apps "Open the sidebar" first; signed out, "open Settings"; for Temporary
#   "On mobile, select the message box if you don't see the option", and check the label before typing.
#   Not on a help page: in a phone's browser the side menu is closed and opens with the button with
#   two lines at the top left; the new chat key is a pencil.
# - Lithuanian is in OpenAI's list of languages for menus (Settings > General > App language):
#   https://help.openai.com/en/articles/8357869-how-to-change-your-language-setting-in-chatgpt
#   OpenAI publishes no Lithuanian button names, and nobody signed up to write this lesson. So the
#   text says what each button does and gives OpenAI's English name in bold. Whoever sees the
#   Lithuanian screen replaces the English names with the Lithuanian ones (capture/manual/ai-providers.md).
# - Not read off a real screen: the words on the sign-up buttons, what the sign-up asks for and the
#   place of "Temporary"; also what the sign-up asks for (an email code?), the side-menu button of a
#   phone's browser (two lines?), the three dots there and the shape of the voice exit button (a cross?).
# - chatgpt.com answers a script with a check for robots, and nobody signed up: every picture is a
#   drawing of ChatGPT's own layout without its words (public/media/shared/chatgpt/). A person may
#   replace them with real screenshots: capture/manual/ai-providers.md.
id: 16-chatgpt
status: published
unverified: the sign-up buttons, what the sign-up asks for and the place of Temporary come from OpenAI's help pages; nobody signed up to write this lesson (capture/manual/ai-providers.md)
order: 16
group: ai
title: Pradėkite su „ChatGPT“
summary: Atsidarykite „ChatGPT“, klauskite raštu, balsu ar su nuotrauka. Tada išjunkite DI mokymą iš savo pokalbių ir išmokite juos ištrinti.
minutes: 20
recipe: app-tour
level: confident
ai-stage: ask
teaches: [ai-account, ai-voice, ai-privacy-settings]
uses: [email-address]
reviewed: 2026-12-14
short:
  - „ChatGPT“ – bendrovės „OpenAI“ DI programėlė. Klausti raštu nemokama. Žemiau paspauskite **Atidaryti chatgpt.com**.
  - Nemokama paskyra išsaugo jūsų pokalbius. Be jos klausti irgi galima, bet niekas neišsaugoma.
  - Klauskite paprastais žodžiais. Rašykite, kalbėkite (mikrofonas) arba pridėkite nuotrauką (pliuso ženklas).
  - 'Išjunkite DI mokymą: nustatymai (**Settings**), duomenų valdymas (**Data controls**), jungiklis, kuris leidžia tobulinti modelį visiems (**Improve the model for everyone**).'
  - Niekada nerašykite slaptažodžių, kortelės numerių ar asmens kodo. Asmeniškam klausimui rinkitės laikiną pokalbį (**Temporary**).
open: https://chatgpt.com
explain:
  image: media/shared/explain/counter-first.svg
  alt: Salė su keturiais langeliais, už kiekvieno – pagalbininkas po ženklu su paprasta figūra. Pirmasis, po apskritimu, yra geltonas. Kiti trys – pilki. Žmogus žiūri į juos.
  lines:
    - „ChatGPT“ – vienas iš keturių langelių toje pačioje salėje, pats žinomiausias.
    - Čia galima klausti ir nepasisakius, kas esate. Tada jūsų pokalbių aplanko nėra.
    - Su nemokama paskyra langelis tokį aplanką turi, kad vėliau galėtumėte tęsti.
    - Iš to aplanko jis dar ir mokosi, kol neuždraudžiate. Pamokoje parodyta, kur.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 3 warning: the national e-ID codes, "Smart-ID"
steps:
  - title: Atsidarykite „ChatGPT“
    kind: do
    open: {url: https://chatgpt.com, name: ChatGPT}
    text: |
      „ChatGPT“ – bendrovės „OpenAI“ DI programėlė. Klausiate paprastais žodžiais, o ji atsako raštu arba balsu.

      Paspauskite **Atidaryti chatgpt.com**: „ChatGPT“ atsivers naujame skirtuke. Jo adresas – chatgpt.com (pažymėta paveikslėlyje).
    image:
      src: media/shared/chatgpt/open.svg
      alt: Naršyklės langas. Viršuje apibrėžta adreso eilutė, joje parašyta chatgpt.com. Po ja – „ChatGPT“ puslapis su teksto laukeliu klausimui.
    tip: 'Šiai pamokai likite naršyklėje. Programėlę galite įsidiegti vėliau: parduotuvėje patikrinkite, ar kūrėjas – „OpenAI“. Yra programėlių panašiais pavadinimais.'
  - title: Susikurkite nemokamą paskyrą
    kind: do
    away: notice
    text: |
      Klausti galima ir be paskyros. Tada niekas neišsaugoma.

      Nemokama paskyra išsaugo jūsų pokalbius. Paspauskite registracijos mygtuką (**Sign up** arba **Sign up for free**) (1).

      Atsidariusiame lange (2) įrašykite savo el. pašto adresą arba pasirinkite jau turimą „Google“, „Apple“ ar „Microsoft“ paskyrą. Toliau vadovaukitės nurodymais ekrane. Gali tekti įrašyti kodą iš savo el. pašto. „ChatGPT“ paklaus vardo ir gimimo datos.
    image:
      src: media/shared/chatgpt/sign-up.svg
      alt: „ChatGPT“ puslapis. Skaičiumi 1 pažymėtas registracijos mygtukas viršuje dešinėje. Skaičiumi 2 – atsidaręs langas su trimis jau turimomis paskyromis ir laukeliu el. pašto adresui.
    tip: Dar neturite el. pašto adreso? [Pirmiausia susikurkite](lesson:01-email). Siūlo mokamą planą? Jo nereikia. Uždarykite tą langą.
  - title: Užduokite pirmąjį klausimą
    kind: do
    text: |
      Paspauskite teksto laukelį. Parašykite klausimą taip, kaip klaustumėte žmogaus. Pavyzdžiui:

      **Ką pagaminti iš bulvių, kiaušinių ir svogūno?**

      Tada paspauskite apvalų mygtuką su rodykle. Atsakymas atsiras po kelių sekundžių.
    image:
      src: media/shared/chatgpt/send.svg
      alt: „ChatGPT“ puslapis, teksto laukelyje parašytas klausimas. Laukelio dešinėje apibrėžtas apvalus mygtukas su rodykle.
    tip: Atsakymas per ilgas? Parašykite **Trumpiau.** Daugiau apie klausimus – pamokoje [Pirmasis klausimas dirbtiniam intelektui](lesson:05-first-ai-question).
    warning: Niekada nerašykite slaptažodžių, banko kortelės numerio, asmens kodo ar „Smart-ID“ PIN kodų.
  - title: Kalbėkite užuot rašę
    kind: do
    text: |
      Teksto laukelyje yra du balso mygtukai.

      Diktavimas (**Dictate**) (1) – mikrofonas: jūs kalbate, žodžiai virsta tekstu, o jūs jį išsiunčiate kaip įprastai.

      Pokalbis balsu (**Start Voice**) (2) – apvalus mygtukas su garso bangomis: „ChatGPT“ atsako balsu. Norėdami baigti, paspauskite išėjimo mygtuką (dažnai kryželis).

      Išbandykite: paspauskite mikrofoną (1), pasakykite klausimą ir išsiųskite. Pirmą kartą naršyklė arba telefonas paklaus, ar leisti naudoti mikrofoną. Leiskite.
    image:
      src: media/shared/chatgpt/voice.svg
      alt: '„ChatGPT“ puslapis. Teksto laukelio dešinėje vienu žiedu apibrėžti du mygtukai: 1 – mikrofonas, 2 – apvalus mygtukas su garso bangomis.'
    tip: Nemokamame plane pokalbis balsu turi dienos limitą. Kai jį pasieksite, „ChatGPT“ apie tai praneš. Rašyti galima toliau.
  - title: Paklauskite apie nuotrauką
    kind: do
    text: |
      „ChatGPT“ gali pažiūrėti į nuotrauką: augalą, sugedusią detalę, laišką, klaidą ekrane.

      Teksto laukelyje paspauskite pliuso ženklą (**+**) (1) ir pasirinkite nuotraukų ir failų pridėjimą (**Add photos & files**) (2). Pasirinkite nuotrauką.

      Tada parašykite, ką norite sužinoti, ir paspauskite mygtuką su rodykle. Pavyzdžiui:

      **Koks čia augalas ir kaip jį prižiūrėti?**
    image:
      src: media/shared/chatgpt/plus.svg
      alt: „ChatGPT“ puslapis, po teksto laukeliu atidarytas pliuso ženklo meniu. 1 – pliuso ženklas. 2 – pirmoji meniu eilutė su sąvaržėle.
    tip: 'Tam skirta visa pamoka, kurios pavyzdys – laiškas: [Laiško nuotrauka – paklauskite DI](lesson:06-letter-photo).'
    warning: Prieš siųsdami pažiūrėkite į nuotrauką. Uždenkite vardus, adresus ir dokumentų numerius, kurių „ChatGPT“ nereikia.
  - title: Išjunkite DI mokymą iš savo pokalbių
    kind: do
    text: |
      Jei nieko nekeičiate, „OpenAI“ gali naudoti jūsų pokalbius savo DI mokyti. Tai galima išjungti. Pokalbiai ir visa kita lieka kaip buvę.

      Telefone pirmiausia atidarykite šoninį meniu: mygtukas su dviem brūkšniais viršuje kairėje. Šoninio meniu apačioje paspauskite savo vardą (1). Paspauskite nustatymus (**Settings**) (2), tada duomenų valdymą (**Data controls**) (3).

      Išjunkite jungiklį, kuris leidžia tobulinti modelį visiems (**Improve the model for everyone**) (4).
    image:
      src: media/shared/chatgpt/settings.svg
      alt: „ChatGPT“ nustatymai. 1 – jūsų vardas šoninio meniu apačioje. 2 – eilutė su krumpliaračiu mažame meniu. 3 – skyrius su duomenų ženklu. 4 – pirmasis jungiklis, išjungtas ir apibrėžtas.
    tip: 'Su paskyra jungiklis galioja visuose įrenginiuose. Be paskyros atidarykite nustatymus (**Settings**) ir išjunkite jį ten: jis galios tik toje naršyklėje.'
    warning: Nykštys aukštyn ar žemyn po atsakymu vis tiek gali nusiųsti visą tą pokalbį bendrovei „OpenAI“.
  - title: Asmeniškiems dalykams – laikinas pokalbis
    kind: do
    text: |
      Laikinas pokalbis neišsaugomas jūsų pokalbių sąraše ir nenaudojamas DI mokyti.

      Pradėkite naują pokalbį: šoniniame meniu paspauskite pieštuko ženklą. Telefone pirmiausia atidarykite tą meniu: du brūkšniai viršuje kairėje.

      Ekrano viršuje paspauskite laikino pokalbio mygtuką (**Temporary** arba **Temporary chat**) (1): punktyru nupieštą kalbos debesėlį. Nematote? Paspauskite teksto laukelį.

      Palaukite, kol ekrane bus parašyta, kad pokalbis laikinas, tada klauskite. Kai išeinate, jis dingsta iš jūsų ekrano.
    image:
      src: media/shared/chatgpt/temporary.svg
      alt: „ChatGPT“ puslapis su tuščiu nauju pokalbiu. 1 – viršuje dešinėje apibrėžtas punktyru nupieštas pokalbio burbulas.
    explain:
      diagram: what-goes-where
      rows:
        - {thing: {show: message-square, look: amber}, place: {show: folder, look: blue}, mark: cross}
        - {thing: {show: message-square, look: amber}, place: building}
      alt: Dvi eilutės. Geltonas kalbos burbulas su rodykle į jūsų mėlyną aplanką, ant rodyklės – raudonas kryžiukas. Apačioje tas pats burbulas su rodykle į įmonės pastatą.
      lines:
        - Paprastai langelis kiekvieną pokalbį įsega į aplanką su jūsų vardu.
        - Laikinas pokalbis į aplanką neįsegamas. Kai išeinate, jo nebelieka jūsų sąraše.
        - „OpenAI“ savo kopiją vis tiek gali laikyti iki 30 dienų.
        - Taigi į jūsų aplanką nepatenka nieko, bet paslaptis tai nėra.
    tip: „OpenAI“ saugumo sumetimais vis tiek gali laikyti kopiją iki 30 dienų.
    warning: Laikinas nereiškia slaptas. Slaptažodžiams, banko kodams ir asmens kodui čia taip pat ne vieta.
  - title: Ištrinkite nebereikalingus pokalbius
    kind: do
    text: |
      Jūsų pokalbių sąrašas yra šoniniame meniu. Telefone pirmiausia jį atidarykite: mygtukas su dviem brūkšniais viršuje kairėje.

      Raskite pokalbį, kurį norite pašalinti. Kompiuteryje užveskite ant jo pelę: atsiras trys taškai.

      Paspauskite tris taškus šalia pokalbio (1), tada trynimo eilutę (**Delete**) (2), tada patvirtinkite (**Delete chat**).

      „ChatGPT“ programėlėje: paspauskite ir palaikykite pokalbio pavadinimą. Tada paspauskite **Delete** ir patvirtinkite.
    image:
      src: media/shared/chatgpt/delete.svg
      alt: „ChatGPT“ pokalbių sąrašas šoniniame meniu. Skaičiumi 1 pažymėti trys taškai šalia pokalbio. Skaičiumi 2 – apibrėžta eilutė su šiukšliadėže mažame meniu.
    tip: 'Visi pokalbiai iš karto: nustatymai (**Settings**), duomenų valdymas (**Data controls**), tada visų pokalbių ištrynimas (**Delete all**). „iPhone“ programėlėje mygtukas vadinasi **Delete all chats**, „Android“ – **Clear chat history**.'
    warning: 'Archyvavimas (**Archive**) pokalbį tik paslepia. Norėdami pašalinti, rinkitės **Delete**. Tada „OpenAI“ per 30 dienų ištrina jį iš savo sistemų.'
---
„ChatGPT“ – viena iš kelių DI programėlių. Ši pamoka veda nuo jos atidarymo iki pokalbių ištrynimo.

Viskas, kas čia aprašyta, nemokama. „ChatGPT“ turi ir mokamų planų. Mokytis jų nereikia.

Paveikslėliai – „ChatGPT“ ekrano piešiniai be užrašų, kaip jis atrodo kompiuteryje. Pažymėta vieta – ta, kurią reikia spausti.

Kiekvieną mygtuką vadiname lietuviškai, o skliaustuose rašome jo užrašą anglų kalba, kaip jį vadina „OpenAI“: nustatymai (**Settings**). Jūsų „ChatGPT“ lietuviškas? Ieškokite mygtuko, kuris daro tą patį. Programėlės dažnai keičiasi.
