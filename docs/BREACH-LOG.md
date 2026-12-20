# Personal data breach log (GDPR Art. 33(5))

Keep every breach here, **also those you don't have to report**. A breach = personal data lost,
changed, disclosed or accessed by someone who shouldn't (e.g. a leaked backup, a wrong email sent,
the server broken into, a stolen admin password).

## When something happens

1. **Contain** it: stop the leak, rotate the leaked keys (SMTP password, admin password), take the backend offline if needed.
2. **Assess** within hours: what data (emails? progress?), how many people, could it harm them?
3. **Report to the authority within 72 hours** of finding out (`legal.dataProtectionAuthority` in `site.config.yaml`), unless it is unlikely to put anyone at risk. Late? Report anyway and say why.
4. **Tell the learners** directly and in plain language if the risk to them is high (Art. 34), e.g. their email addresses were published.
5. **Write it down below**, even if steps 3-4 were not needed, and fix the cause.

What this site holds (see [ROPA.md](ROPA.md)): with saving on, email addresses + "I did it" ticks and finished lessons. No passwords, no names, no payment data.

## Log

| # | Found (date, time) | What happened | Data and people affected | Risk (low / medium / high) and why | Reported to authority? (date, ref, or why not) | Learners told? (date, how, or why not) | What we did / changed |
|---|---|---|---|---|---|---|---|
| 1 | ‹yyyy-mm-dd hh:mm› | ‹…› | ‹…› | ‹…› | ‹…› | ‹…› | ‹…› |
