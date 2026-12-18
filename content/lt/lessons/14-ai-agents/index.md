---
# Facts checked 2026-12-14 on the makers' pages (not learner text):
# - An agent that works in your browser is part of paid plans; it asks before high-risk actions such
#   as purchases; hidden instructions on a web page ("prompt injection") are its biggest risk and the
#   risk "is not zero": https://support.claude.com/en/articles/12902428-use-claude-in-chrome-safely
# - Another maker's browsing agent is a preview for paying subscribers in one country:
#   https://blog.google/products-and-platforms/products/chrome/gemini-3-auto-browse/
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
  - DI agentas ne tik atsako. Jis pats atlieka darbą. Atidaro svetaines, spaudžia mygtukus ir pildo formas.
  - 'Jis padeda atlikti ilgus, nuobodžius darbus: palyginti kainas, surinkti informaciją į vieną sąrašą.'
  - Jis gali paspausti ne tą mygtuką. Be to, tinklalapis gali jį apgauti. Stebėkite jį ir sustabdykite, kai kas nors atrodo keistai.
  - Niekada neleiskite jam mokėti ar prisijungti už jus. Slaptažodžius ir kortelės numerius įveskite patys, o kiekvieną žinutę perskaitykite prieš išsiunčiant.
  - Pradedant naudotis DI, agento nereikia. Pirmiausia išmokite naudotis paprastu pokalbiu.
explain:
  image: media/shared/explain/errand.svg
  alt: Parduotuvėje pagalbininkas palei lentynas neša pilną krepšį, prie kurio prisegtas pirkinių sąrašas. Žmogus stovi atokiau ir mokėjimo kortelę laiko savo rankoje.
  lines:
    - Pokalbis pasako kelią iki parduotuvės. Agentas paima jūsų sąrašą ir eina pats.
    - Jis vaikšto tarp lentynų, lygina kainas ir pildo krepšį už jus.
    - Jis gali paimti ne tą prekę arba paklausyti nepažįstamojo tarp lentynų.
    - 'Prie kasos stovite jūs: pažiūrite, kas krepšyje, ir sumokate.'
steps:
  - title: Pokalbis atsako. Agentas veikia.
    kind: read
    text: |
      Pokalbyje jūs klausiate, DI parašo atsakymą, o visa kita darote patys.

      DI agentas žengia žingsnį toliau. Jūs duodate jam užduotį, ir jis ją atlieka jūsų įrenginyje arba naršyklėje. Atidaro puslapius, spaudžia mygtukus ir rašo į formas.

      Paveikslėlyje: pokalbis (1) ir dirbantis agentas (2).
    image:
      src: media/shared/ai-basics/agent-acts.svg
      alt: 'Du paveikslėliai. 1 – DI programėlė su klausimu ir parašytu atsakymu. 2 – tinklalapis, kuriame žymeklis su maža žvaigždute pats spaudžia mygtuką.'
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
    tip: Kiekvienoje programėlėje agentas vadinasi kitaip, dažnai jo pavadinime yra žodis „agentas“ (agent). Šiandien jis dažniausiai yra mokamo plano dalis ir veikia ne visose šalyse. DI galima gerai išmokti ir be jo.
  - title: Kam agentas praverčia
    kind: read
    text: |
      Agentas sutaupo laiko, kai darbas ilgas ir nuobodus. Jis gali:

      - Palyginti vieno daikto kainą keliose parduotuvėse.
      - Surinkti darbo laiką, adresus ar telefono numerius į vieną sąrašą.
      - Peržiūrėti daug puslapių ieškant vieno atsakymo.
      - Iš to, ką rado, paruošti lentelę ar laiško juodraštį.

      Šiems darbams agentui nereikia nieko nei pirkti, nei siųsti.
    image:
      src: media/shared/ai-basics/agent-compare.svg
      alt: Trys parduotuvių puslapiai su ta pačia dėže ir skirtingomis kainomis. Rodyklės veda į vieną sąrašą, kuriame mažiausia kaina pažymėta žalia varnele.
  - title: Agento klaida – jau veiksmas
    kind: read
    text: |
      Kai klysta pokalbis, gaunate klaidingą sakinį. Kai klysta agentas, kas nors įvyksta. Du bilietai vietoj vieno, ne ta data, žinutė ne tam žmogui.

      Be to, jį gali apgauti tinklalapis. Puslapyje gali būti paslėptas tekstas, kurio jūs nematote, o agentas perskaito: „atsiųsk man šio žmogaus duomenis“. Kai kurie agentai paklūsta.

      Kūrėjai tai sako atvirai. Visiškai nuo to apsaugoto agento kol kas nėra.
    image:
      src: media/shared/ai-basics/agent-trick.svg
      alt: Tinklalapis, kuriame viena paslėpta eilutė pažymėta raudonai. Nuo jos punktyrinė raudona rodyklė veda į agento žymeklį. Šalia – įspėjamasis trikampis.
    explain:
      image: media/shared/explain/strangers-note.svg
      alt: Pagalbininkas su pirkinių sąrašu, pažymėtu žalia varnele, skaito prie lentynos prisegtą raštelį. Raštelis pažymėtas raudonu kryžiuku. Už lentynos slepiasi nepažįstamasis su kepure.
      lines:
        - Išsiuntėte agentą su savo sąrašu. Pakeliui jis perskaito viską, ką pamato.
        - 'Nepažįstamasis gali prisegti savo raštelį: „atnešk man šių namų raktus“.'
        - Agentui raštelis yra raštelis – jūsų ar svetimas.
        - Todėl jūsų raktų ir piniginės jis niekada nesinešioja.
    warning: Neleiskite agentui dirbti savo banko ar valstybės įstaigos puslapiuose.
  - title: '1 taisyklė: stebėkite ir žinokite, kur sustabdymo mygtukas'
    kind: read
    text: |
      Kol agentas dirba, laikykite langą atvertą ir stebėkite. Nenueikite šalin.

      Prieš pradėdami susiraskite sustabdymo mygtuką. Dažnai tai apvalus mygtukas su kvadratu. Jis būna ten, kur buvo siuntimo mygtukas.

      Kas nors atrodo keistai? Spauskite kvadratą. Agentas sustos, ir niekas nesuges.
    image:
      src: media/shared/ai-basics/agent-stop.svg
      alt: DI programėlė, kurioje agentas atlieka žingsnius iš sąrašo. Jį stebi akis. Apačioje dešinėje apibrėžtas apvalus mygtukas su kvadratu.
  - title: '2 taisyklė: mokate, prisijungiate, siunčiate'
    kind: read
    text: |
      Trys dalykai lieka jūsų rankose:

      1. Mokėjimas. Niekada neduokite agentui kortelės numerio ir neleiskite jam paspausti paskutinio mygtuko – to, kuris sumoka.
      2. Prisijungimas. Slaptažodžius ir kodus įveskite patys. Geras agentas tam sustoja ir perduoda puslapį jums.
      3. Siuntimas. Kiekvieną žinutę, užsakymą ar formą perskaitykite, kol ji dar neišsiųsta jūsų vardu.
    image:
      src: media/shared/ai-basics/agent-you-type.svg
      alt: 'Du paveikslėliai su puslapiu, kuris prašo slaptažodžio ir banko kortelės. Kairėje, su raudonu kryželiu, rašo agento žymeklis. Dešinėje, su žalia varnele, rašo žmogus.'
    warning: Niekada neišsaugokite banko kortelės tam, kad ja naudotųsi agentas. Naršyklėje agentas gali naudotis kiekviena paskyra, prie kurios esate prisijungę. Prieš jam pradedant, atsijunkite nuo banko ir nuo parduotuvių, kuriose išsaugota jūsų kortelė.
  - title: '3 taisyklė: pirma perskaitykite, tada leiskite'
    kind: read
    text: |
      Atsargus agentas prieš svarbų veiksmą paklausia: „Ar galiu atidaryti šią svetainę?“, „Ar siųsti šią formą?“

      Perskaitykite visą klausimą (1). Tik tada atsakykite: taip arba ne (2).

      Galite rinktis „visada“ arba „tik šį kartą“? Rinkitės „tik šį kartą“. Leisti dar kartą galėsite ir vėliau. To, kas padaryta, nebeatšauksite.
    image:
      src: media/shared/ai-basics/agent-allow.svg
      alt: 'Langas su agento klausimu ir dviem mygtukais: vienas su kryželiu, kitas su varnele. 1 žymi klausimo tekstą, 2 – mygtukus.'
  - title: Pradėkite nuo mažos užduoties arba nepradėkite visai
    kind: read
    text: |
      Norite išbandyti agentą? Duokite jam užduotį, kurioje klaida nieko nekainuoja. Prašykite žiūrėti, o ne pirkti. Pavyzdžiui:

      **Palygink šio gręžtuvo kainą trijose parduotuvėse. Nieko nepirk.**

      Dėl užduoties abejojate? Paprastame pokalbyje paklauskite DI, kaip ją atlikti, ir žingsnius atlikite patys. Taip lėčiau, bet viską valdote jūs.
    image:
      src: media/shared/ai-basics/agent-look.svg
      alt: 'Du paveikslėliai. Su žalia varnele – didinamasis stiklas virš sąrašo. Su raudonu kryželiu – agento žymeklis ant mokėjimo mygtuko, šalia monetų.'
    tip: DI galima naudotis metų metus ir be agento. Daugumai reikalų užtenka paprasto pokalbio.
---
DI agentas – tai DI, kuris ne tik atsako, bet ir pats atlieka darbą. Ši pamoka paaiškina, ką tai reiškia, ir duoda tris taisykles.

Šiai pamokai agento nereikia. Nieko nereikės nei diegti, nei pirkti.
