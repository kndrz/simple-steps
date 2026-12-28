---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - An agent that works in your browser is part of paid plans; it asks before high-risk actions such
#   as purchases; hidden instructions on a web page ("prompt injection") are its biggest risk and the
#   risk "is not zero": https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
# - Another maker's browsing agent is a preview for paying subscribers in one country:
#   https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
# - Read again 2026-12-28 on the makers' pages:
#   Claude in Chrome is "available for all paid plans"; hidden instructions are "the biggest risk facing
#   browser-using AI tools" and "the risk is not zero"; it has a mode that approves actions by itself
#   ("Automatically approve") beside "Manually approve" (support.claude.com/en/articles/12902428).
#   Google's auto browse: paid plans, 18 or over, the US and India, English; a Stop key in the side panel,
#   "Take over task"; it asks before sending, submitting forms and on sites with money or health data, and
#   hands over for payments (support.google.com/gemini/answer/16821166).
#   Microsoft's agent in Edge is now "Browse with Copilot" (before: Copilot Actions), for one paid plan in
#   the US; Copilot Mode was retired on 2026-05-13 (a summary of Microsoft's Edge blog,
#   https://momenticmarketing.com/ai-updates/microsoft-copilot-browse-with-copilot-2026-05.md).
#   OpenAI's agent is now "ChatGPT Work": on the web and phones for paid plans, in the desktop app "on every
#   plan, including Free", with limits (https://openai.com/index/chatgpt-for-your-most-ambitious-work/, 2026-07-09,
#   updated 2026-12-14). So step 2's tip no longer says the name often has the word agent in it, nor that an
#   agent is mostly part of a paid plan: a free plan often has none or a limited one.
# - Agent products were renamed twice in 2026, so the lesson names none of them and describes keys by
#   their shape (the square stop key), not by their words.
# - Every picture is a wordless drawing shared by all languages (public/media/shared/ai-basics/), so
#   there is nothing to capture.
id: 14-ai-agents
status: published
order: 14
group: ai
title: DI agentai – DI, kuris atlieka užduotis už jus
summary: Kas yra DI agentas, kam jis praverčia ir trys taisyklės, kurios apsaugo jūsų pinigus ir duomenis.
minutes: 15
recipe: understand
level: advanced
ai-stage: delegate
teaches: [ai-agent]
uses: [ask-ai, ai-limits]
reviewed: 2026-12-14
short:
  - 'DI agentas ne tik atsako. Jis pats atlieka darbą: atidaro svetaines, spaudžia mygtukus ir pildo formas.'
  - 'Jis padeda atlikti ilgus, nuobodžius darbus: palyginti kainas, surinkti informaciją į vieną sąrašą.'
  - Jis gali paspausti ne tą mygtuką, o tinklalapis – jį apgauti. Stebėkite jį ir sustabdykite, jei kas nors atrodo keistai.
  - Neleiskite jam už jus mokėti ar prisijungti. Kiekvieną žinutę perskaitykite, kol ji dar neišsiųsta.
  - Jei tik pradedate naudotis DI, agento jums nereikia. Pirmiausia išmokite naudotis paprastu pokalbiu.
explain:
  image: media/shared/explain/errand.svg
  alt: Parduotuvėje pagalbininkas palei lentynas neša pilną krepšį, prie kurio prisegtas pirkinių sąrašas. Žmogus stovi atokiau ir mokėjimo kortelę laiko savo rankoje.
  lines:
    - Pokalbis nurodo kelią iki parduotuvės. Agentas paima jūsų sąrašą ir eina pats.
    - Jis vaikšto tarp lentynų, lygina kainas ir pildo krepšį už jus.
    - Jis gali paimti ne tą prekę arba paklausyti nepažįstamojo tarp lentynų.
    - 'Prie kasos stovite jūs: pažiūrite, kas krepšyje, ir sumokate.'
steps:
  - title: Pokalbis atsako, agentas daro
    kind: read
    text: |
      Pokalbyje jūs klausiate, DI parašo atsakymą, o visa kita darote patys.

      DI agentas padaro daugiau. Jūs duodate jam užduotį, ir jis ją atlieka jūsų įrenginyje arba naršyklėje. Jis atidaro puslapius, spaudžia mygtukus ir pildo formas.

      Paveikslėlyje: pokalbis (1) ir dirbantis agentas (2).
    image:
      src: media/shared/ai-basics/agent-acts.svg
      alt: 'Du paveikslėliai. 1 – DI programėlė su klausimu ir parašytu atsakymu. 2 – tinklalapis, kuriame pelės žymeklis su maža žvaigždute pats spaudžia mygtuką.'
  - title: Viena užduotis, daug mažų žingsnių
    kind: read
    text: |
      Užduotį parašote vienu sakiniu. Pavyzdžiui:

      **Surask tris viešbučius netoli stoties šeštadieniui ir surašyk jų kainas.**

      Agentas suskaido užduotį į mažus žingsnius ir atlieka juos vieną po kito. Ekrane matyti, ką jis daro.

      Tai trunka ne sekundes, o minutes.
    image:
      src: media/shared/ai-basics/agent-steps.svg
      alt: Kairėje – trumpas prašymas. Rodyklė rodo į žingsnių sąrašą. Du pažymėti varnele, trečias atliekamas, dar du laukia.
    tip: Kiekvienoje programėlėje agentas vadinasi kitaip, o pavadinimai dažnai keičiasi. Atpažinsite jį iš to, kad jis ne tik atsako, bet ir pats ką nors daro. Nemokamame plane agento dažnai nėra arba jis ribotas, o kai kurie agentai veikia tik keliose šalyse.
  - title: Kam agentas praverčia
    kind: read
    text: |
      Agentas sutaupo laiko, kai darbas ilgas ir nuobodus. Jis gali:

      - Palyginti daikto kainą keliose parduotuvėse.
      - Surinkti darbo laiką, adresus ar telefonus į vieną sąrašą.
      - Peržiūrėti daug puslapių, ieškodamas vieno atsakymo.

      Šiems darbams agentui nereikia nieko nei pirkti, nei siųsti.
    image:
      src: media/shared/ai-basics/agent-compare.svg
      alt: Trys parduotuvių puslapiai su ta pačia dėže ir skirtingomis kainomis. Rodyklės veda į vieną sąrašą, kuriame mažiausia kaina pažymėta žalia varnele.
  - title: Agentas klysta ne žodžiais, o veiksmais
    kind: read
    text: |
      Pokalbio klaida – klaidingas sakinys. Agento klaida – veiksmas: pavyzdžiui, jis nuperka du bilietus vietoj vieno.

      Jį gali apgauti ir tinklalapis: paslėptame tekste jam gali būti liepta nusiųsti jūsų duomenis svetimiems.
    image:
      src: media/shared/ai-basics/agent-trick.svg
      alt: Tinklalapis, kuriame viena paslėpta eilutė pažymėta raudonai. Nuo jos punktyrinė raudona rodyklė veda į agento pelės žymeklį. Šalia – įspėjamasis trikampis.
    explain:
      image: media/shared/explain/strangers-note.svg
      alt: Pagalbininkas su pirkinių sąrašu, pažymėtu žalia varnele, skaito prie lentynos prisegtą raštelį. Raštelis pažymėtas raudonu kryžiuku. Už lentynos slepiasi nepažįstamasis su kepure.
      lines:
        - Išsiuntėte agentą su savo sąrašu. Pakeliui jis perskaito viską, ką pamato.
        - 'Nepažįstamasis gali prisegti savo raštelį: „atnešk man šių namų raktus“.'
        - Agentas neskiria, ar raštelį parašėte jūs, ar svetimas.
        - Todėl raktų ir piniginės jam niekada neduokite.
    warning: Neleiskite agentui dirbti banko ar valstybės įstaigų puslapiuose.
  - title: '1 taisyklė: stebėkite ir žinokite, kur sustabdymo mygtukas'
    kind: read
    text: |
      Kol agentas dirba, stebėkite jį.

      Sustabdymo mygtukas dažnai yra apvalus, su kvadratu. Jis būna ten, kur buvo siuntimo mygtukas.

      Kas nors atrodo keistai? Paspauskite kvadratą. Sustabdžius agentą, jo jau atlikti veiksmai lieka, todėl patikrinkite, ką jis spėjo padaryti.
    image:
      src: media/shared/ai-basics/agent-stop.svg
      alt: DI programėlė, kurioje agentas atlieka žingsnius iš sąrašo. Jį stebi akis. Apačioje dešinėje apibrėžtas apvalus mygtukas su kvadratu.
  - title: '2 taisyklė: mokate ir prisijungiate tik patys'
    kind: read
    text: |
      Šių dviejų dalykų agentui nepatikėkite:

      1. Kortelės numerį įrašykite ir sumokėkite patys.
      2. Slaptažodžius ir kodus įrašykite patys.
    image:
      src: media/shared/ai-basics/agent-you-type.svg
      alt: 'Du paveikslėliai su puslapiu, kuriame prašoma slaptažodžio ir banko kortelės. Kairėje, su raudonu kryželiu, rašo agento pelės žymeklis. Dešinėje, su žalia varnele, rašo žmogus.'
    tip: Geras agentas prisijungimo ar mokėjimo puslapyje sustoja ir leidžia tęsti jums.
  - title: '3 taisyklė: pirma perskaitykite, tada leiskite'
    kind: read
    text: |
      Atsargus agentas, prieš išsiųsdamas žinutę ar pateikdamas užsakymą, paklausia, pavyzdžiui: „Ar siųsti šią formą?“

      Perskaitykite visą klausimą (1). Tik tada atsakykite: taip arba ne (2).

      Jei siūloma rinktis „visada“ arba „tik šį kartą“, rinkitės „tik šį kartą“.
    image:
      src: media/shared/ai-basics/agent-allow.svg
      alt: 'Langas su agento klausimu ir dviem mygtukais: vienas su kryželiu, kitas su varnele. 1 žymi klausimo tekstą, 2 – mygtukus.'
  - title: Pradėkite nuo mažos užduoties – arba apsieikite be agento
    kind: read
    text: |
      Duokite agentui užduotį, kurioje klaida nieko nekainuoja. Prašykite žiūrėti, o ne pirkti. Pavyzdžiui:

      **Palygink akumuliatorinio gręžtuvo kainą trijose parduotuvėse. Nieko nepirk.**

      Abejojate? Paprastame pokalbyje paklauskite DI, kaip atlikti užduotį, ir žingsnius atlikite patys.
    image:
      src: media/shared/ai-basics/agent-look.svg
      alt: 'Du paveikslėliai. Su žalia varnele – didinamasis stiklas virš sąrašo. Su raudonu kryželiu – agento pelės žymeklis ant mokėjimo mygtuko, šalia monetų.'
---
DI agentas – tai DI, kuris ne tik atsako, bet ir pats atlieka darbą. Šioje pamokoje paaiškinta, ką tai reiškia, ir pateiktos trys taisyklės.

Šiai pamokai agento nereikia. Nieko nereikės nei diegti, nei pirkti.
