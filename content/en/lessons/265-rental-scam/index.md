---
# Safety lesson: a fake flat-to-rent ad - a deposit is asked for before any viewing. Not learner text.
# This is the general version every fork starts from: it names no country, no police site and no currency.
# Why: looking for a flat for a new job or studies, a cheap ad with an owner "abroad" is a common scam; the deposit is
#   lost. Next door: lessons 04 (scams), 162 (selling scam), 175 (picture search).
# Facts (US FTC, "Rental Listing Scams", 2026-06, read 2026-12-27, https://consumer.ftc.gov/articles/rental-listing-scams):
# - scammers copy the photos and descriptions of real listings; the "owner" often claims to be out of the country to
#   avoid showing the place; asks for a fee, deposit or first month's rent before a viewing or a lease;
# - rent a lot cheaper than in the area can be a sign; pressure to decide quickly - walk away;
# - insisting on wire transfers, gift cards or crypto means a scam;
# - search the address with the owner's name: other ads for the same address with a different owner are a scam sign;
# - if you can, look at the property before you sign or pay.
# - Step 1's message is made up; it names no country.
# Pictures: wordless drawings (media/shared/rental/).
id: 265-rental-scam
status: published
translatedFrom: {lang: lt, source: "c003f6453eeb", practice: "dcc63314c9bc"}
countryChecked: [step 2 warning, step 2 tip]
order: 534
group: safe
reviewed: 2026-12-27
title: A cheap flat, and the owner is abroad? Don't pay before you see it
summary: Fake ads copy photos of real flats and ask for a deposit before any viewing. Pay only after you've seen the flat and signed a contract.
minutes: 3
recipe: stay-safe
level: everyday
teaches: [rental-scam]
skills: {rental-scam: Spot a fake flat-to-rent ad}
uses: [spot-scam, picture-search]
platforms: [android, iphone, windows, mac, chromebook]
short:
  - The flat is much cheaper than others, and the owner “works abroad” and can't show it? Those are scam signs.
  - Don't pay a deposit or the first month's rent until you've seen the flat and signed a contract.
  - Search for the ad's photo on the internet. The same photo in another ad means a scam.
  - Already paid? Call your bank right away, then the police.
steps:
  - title: Too good to be true
    kind: read
    text: The flat is lovely and cheap, and the owner replies within minutes. But you can't view it – you're asked to send a deposit, and the keys will come by courier.
    example:
      got:
        from: Laura, flat owner
        text: The flat is yours! I work abroad, so you can't view it. **Send the 400 deposit** and **I'll post you the keys**. Lots of people want it, so **reply today**.
  - title: The flat and the contract first, then the money
    kind: read
    text: A real owner or agent shows you the flat and signs a contract with you. A scammer finds a reason not to, and rushes you.
    compare:
      - text: Asks for a deposit before you've seen the flat
        why: That's what scammers do. The flat may be someone else's, or not exist at all.
        good: false
      - text: Shows you the flat, you sign, then you pay
        why: That's the safe way to rent.
        good: true
    warning: Already sent money? Call your bank right away, then the police. The bank can sometimes still stop the payment.
    tip: You can also report scams on the police website.
  - title: Search for the photo on the internet
    kind: do
    text: Search for the ad's photo (1) on the internet, as in [lesson 175](lesson:175-real-picture). Find the same flat in another ad, with a different owner or in another town (2)? It's a scam.
    image:
      src: media/shared/rental/search.svg
      alt: 'Two phones. 1 – on the left, in the ad, the photo of a room is ringed. On the right, search results. 2 – a result with the same photo and a different place is ringed.'
    tip: Nothing found? That proves nothing yet. See the flat before you pay anyway.
# Facts of one country: a fork rewrites these places (docs/LESSONS.md#country-facts).
country:
  step 2 warning: the police
  step 2 tip: where to report a scam
---
Another sign: the “owner” only takes money by a money transfer service, gift cards or crypto. Can't go yourself? Ask someone you know to view the flat for you.
