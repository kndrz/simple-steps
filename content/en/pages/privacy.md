---
title: Privacy notice
description: What data we collect, why, and what your rights are.
---
Last updated: {{legal.lastUpdated}}

## In short

- You can use every lesson **without an account**. We don't need your name, age or phone number. If you type a name, it stays on your device.
- No ads, no tracking, no analytics tools, no embeds from other companies (such as video players or web fonts).
{{#if features.progressSync}}- If you choose to save your progress across devices, we keep only your **email address, the tasks you did (you pressed "Continue") and the lessons you finished**. The steps you only opened stay on your device.
{{else}}- Right now this website does not ask for your email address, and your progress is not sent to us.
{{/if}}- You can see or delete your data at any time.

## Who is responsible for your data

{{#if site.testSite}}**This is a test site.** It is not open to the public yet, so the details of who runs it are not filled in. They will be here before the site opens.
{{else}}Data controller:

- {{operator.name}}
- Address: {{operator.address}}
- Email: [{{operator.email}}](mailto:{{operator.email}})
{{#if operator.companyCode}}- Registration number: {{operator.companyCode}}
{{/if}}
Write to this address with any privacy question.
{{/if}}

## What data we process and why

### 1. When you open the website

Like every website, the server that sends you the pages, run by {{legal.hostingProvider.name}}, receives technical information: your IP address, the time, the page you opened and your browser type (server logs). The website itself does not read or store any of it.

- **Why:** to keep the website running and protect it from attacks.
- **Legal basis:** our legitimate interest in keeping the website secure (GDPR Article 6(1)(f)).
- **How long:** {{#if legal.hostingProvider.logRetentionDays}}no longer than {{legal.hostingProvider.logRetentionDays}} days.{{else}}{{#if legal.hostingProvider.logRetention}}{{legal.hostingProvider.logRetention}}{{#if legal.hostingProvider.privacyUrl}} (see [its privacy notice]({{legal.hostingProvider.privacyUrl}})){{/if}}.{{else}}not stated yet (this is a test site).{{/if}}{{/if}}

### 2. Progress on your device

You don't have to give a name. If you type one, it stays in this device's browser. Your progress is kept there too. You can delete it on the "My progress" page, and the name on the "Who is learning?" page.

This data **stays on your device and is never sent to us**. Anyone who uses the same device and browser can see it.

In detail, the website keeps this in your browser's local storage (*localStorage*):

- the name or picture you picked for each learner on this device (for example "Mum");
- which lesson steps each of them has seen, which they did (with "Continue") and when they finished a lesson;
- {{#if features.lookBack}}how many times a lesson's questions were opened for a quick look back (at most three) and when the last time was{{else}}if this website offered a quick look back before, how many times a lesson's questions were opened for it and when the last time was{{/if}};
- which phone and which computer each of them uses: the one they chose when a lesson asked "Which device do you have?", or the one whose steps they already followed. That way the next lessons don't ask again. Also whether they said at the start questions that they will learn on a phone or on a computer, so a lesson shows those devices first;
- that you closed the card "Keep this lesson open, then come back here." with "Got it".

While the page is open, the website also notes that "Who is learning?" was already answered, whose progress this tab shows and which step to go back to if you left it for another lesson. This is kept in the browser's session storage (*sessionStorage*) and is gone when you close the tab.

- **Why:** so you can continue where you stopped. You ask for this by using the lessons.
- **How to delete it:** on the "My progress" page, or clear this website's data in your browser settings.
{{#if features.progressSync}}
### 3. If you save your progress (optional)

If you choose "Save my progress", we process:

- your **email address**, to send you a 6-digit login code;
- the **tasks you did (with "Continue")** (lesson, step and when you ticked it) and the **lessons you finished** (lesson and date; a lesson is finished when every task in it is ticked, so just reaching its end is not sent; a lesson whose end you reached before we rewrote it counts as finished), so your progress follows you to another device. If you take a tick away, we record that it was taken away and when, so your other devices take it away too. The steps you only opened are never sent: they stay on each device;
- when your account was made and last used, so we can delete accounts nobody uses;
- the login codes we sent you, stored scrambled (as a hash), for at most two days, to stop abuse (for example too many codes or wrong tries for one address).

- **Legal basis:** providing the service you asked for (GDPR Article 6(1)(b)); for security records, our legitimate interest (GDPR Article 6(1)(f)).
- **Is it required:** no. Without an email address you can still use every lesson; your progress just stays on one device.
- **How long:** as long as you keep the account. You can delete it yourself at any time on the "Save my progress" page; it is deleted from the service at once, and from our encrypted backups when they are replaced, within 30 days. If an account is not used for {{legal.inactiveAccountMonths}} months, we warn you by email 30 days before and then delete it. If you ask for a code but never type it, we delete the address after one day. A login code works for 10 minutes and only once. The service's technical log keeps only its own messages (for example, that an email could not be sent), without any IP address or email address, for 7 days; requests are not logged.
- The company that sends the login emails keeps its own delivery record (to which address, when, delivered or not) for as long as its terms say.
- We only send you login emails and the one warning before deletion. No newsletters, no advertising.
{{/if}}
### {{#if features.progressSync}}4{{else}}3{{/if}}. Printable progress card (optional)

When you print your progress card, its square code (QR code) contains which lesson steps you opened, which tasks you ticked and which lessons you finished. It exists only on your paper and in the link it opens; nothing is sent to us. You can send yourself the same link with "Send the link to myself": it goes only where you send it (your email, say), not to us. Opening such a link asks you before it adds anything.
{{#if features.progressSync}}
If you press "Make the words", the card also gets a short word code. Only then do we store, under that code, the tasks you ticked and the lessons you finished (not the steps you only opened), with the day it was made, **without your email address, name or any other data about you**. It is not linked to an account, so deleting your account does not delete it; it is deleted when nobody has used it for {{legal.inactiveAccountMonths}} months.
{{/if}}
## Cookies

{{#if features.progressSync}}This website **uses no cookies**. While you are logged in, your browser keeps a login key in its local storage. It is **strictly necessary** for the login you asked for, so we don't ask for consent. Logging out or deleting your account removes it. We use nothing for analytics or advertising.
{{else}}This website **uses no cookies**. Your progress is remembered only in your browser's local storage, as described above.
{{/if}}
## Who else sees the data

We never sell your data or share it for advertising. Only these companies see some of it, because they run part of the website for us:

| Company | What for | Country |
|---|---|---|
| {{legal.hostingProvider.name}} | hosting the website{{#if features.progressSync}} and the progress service{{/if}} | {{legal.hostingProvider.country}} |
{{#if features.progressSync}}| {{legal.emailProvider.name}} | sending login emails | {{legal.emailProvider.country}} |
{{/if}}
{{#if legal.outsideEEA}}Some of this data leaves the European Economic Area (EEA):

{{#if legal.hostingProvider.outsideEEA}}- {{legal.hostingProvider.name}} ({{legal.hostingProvider.country}}) receives the server logs described in section 1. Safeguard for the transfer: {{legal.hostingProvider.safeguard}}.
{{/if}}{{#if features.progressSync}}{{#if legal.emailProvider.outsideEEA}}- {{legal.emailProvider.name}} ({{legal.emailProvider.country}}) receives your email address and the login code, to send the email. Safeguard for the transfer: {{legal.emailProvider.safeguard}}.
{{/if}}{{/if}}{{else}}We do not transfer data outside the European Economic Area.
{{/if}}

## Your rights

You have the right to:

- know what data we hold about you and get a copy;
- have wrong data corrected;
- have your data deleted;
- restrict or object to the processing;
- receive your data in a common machine-readable format (portability).

On the "My progress" page you can download your data and delete it yourself{{#if features.progressSync}} (and your account on the "Save my progress" page){{/if}}.{{#unless site.testSite}} Or write to us at [{{operator.email}}](mailto:{{operator.email}}). We answer within one month.{{/unless}}

If you think your data is processed unlawfully, you can complain to the supervisory authority: [{{legal.dataProtectionAuthority.name}}]({{legal.dataProtectionAuthority.url}}).

We make no automated decisions and do no profiling.

## Changes

If this notice changes, we update the date at the top.
