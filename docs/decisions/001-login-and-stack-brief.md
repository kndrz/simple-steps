# Decision brief

## Question

How should learners log in and where should their progress live in Simple Steps v1 (and which stack carries it)?

## Why it matters

Login is the first real thing a beginner does on the site and it decides what personal data we hold (GDPR scope, processors, breach risk). Architecture work and lesson 2 ("log in to this website") are blocked until it is chosen. A wrong pick either scares beginners away (friction) or creates legal/ops burden.

## Options

- **A: Account required, 6-digit email code (no password), PocketBase self-hosted in EU.** Every lesson after lesson 1 needs login. Stores email + finished steps. Undo cost: medium (remove gate, keep backend).
- **B: No account by default; progress on the device; optional "save progress" with 6-digit email code (PocketBase self-hosted); printable progress card with word code/QR as fallback.** Lessons always open. Lesson 2 teaches logging in as a real skill (using the email just created) and makes progress follow you to another device. Undo cost: low (can make login required later).
- **C: Magic link login (Supabase EU or PocketBase).** Undo cost: medium. Research says links open in wrong browser and get eaten by mail scanners.
- **D: Fully static, no accounts at all, progress only in localStorage + export code.** Undo cost: low, but lesson "log in to this site" can't exist.
Stack in every option: Astro static site, `content/<lang>/` Markdown, self-hosted video, GitHub Pages or a small server. A seat may propose a different backend.

## Requirements

- **Easy start:** show how to create an email address if you have none; with one, show how to log in to *this* website and open every lesson for free.
- **EU law first:** GDPR-proof from day one, ready for Lithuania first, other countries later.
- **Open source and adaptable:** anyone can adapt it to their own language and country.
- **Simple:** very easy to use, with concrete steps.
- **Audience:** people who feel far behind with computers, including some who avoid them entirely.

## Context

Research on similar sites, EU/Lithuanian law, beginner UX and the stack, and honest funding was done before this brief (summarised in `docs/LEGAL-CHECKLIST.md`). Hosting available: one small self-managed server in Lithuania and GitHub; no paid SaaS.

## Constraints

- EU/LT law: GDPR data minimisation, no cookie banner wanted (only strictly necessary cookies), WCAG 2.2 AA.
- Free for learners, no ads/tracking. Open source and fork-friendly: a fork in another country must be able to run it cheaply, ideally without our backend.
- Small team (one maintainer). Ops must be tiny.
