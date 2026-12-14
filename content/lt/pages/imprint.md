---
title: Rekvizitai
description: Kas valdo šią svetainę ir kaip su mumis susisiekti.
---
{{#if site.testSite}}**Tai bandomoji svetainė.** Ji dar neatverta visiems, todėl duomenys apie tai, kas ją valdo, dar neįrašyti. Jie atsiras čia prieš atveriant svetainę.
{{else}}Šią svetainę valdo:

- **{{operator.name}}**
- Adresas: {{operator.address}}
- El. paštas: [{{operator.email}}](mailto:{{operator.email}})
{{#if operator.companyCode}}- Kodas: {{operator.companyCode}}
{{/if}}{{#if operator.website}}- Interneto svetainė: {{operator.website}}
{{/if}}
{{/if}}
{{site.name}} yra nemokama mokomoji svetainė. Joje nėra reklamų ir nieko neparduodama.

Svetainė sukurta naudojant atvirąjį kodą (MIT licencija). Pamokų tekstai platinami pagal CC BY 4.0 licenciją.
