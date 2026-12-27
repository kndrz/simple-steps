---
title: Kas valdo svetainę
description: Kas valdo šią svetainę ir kaip su mumis susisiekti.
---
{{#if site.testSite}}**Tai bandomoji svetainė.** Ji dar neatidaryta visiems, todėl duomenys apie tai, kas ją valdo, dar neįrašyti. Jie atsiras čia prieš atidarant svetainę.
{{else}}Šią svetainę valdo:

- **{{operator.name}}**
- Adresas: {{operator.address}}
- El. paštas: [{{operator.email}}](mailto:{{operator.email}})
{{#if operator.companyCode}}- Įmonės kodas: {{operator.companyCode}}
{{/if}}{{#if operator.website}}- Interneto svetainė: {{operator.website}}
{{/if}}
{{/if}}
„{{site.name}}“ yra nemokama mokomoji svetainė. Joje nėra reklamos ir nieko neparduodama.

Svetainės kodas yra atvirasis (MIT licencija). Pamokų tekstai platinami pagal CC BY 4.0 licenciją.
