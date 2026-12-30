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

## Trademarks

This website is not affiliated with or endorsed by any company it mentions. Gmail, Gemini, Chrome, Android, Google Maps and Google Play are trademarks of Google LLC; iPhone, Mac, Safari, App Store and iCloud of Apple Inc.; Copilot, Windows and Edge of the Microsoft group of companies; WhatsApp and Messenger of Meta Platforms, Inc.; ChatGPT of OpenAI; Claude of Anthropic; Viber of Rakuten Viber; Firefox of the Mozilla Foundation; Samsung of Samsung Electronics Co., Ltd. Other product names belong to their owners.

## Licences

The website is built with open-source code under the MIT licence; the lesson texts are released under the CC BY 4.0 licence. Screenshots of other companies' apps are shown for teaching (quotation) and are not covered by these licences.
