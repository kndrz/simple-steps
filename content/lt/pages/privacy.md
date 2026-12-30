---
title: Privatumo pranešimas
description: Kokius duomenis renkame, kodėl ir kokias teises turite.
---
Atnaujinta: {{legal.lastUpdated}}

## Trumpai

- Visomis pamokomis galite naudotis **be paskyros**. Mums nereikia jūsų vardo, amžiaus ar telefono numerio. Jei vardą įrašysite, jis liks jūsų įrenginyje.
- Nėra reklamos, sekimo, analitikos įrankių ir kitų bendrovių įskiepių (pvz., „YouTube“ ar „Google“ šriftų).
{{#if features.progressSync}}- Jei patys norite išsaugoti pažangą keliuose įrenginiuose, saugome tik jūsų **el. pašto adresą, atliktas užduotis (pažymėtas paspaudus „Toliau“) ir baigtas pamokas**. Žingsniai, kuriuos tik atsidarėte, lieka jūsų įrenginyje.
{{else}}- Šiuo metu svetainėje neprašoma jūsų el. pašto adreso, o pažanga mums nesiunčiama.
{{/if}}- Savo duomenis galite bet kada peržiūrėti arba ištrinti.

## Kas tvarko jūsų duomenis

{{#if site.testSite}}**Tai bandomoji svetainė.** Ji dar neatidaryta visiems, todėl duomenys apie tai, kas ją valdo, dar neįrašyti. Jie atsiras čia prieš atidarant svetainę.
{{else}}Duomenų valdytojas:

- {{operator.name}}
- Adresas: {{operator.address}}
- El. paštas: [{{operator.email}}](mailto:{{operator.email}})
{{#if operator.companyCode}}- Įmonės kodas: {{operator.companyCode}}
{{/if}}
Visais privatumo klausimais rašykite šiuo el. pašto adresu.
{{/if}}

## Kokius duomenis tvarkome ir kodėl

### 1. Kai atidarote svetainę

Kaip ir bet kurioje svetainėje, puslapius jums siunčiantis serveris (jį valdo {{legal.hostingProvider.name}}) gauna techninę informaciją: IP adresą, laiką, atidarytą puslapį ir naršyklės tipą (serverio žurnalai). Pati svetainė šios informacijos neskaito ir nesaugo.

- **Kodėl:** kad svetainė veiktų ir būtų apsaugota nuo atakų.
- **Teisinis pagrindas:** teisėtas interesas užtikrinti svetainės saugumą (BDAR 6 straipsnio 1 dalies f punktas).
- **Kiek laiko:** {{#if legal.hostingProvider.logRetentionDays}}ne ilgiau kaip {{legal.hostingProvider.logRetentionDays}} d.{{else}}{{#if legal.hostingProvider.logRetention}}{{legal.hostingProvider.logRetention}}{{#if legal.hostingProvider.privacyUrl}} (žr. [šios bendrovės privatumo pranešimą]({{legal.hostingProvider.privacyUrl}})){{/if}}.{{else}}dar nenurodyta (tai bandomoji svetainė).{{/if}}{{/if}}

### 2. Pažanga jūsų įrenginyje

Vardo nurodyti neprivalote. Jei jį įrašysite, jis liks šio įrenginio naršyklėje. Ten pat saugoma ir jūsų pažanga. Ją galite ištrinti puslapyje „Mano pažanga“, o vardą – puslapyje „Kas mokosi?“.

Šie duomenys **lieka jūsų įrenginyje ir mums nesiunčiami**. Juos gali matyti visi, kurie naudojasi tuo pačiu įrenginiu ir naršykle.

Štai ką tiksliai svetainė įsimena naršyklės vietinėje saugykloje (angl. *localStorage*):

- kiekvieno šiame įrenginyje besimokančiojo vardą ar paveikslėlį, kurį pasirinkote (pvz., „Mama“);
- kuriuos pamokų žingsnius kiekvienas jų jau matė, kuriuos atliko (paspaudė „Toliau“) ir kada baigė pamoką;
- {{#if features.lookBack}}kiek kartų pamokos klausimai buvo atidaryti trumpam prisiminimui (ne daugiau kaip tris) ir kada paskutinį kartą{{else}}jei ši svetainė anksčiau siūlė trumpą prisiminimą, – kiek kartų pamokos klausimai buvo dėl jo atidaryti ir kada paskutinį kartą{{/if}};
- kokį telefoną ir kokį kompiuterį kiekvienas jų naudoja: tą, kurį pasirinko, kai pamokoje buvo paklausta „Kokį įrenginį turite?“, arba tą, kurio žingsnius jau atliko. Todėl kitose pamokose to nebeklausiama. Taip pat – ar pradžios klausimuose atsakė, kad mokysis telefonu, ar kompiuteriu: tada pamokoje pirmiausia rodome tokius įrenginius;
- kad kortelę „Palikite šią pamoką atidarytą, tada grįžkite čia.“ uždarėte mygtuku „Supratau“.

Kol puslapis atidarytas, svetainė dar pasižymi, kad į klausimą „Kas mokosi?“ jau atsakyta, kieno pažangą rodo šis skirtukas ir į kurį pamokos žingsnį grįžti, jei iš jo nuėjote pasimokyti kitos pamokos. Tai laikoma naršyklės sesijos saugykloje (angl. *sessionStorage*) ir dingsta uždarius skirtuką.

- **Kodėl:** kad galėtumėte mokytis toliau nuo ten, kur sustojote. To prašote patys, naudodamiesi pamokomis.
- **Kaip ištrinti:** puslapyje „Mano pažanga“ arba naršyklės nustatymuose, ištrynus šios svetainės duomenis.
{{#if features.progressSync}}
### 3. Jei išsaugote pažangą (neprivaloma)

Jei pasirenkate „Išsaugoti mano pažangą“, tvarkome:

- jūsų **el. pašto adresą** – kad galėtume atsiųsti 6 skaitmenų prisijungimo kodą;
- **atliktas užduotis (pažymėtas paspaudus „Toliau“)** (pamoka, žingsnis ir kada pažymėjote) ir **baigtas pamokas** (pamoka ir data; pamoka baigta, kai pažymėtos visos jos užduotys, todėl vien tai, kad pasiekėte pabaigą, nesiunčiama; jei pamoką perrašėme po to, kai pasiekėte jos pabaigą, ji laikoma baigta) – kad savo pažangą matytumėte ir kitame įrenginyje. Jei žymą nuimate, įsimename, kad ji nuimta ir kada, kad ji būtų nuimta ir kituose jūsų įrenginiuose. Žingsniai, kuriuos tik atsidarėte, niekur nesiunčiami: jie lieka kiekviename įrenginyje;
- kada paskyra sukurta ir kada paskutinį kartą naudota – kad galėtume ištrinti nenaudojamas paskyras;
- jums siųstus prisijungimo kodus, saugomus užšifruotus (maišos reikšme), ne ilgiau kaip dvi paras – kad apsisaugotume nuo piktnaudžiavimo (pvz., per daug kodų ar klaidingų bandymų vienam adresui).

- **Teisinis pagrindas:** paslaugos, kurią patys užsisakote, teikimas (BDAR 6 straipsnio 1 dalies b punktas); saugumo įrašams – teisėtas interesas (BDAR 6 straipsnio 1 dalies f punktas).
- **Ar privaloma:** ne. Be el. pašto galite naudotis visomis pamokomis, tik pažanga liks viename įrenginyje.
- **Kiek laiko:** kol turite paskyrą. Ją bet kada galite ištrinti patys puslapyje „Išsaugoti mano pažangą“ – iš paslaugos ji ištrinama iš karto, o iš mūsų šifruotų atsarginių kopijų – kai jos pakeičiamos naujomis, per 30 dienų. Jei paskyra nenaudojama {{legal.inactiveAccountMonths}} mėn., likus 30 dienų įspėsime el. laišku ir tada ją ištrinsime. Jei paprašėte kodo, bet jo neįrašėte, adresą ištriname po vienos dienos. Prisijungimo kodas galioja 10 minučių ir tik vieną kartą. Į techninį žurnalą paslauga įrašo tik savo pačios pranešimus (pvz., kad laiško nepavyko išsiųsti), be IP ir el. pašto adresų; užklausos neįrašomos. Žurnalas saugomas 7 dienas.
- Prisijungimo laiškus siunčianti bendrovė saugo savo pristatymo įrašus (kokiu adresu, kada, ar pristatyta) tiek, kiek nurodyta jos sąlygose.
- Jums siunčiame tik prisijungimo laiškus ir vieną įspėjimą prieš ištrynimą. Jokių naujienlaiškių ar reklamos.
{{/if}}
### {{#if features.progressSync}}4{{else}}3{{/if}}. Spausdinama pažangos kortelė (neprivaloma)

Kai atsispausdinate pažangos kortelę, jos kvadratiniame kode (QR kode) užrašyta, kuriuos pamokų žingsnius atsidarėte, kurias užduotis pažymėjote ir kurias pamokas baigėte. Šie duomenys yra tik jūsų popieriuje ir nuorodoje, kurią kodas atidaro; mums nieko nesiunčiama. Tą pačią nuorodą galite nusiųsti sau mygtuku „Nusiųsti nuorodą sau“: ji keliauja tik ten, kur ją siunčiate (pvz., į jūsų el. paštą), ne mums. Atidarius tokią nuorodą, prieš ką nors pridedant, jūsų pirmiausia paklausiama.
{{#if features.progressSync}}
Jei paspaudžiate „Sukurti žodžius“, kortelėje atsiranda ir trumpas žodžių kodas. Tik tada kartu su šiuo kodu saugome pažymėtas užduotis ir baigtas pamokas (ne žingsnius, kuriuos tik atsidarėte) ir jo sukūrimo dieną, **be jūsų el. pašto adreso, vardo ar kitų duomenų apie jus**. Jis nesusietas su paskyra, todėl ištrynus paskyrą neištrinamas; jis ištrinamas, jei niekas juo nesinaudoja {{legal.inactiveAccountMonths}} mėn.
{{/if}}
## Slapukai

{{#if features.progressSync}}Ši svetainė **slapukų nenaudoja**. Kai esate prisijungę, jūsų naršyklė vietinėje saugykloje laiko prisijungimo raktą. Jis **būtinas**, kad veiktų prisijungimas, kurio patys norite, todėl sutikimo neprašome. Atsijungus arba ištrynus paskyrą, jis pašalinamas. Analitikai ar reklamai nieko nenaudojame.
{{else}}Ši svetainė **slapukų nenaudoja**. Pažanga įsimenama tik jūsų naršyklės vietinėje saugykloje, kaip aprašyta aukščiau.
{{/if}}
## Kas dar mato duomenis

Duomenų neparduodame ir niekam neperduodame reklamos tikslais. Dalį jų mato tik šios bendrovės, nes jos mūsų pavedimu atlieka dalį svetainės darbų:

| Bendrovė | Paslauga | Šalis |
|---|---|---|
| {{legal.hostingProvider.name}} | svetainės{{#if features.progressSync}} ir pažangos paslaugos{{/if}} priegloba | {{legal.hostingProvider.country}} |
{{#if features.progressSync}}| {{legal.emailProvider.name}} | prisijungimo laiškų siuntimas | {{legal.emailProvider.country}} |
{{/if}}
{{#if legal.outsideEEA}}Dalis šių duomenų patenka už Europos ekonominės erdvės (EEE) ribų:

{{#if legal.hostingProvider.outsideEEA}}- {{legal.hostingProvider.name}} ({{legal.hostingProvider.country}}) gauna 1 skyriuje aprašytus serverio žurnalus. Perdavimo apsaugos priemonė: {{legal.hostingProvider.safeguard}}.
{{/if}}{{#if features.progressSync}}{{#if legal.emailProvider.outsideEEA}}- {{legal.emailProvider.name}} ({{legal.emailProvider.country}}) gauna jūsų el. pašto adresą ir prisijungimo kodą, kad išsiųstų laišką. Perdavimo apsaugos priemonė: {{legal.emailProvider.safeguard}}.
{{/if}}{{/if}}{{else}}Duomenų už Europos ekonominės erdvės ribų neperduodame.
{{/if}}

## Jūsų teisės

Turite teisę:

- sužinoti, kokius jūsų duomenis turime, ir gauti jų kopiją;
- prašyti ištaisyti netikslius duomenis;
- prašyti ištrinti duomenis;
- prašyti apriboti duomenų tvarkymą arba nesutikti su juo;
- gauti savo duomenis įprastu kompiuterio skaitomu formatu (perkeliamumas).

Puslapyje „Mano pažanga“ savo duomenis galite atsisiųsti ir ištrinti patys{{#if features.progressSync}} (o paskyrą – puslapyje „Išsaugoti mano pažangą“){{/if}}.{{#unless site.testSite}} Arba parašykite mums el. paštu [{{operator.email}}](mailto:{{operator.email}}). Atsakysime per vieną mėnesį.{{/unless}}

Jei manote, kad jūsų duomenys tvarkomi neteisėtai, galite pateikti skundą priežiūros institucijai: [{{legal.dataProtectionAuthority.name}}]({{legal.dataProtectionAuthority.url}}).

Automatizuotų sprendimų nepriimame ir profiliavimo nevykdome.

## Pakeitimai

Jei šis pranešimas pasikeis, viršuje atnaujinsime datą.
