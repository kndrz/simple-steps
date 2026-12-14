---
title: Who runs this site
description: Who runs this website and how to contact us.
---
{{#if site.testSite}}**This is a test site.** It is not open to the public yet, so the details of who runs it are not filled in. They will be here before the site opens.
{{else}}This website is run by:

- **{{operator.name}}**
- Address: {{operator.address}}
- Email: [{{operator.email}}](mailto:{{operator.email}})
{{#if operator.companyCode}}- Registration number: {{operator.companyCode}}
{{/if}}{{#if operator.website}}- Website: {{operator.website}}
{{/if}}
{{/if}}
{{site.name}} is a free educational website. It has no ads and sells nothing.

The website is built with open-source code (MIT licence). The lesson texts are released under the CC BY 4.0 licence.
