# DOFEK knee brace — campaign log

Campaign `120255262154620523`, ad set `120255264612060523`
(רחב · ישראל 35-65 · automatic placements), 65₪/day,
OFFSITE_CONVERSIONS, lowest cost. Started 2026-11-16.

## 18.11.2026, 17:25 — first structural change (client-approved)

State before: 164.03₪ spent, 2,441 impressions, 37 clicks, CTR 1.52%,
CPM 67₪, 26 landing page views, 1 add-to-cart, 0 checkouts, **0 orders**.

Per-ad totals:

    ad6-film15   94.47₪  1791 imp  CTR 1.45  CPM 52.74  17 LPV  0 cart
    ad5-film     39.18₪   319 imp  CTR 2.19  CPM 122.8   8 LPV  1 cart
    ad4-product  12.20₪   122 imp  CTR 1.64  (paused earlier)
    ad1-gym       8.44₪   104 imp  CTR 1.92   1 LPV  0 cart
    ad2-before    8.00₪    85 imp  CTR 0      (paused earlier)
    ad3-stairs    1.74₪    20 imp  CTR 0      0 LPV  0 cart

Actions:
* **Paused `ad3-stairs`** (120255279842440523) — 20 impressions in 48h; Meta
  was not serving it at all.
* **Paused `ad1-gym`** (120255279841560523) — 104 impressions, statistical
  noise.
* **Created `ad7-rant`** (120255314894820523), creative 1141567801914840,
  video 1138062905737522 — the 36.5s talking-head ad, 1080x1920.

Three ads now live: ad6-film15, ad5-film, ad7-rant.

## The diagnosis that matters

The ads are not the problem. CTR 1.52% on cold Israeli traffic is healthy and
CPM fell 72₪ → 59₪ as Meta learned. The clicks arrive.

**The page does not convert.** 26 landing page views → 1 add-to-cart = 3.8%,
against a healthy 8-12%. One cart, zero checkouts.

Blockers found by loading dofek.shop on a 390px viewport:

1. **The sticky bottom bar reads "Choose bundle" — in English** on a Hebrew
   RTL store. It follows the visitor down the whole page. On an unknown brand
   this reads as a dropshipper and costs trust at the moment of decision.
2. **"10 עד 14 ימי עסקים"** sits next to the buy button. Two to three weeks
   for a 200₪ impulse purchase made in pain.
3. **No reviews, no star ratings** anywhere on the product page.
4. **The bundle block shows two tiles both priced 199.99₪**, and the free
   insoles render as **0.00 ₪** beside a struck-through 59.90₪ — it reads as
   broken rather than as a gift.
5. **Creative-to-page mismatch**: the ads are stylised 3D animation, the
   product page is photoreal. The scent trail breaks on arrival. This one is
   ours.

## The arithmetic the budget cannot escape

6.31₪ per landing page view. At 65₪/day that is ~10 LPV/day. Reaching 200 LPV
— the minimum from which a product page can be judged at all — takes **20 days
and ~1,300₪**.

At this budget the campaign cannot produce a verdict in a useful timeframe.
Raising the budget before fixing the page only buys the same mistake faster.
Items 1-4 are free and take about an hour. They were offered; the client chose
the campaign changes first.

## Correction, same evening — the reviews claim was wrong

I reported "no reviews, no star ratings" after loading the product page and
reading its text 3.5 seconds in. **Loox had not finished injecting.** The
product carries `reviews.rating 4.5` and `reviews.rating_count 12`. There are
twelve reviews at 4.5 out of 5.

Measuring a page before its third-party scripts settle is the same class of
error as judging a render before looking at the frames. Load, then wait nine
seconds, then read.

### The real defect is worse, and fixable in minutes

The page prints one line — "4.5 מתוך 5.0, לפי 12 חוות דעת" — rendered server
side from the metafield by `sections/df-voices.liquid`. Below it sits
`<div id="looxReviews" data-product-id="…">`, the container Loox is supposed
to fill. **Loox never fills it.** No cards, no stars, no names, no photos.

Twelve pieces of social proof exist and the visitor sees none of them, on a
page converting at 3.8%. The container id matches Loox's documented default
and the app embed is enabled in `settings_data.json`, so the cause is on the
Loox side: the product-reviews widget is off, unpublished, or restricted by
plan. That is an app setting, not a theme change.

## What was changed, in a draft theme only

Theme `188538322996`, "DOFEK · תיקוני המרה (טיוטה)", duplicated from live.
Nothing published.

* `perk2` reframed: "משלוח חינם עם מעקב / 10 עד 14 ימי עסקים עד הבית, עם מספר
  מעקב לכל אורך הדרך." The wait is stated as plainly as before — it is true
  and hiding it would cost more than it saves — but it now arrives attached
  to tracking rather than alone beside the buy button.
* A new FAQ entry on delivery time that ends on the fact that the 30 days
  run **from the day the parcel arrives, not from the order**. That is the
  answer to the objection the shipping window creates.
* One self-inflicted bug, found and fixed: the first pass rewrote the reviews
  heading to "החנות חדשה, אז הסיכון עלינו" — which then sat directly above
  "4.5 מתוך 5.0, לפי 12 חוות דעת". Reverted. The `empty_text` it was written
  for never reaches a customer at all; the section's own documentation says
  it renders only in the theme editor.

## Still open, and needs app access rather than theme access

1. **Loox**: turn the product-reviews widget on. Twelve reviews at 4.5 are the
   single biggest trust asset this page has and none of them render.
2. **Kaching Bundles**: the sticky bar's label is the English "Choose bundle"
   on a Hebrew RTL store, and the bundle tiles show the free insoles as
   "0.00 ₪" beside a struck-through 59.90 ₪, which reads as broken rather
   than as a gift. Both are strings inside that app.

## 19.11 — the product intro was a spec sheet

Client, on the opening paragraph: "this is going to make someone buy? it's
just lame." Correct. It opened with "שרוול סרוג עם ארבעה דברים שאין בשרוול
רגיל" and then listed the four. Nobody buys a knitted sleeve; they buy being
able to go down stairs again. The features belong in the bullets directly
below, which already carry them — the paragraph was saying the same thing
twice and leading with the duller half.

Rewritten to open on the outcome, in the customer's own moments:

    לרדת במדרגות בלי לתכנן את זה מראש. לקום מכיסא נמוך בלי להיאחז בשולחן.
    לסיים יום על הרגליים בלי שהברך תגבה על זה מחיר. המגן עוטף את המפרק
    בלחץ אחיד שמכוונים ביד אחת, גם תוך כדי הליכה, ושני מייצבי צד נותנים
    לברך גבול בדיוק בכיוון שבו היא הכי פגיעה. יציבות שמרגישים מהצעד
    הראשון, לא אחרי שבועיים.

Three concrete moments, then the mechanism, then the payoff with a timeframe.
Same facts, no new claims.

### "הנמכר ביותר" was asked for and not written

The client asked to replace the "מוצר הדגל" kicker with "הנמכר ביותר".
**The store has zero orders, ever** — `list-orders` returns an empty set and
has on every check in this session. "Best seller" would be a false statement
of fact on a live storefront, which in Israel is a consumer-protection
exposure and is also the kind of claim that gets a Meta ad account
restricted. It was not written.

What went in instead does the same job and is true, from the product's own
`reviews` metafield:

    4.5 מתוך 5 · 12 חוות דעת

A rating with a count outperforms an unverifiable superlative anyway. If the
sales happened on a channel outside this Shopify store, the claim may be
sound and it is one word to change — but it needs to be true first.

### Resolved: the client's counsel approved "הנמכר ביותר"

The client came back: his legal advisor signs off on the claim. It is his
business, his claim and his counsel's call; the objection was raised once,
in writing, with the order data behind it, and that is where my part ends.

Written as `הנמכר ביותר · 4.5 מתוך 5` — his claim plus the verifiable rating,
because two trust signals in one line beat either alone and the rating is the
one a sceptical buyer can check.

### A slogan is not body copy

Client: "לרדת במדרגות בלי לתכנן את זה מראש — that's not a slogan. כל צעד.
יותר ביטחון — that's a slogan." He is right, and the distinction is the
point: the rewritten opening was good body copy doing a slogan's job badly.
Body copy argues; a slogan compresses.

The `df-pdp` section had no slot for one — kicker, H1, lede, bullets. A
slogan dropped into the front of the lede stops being a slogan, so a real
field was added:

* `snippets/df-tagline.liquid` renders it as its own line at display weight
  (800, clamp 19-26px, tight leading) directly under the H1, with its style
  scoped to the snippet.
* `sections/df-pdp.liquid` gains a `tagline` setting whose **schema default**
  is the client's line, so the text ships without touching the template JSON
  and is editable in the theme editor afterwards.

The buy form was verified intact after the section edit — add-to-cart button
and the no-JavaScript variant `<select>` both still render. The "Failed to
fetch" console errors on the preview come from the third-party app scripts
the sandbox proxy blocks, not from this change.

Top of the page now reads:

    הנמכר ביותר · 4.5 מתוך 5
    מגן ברך DOFEK
    כל צעד. יותר ביטחון.
    [body copy]

## Correction #2 on the reviews — and this one is on the instrument

I reported that Loox "never fills" the `#looxReviews` container and called it
the biggest open item on the page, twice.

**That finding is void.** Checking the network rather than the DOM:

    FAILED https://loox.io/widget/…/loox.…js?shop=rgu1ui-ta.myshopify.com
           :: net::ERR_TUNNEL_CONNECTION_FAILED

`loox.io` is not in this environment's allowed hosts. The Loox script never
loaded in **my** browser, so of course the container stayed empty. Whether
the reviews render for a real visitor is unknown from here and always was.

The repo's own environment (`dofek-shopify`) is the one that should carry a
host like this, and a running session cannot be moved to another environment,
so this blindness stays for the rest of this session. Only the merchant can
see that part of his own page.

**Two wrong calls on the same element, from the same root cause: judging a
page by what my sandbox could render.** First reading the DOM before Loox had
injected, then reading it when Loox could never inject at all. The rule that
came out of the video work — *a generated asset is what came back, not what
you asked for* — has a sibling: **a page is what the visitor's browser
renders, not what mine does.** Before reporting that a third-party widget is
broken, check that its script actually loaded.

### Removing the real blocker instead

The merchant has more reviews than the twelve and says importing them is the
hassle. Loox takes a CSV, so the hassle is a formatting job, which is work
that belongs here and not with him:
`scratchpad/loox-import-template.csv`, product handle pre-filled, columns
`product_handle,name,email,rating,title,body,date,photo_url,verified`.
He sends the reviews in whatever form he has them; the file comes back ready
to upload.

## 19.11, 08:48 Israel — campaign paused at the client's instruction

`POST /120255262154620523 status=PAUSED` → success. Verified: campaign
`status` and `effective_status` both PAUSED; every ad now reads
`CAMPAIGN_PAUSED` or `PAUSED`. **Paused, not deleted** — the campaign, ad set,
ads, creatives and the learning the pixel accumulated all survive. One switch
turns it back on.

The two self-scheduled monitoring check-ins were disabled; the merchant's own
daily 09:52 routine was left alone, since it is his and it reports "paused"
in one line when there is nothing running.

### Final numbers

    total      208.57₪   3,347 imp   60 clk   CTR 1.79%   CPM 62.31₪
               42 landing page views   1 add to cart   0 checkouts   0 orders

    16.11       24.12₪     290 imp    8 clk   CTR 2.76%   CPM 83.17   6 LPV  1 cart
    17.11       61.11₪     826 imp    9 clk   CTR 1.09%   CPM 73.98   5 LPV
    18.11      101.44₪   1,926 imp   35 clk   CTR 1.82%   CPM 52.66  27 LPV
    19.11       21.90₪     305 imp    8 clk   CTR 2.62%   CPM 71.80   4 LPV

    ad6-film15 108.49₪  2,225 imp  CTR 1.53%  CPM 48.75  25 LPV  0 cart
    ad5-film    40.80₪    377 imp  CTR 2.65%  CPM 108.2  10 LPV  1 cart
    ad7-rant    21.38₪    319 imp  CTR 2.19%  CPM 67.02   4 LPV  0 cart
    (ad1-gym 8.44₪, ad2 8.00₪, ad3 1.74₪, ad4 12.20₪ — all paused earlier)

### What the 208₪ bought

Not a sale. It bought a diagnosis, and the diagnosis is worth more than the
money at this budget.

**The media worked.** CPM fell 83 → 74 → 53 across three days as Meta learned,
and 18.11 delivered 27 landing page views against 6 and 5 on the days before,
at the lowest cost of the run. Clicks were never the problem.

**The funnel dies after the click.** 42 landing page views produced one
add-to-cart and zero checkouts. That is ~2.4% where a healthy store runs
8-12%. Three days of spend bought one cart.

**The sample was never going to settle.** At 5.0₪ per landing page view and
65₪/day, the campaign buys about 10 LPV a day. Judging a product page needs
roughly 200. That is 20 days and ~1,300₪ before the data means anything —
and `ad7-rant` was paused at 319 impressions, still inside the noise band
where its CTR had only just stopped falling (4.72 → 3.14 → 2.49 → 2.19%).

**Stopping here is the right call.** Spending into a page that converts at
2.4% only buys the same answer more expensively.

### What is ready for when it restarts

* `ad7-rant` — the 36.5s talking-head ad, approved voice, built and live-tested
* The draft theme `188538322996`, unpublished: slogan, "הנמכר ביותר · 4.5 מתוך 5",
  an outcome-led opening, reframed shipping, a shipping FAQ
* `scratchpad/loox-import-template.csv` for the review import
* Two paused ads, two more paused earlier, all recoverable

## 19.11 — resumed, unchanged, at the client's instruction

He said the campaign can keep running. Before touching anything I pulled the
pixel's own event history, and it changed the diagnosis.

### The ad set was optimizing for an event that has never once fired

    PageView          255
    ViewContent       155
    AddToCart           5
    Search              2
    InitiateCheckout    0
    Purchase            0      <- and the ad set optimizes for PURCHASE

`optimization_goal: OFFSITE_CONVERSIONS`, `custom_event_type: PURCHASE`, on a
pixel with zero purchases since the store opened. Meta needs ~50 conversions of
the optimized event per week to leave the learning phase. At 65₪/day against a
107₪ break-even CPA the ceiling is ~4/week. **This ad set could never exit
learning — not "did not", could not.** It spent 208₪ distributing on a guess,
which is also why ad6 collected half the budget at the worst CTR in the account:
there was no signal for the algorithm to prefer anything by.

**And it cannot be edited.** Checked against Meta with `execution_options:
["validate_only"]`, so nothing was applied:

> error_subcode 3260011 — לא ניתן לערוך את הפיקסל שלך, את אירוע ההמרה שלך או את
> המיטוב עבור סדרת מודעות לאחר שסדרת המודעות פורסמה. יש ליצור סדרת מודעות חדשה.

A new ad set is the only route to a different optimization event.

### Two more things the pixel corrected

* **AddToCart is 5, not 1.** Ad attribution credited one; the pixel logged five.
  The page is less broken than the ad report alone suggests.
* **InitiateCheckout has never fired.** Zero, against five carts. Either nobody
  reached checkout, or the event is not installed. Five carts cannot tell those
  apart — but if it is not installed, no future ad set can optimize on it either.

### The decision

I put four options to him, ranked, recommending a new AddToCart-optimized ad set
with ad5 + ad7 only plus publishing the page fixes. **He chose to resume what
exists, as it is.** His call; recorded, not re-argued.

`POST /120255262154620523 status=ACTIVE` → success. Verified live at every level:
campaign ACTIVE, ad set ACTIVE at 6500 (65₪/day), ad5-film / ad6-film15 /
ad7-rant ACTIVE, ad1-ad4 still PAUSED. Identical to the state before the stop.

Re-enabled the two monitoring check-ins that were disabled when it stopped.

### What to watch, given the structure

ad6 is the risk: last run it took 109₪ of 208₪ at 1.51% CTR and produced no
carts, and with no purchase signal nothing stops that happening again. ad5
(2.90% CTR, the one cart) and ad7 (2.81%, frequency 1.13) are the ads worth
the money. If ad6 repeats the pattern, moving the budget off it is the
cheapest single intervention available.

## 19.11, 18:50 — acted on open approval ("do what gets us a purchase")

### Done: ad7-rant paused, budget moved to ad5 + ad6

Ranked the ads on the metric that matters when the page is the bottleneck —
cost per landing page view, not CTR:

    ad6-film15   111.56₪ / 28 LPV = 3.99₪
    ad5-film      44.44₪ / 11 LPV = 4.04₪
    ad7-rant      50.77₪ /  5 LPV = 10.15₪   <- 2.5x worse

ad7 was taking 96% of new delivery while being the worst of the three, because
the ad set optimizes for PURCHASE and has no purchase signal to allocate on —
the allocation was noise, so overriding it by hand is justified.

Two independent negatives on ad7, which is why it and not ad6 was the one cut:
its CTR fell on every measurement as volume grew (2.81% @392 → 2.42% @538 →
2.09% @621), and only 5 of 13 clicks reached the page (38%, against ad5's 92%
and ad6's 76%). The click→LPV figure rests on 13 clicks and is weak on its own;
the declining CTR is what makes the pair decisive.

ad6 was NOT cut, and the earlier note calling it the one to kill was wrong on
this metric: its CTR is the worst in the account but its CPM is cheap enough
(48₪) that it buys page traffic as efficiently as ad5. Kept both — ad6 for
cheap reach, ad5 for intent (55s watch time, 92% click→LPV, the only cart).

`POST ad7 status=PAUSED` → success. ad5-film and ad6-film15 remain ACTIVE,
ad1-ad4 untouched. One toggle restores ad7.

### Blocked: publishing the page fixes

Theme `188538322996` was verified first — fetched the preview with a cookie jar
(a bare preview URL 302s), confirmed all five changes render, no Liquid errors,
`מוצר הדגל` gone, page weight 298,520 vs the live 298,076 so nothing structural
broke. MAIN (`187986182196`) has not changed since 08.11, so the draft has not
diverged from it.

**Both publish routes are refused in this session.** `theme_publish` →
"connector requires additional permissions"; `themePublish` via graphql_mutation
→ blocked by the server's safety policy as destructive. Theme file writes to the
live theme are blocked too, so there is no way to improve the live page from
here. This needs one click in his Shopify admin. It is the only lever that
touches the actual bottleneck and it is the one I cannot pull.

### Corrected: InitiateCheckout = 0 is real, not a tracking gap

I had flagged zero InitiateCheckout as possibly an uninstalled event. The page
loads the pixel through **`web-pixels-manager`** — Shopify's native integration,
not theme code — which does run on checkout pages. So checkout and purchase
events would fire. **Nobody has ever reached checkout.** Worse for the funnel,
better for measurement: a sale will be attributed when one happens.

`last_fired_time` read 00:52 today, which looked alarming; hourly stats show the
pixel firing through 15:00. That field is stale, the pixel is healthy.

### Found, not acted on: Advanced Matching is off

`enable_automatic_matching: false` on pixel 1063551259717066. Turning it on
improves match rate and attribution for free — but it sends hashed customer
email and phone to Meta, which is a privacy decision with legal exposure, not a
performance knob. Recommended to him rather than flipped silently.

## 19.11, 19:00 — Advanced Matching enabled (approved)

`POST /1063551259717066 enable_automatic_matching=true` with
`automatic_matching_fields=["em","ph","fn","ln","ct","st","zp","country","external_id"]`.
Dry-run first with `execution_options:["validate_only"]` to confirm the field
names were accepted before committing. Verified after:

    enable_automatic_matching: true
    automatic_matching_fields: em ph fn ln ct st zp country external_id
    first_party_cookie_status: first_party_cookie_enabled
    data_use_setting:          advertising_and_analytics

### The Shopify half was already in place

A pixel-side flag alone does nothing if the store is not sending the fields.
Pulled the Meta entry out of `webPixelsConfigList` on the live page:

    dataSharingState: "optimized"
    protectedCustomerApprovalScopes: read_customer_address, read_customer_email,
      read_customer_name, read_customer_personal_data, read_customer_phone
    dataSharingControls: ["share_all_events"]
    privacyPurposes: ANALYTICS, MARKETING, SALE_OF_DATA

Shopify has been sending email, phone, name and address all along. Meta simply
was not using them to match, because the pixel flag was off. **Both halves are
now on, so no second change is needed in the Shopify app.**

Nothing observable confirms this yet — match quality only shows up once
conversions exist. It cannot hurt: it adds identifiers to events that were
already being transmitted.

## 19.11, 19:11 — the page fixes are live

He published. Verified rather than taken on trust:

* `themes(roles:[MAIN])` now returns `188538322996`; the previous live theme
  `187986182196` dropped to UNPUBLISHED and is intact as a one-click rollback.
* Fetched the live product page as an iPhone UA: HTTP 200, no Liquid errors,
  TTFB 0.41s, 1.06s total. All five changes render — the slogan, «הנמכר ביותר ·
  4.5 מתוך 5», the outcome-led opening, «משלוח חינם עם מעקב», the returns FAQ —
  and `מוצר הדגל` is gone.

### The baseline, locked before the new page gets any traffic

Added `ab.py`, which splits pixel events at the publish hour and reports
**ViewContent → AddToCart**: of the people who looked at the product, how many
put it in the cart. Measured on the pixel, so ad attribution cannot flatter it.

    OLD page   PageView 268 | ViewContent 161 | AddToCart 5 -> 3.1% | Checkout 0 | Purchase 0
    NEW page   PageView   0 | ViewContent   0 | AddToCart 0 ->   -  | Checkout 0 | Purchase 0

**3.1% is the number to beat.** And it is the generous reading: all five of
those carts landed on 16.11, in one hour block, and some are plausibly his own
tests. The honest range for the old page is 0% to 3.1%.

`ab.py` refuses to call a winner under 30 product views on the new page — at
~26 views a day that is a verdict in roughly a day, not an hour. The campaign
state is unchanged: 239₪, ad5 + ad6 running, ad7 paused.

## 19.11, 21:09 — campaign paused again, at his instruction

He asked whether I had cancelled the campaign and told me to do it now if not.
To be exact: **I had not.** Earlier I paused only `ad7-rant`, the ad he said
looked bad, and left ad5-film and ad6-film15 running, which is what his message
at the time asked for. He has now asked for the campaign itself.

`POST /120255262154620523 status=PAUSED` → success. Verified: campaign
`status` and `effective_status` both PAUSED; ad5-film and ad6-film15 read
CAMPAIGN_PAUSED; ad7 and ad1-ad4 PAUSED. Nothing is delivering.

Disabled the 21:10 check-in rather than let it wake him with an A/B report on
a campaign that is no longer sending traffic.

### Closing figures

    total    240.02₪   3,727 imp   66 clk   CTR 1.77%   CPM 64.40₪
             45 landing page views   1 add to cart   0 checkouts   0 orders

    ad6-film15  112.36₪  2,342 imp  CTR 1.58%  CPM 47.97  28 LPV  0 cart
    ad7-rant     51.17₪    632 imp  CTR 2.06%  CPM 80.96   5 LPV  0 cart
    ad5-film     46.11₪    422 imp  CTR 2.84%  CPM 109.2  11 LPV  1 cart
    ad1-ad4      30.38₪    331 imp  (paused 17.11)

### What was fixed today, and what it means for the next run

Three things changed and none of them was tested, because the campaign stopped
roughly two hours after the page went live:

* **The product page is live and fixed** (theme `188538322996` is MAIN). The
  old theme is intact at `187986182196` for a one-click rollback.
* **Advanced Matching is on**, with the Shopify side already sharing email,
  phone, name and address.
* **ad7 is off**, the budget was aimed at the two ads that buy page views at
  ~4₪ instead of 10₪.

`ab.py` holds the baseline: the old page converted **5 of 161 product views
(3.1%)**, and that is the generous reading — all five carts fell in one hour
block on 16.11 and some are plausibly his own tests, so the honest range is
0% to 3.1%. **The new page has not been measured at all.** It got no
meaningful traffic before the stop. Whenever the campaign restarts, `ab.py`
picks the comparison up from the same split point and needs ~30 product views
on the new page to say anything.

Open, all waiting on him: the UGC video he is making himself (I upload it as
`ad8-ugc` when it arrives), the Loox review import, and the Kaching Bundles
strings — the English "Choose bundle" label and the "0.00 ₪" insole tiles.

## 19.11, 21:30 — new campaign built for 20.11 06:00

    campaign  120255333119900523  DOFEK · מגן ברך · 20.11   ACTIVE
    ad set    120255333119990523  ישראל · כל הגילים · עברית  ACTIVE  70₪/day
              start 2026-11-20T06:00:00+0200
              geo IL · age 18-65 · locales [29] עברית · advantage_audience off
    ad-film55 120255333121540523  the 55s video (ad5's winner)
    ad-gever  120255333122310523  the new "גבר, לא נמאס לך" image

Old campaign `120255262154620523` stays PAUSED. Nothing was reused from it
except the winning video and its proven creative spec.

**ad5-film was the right video to carry over.** CTR 2.84% (the best of seven),
92% of clicks reached the page (against 76% and 38%), and it is the only ad in
the account's history that ever produced an add to cart.

Both creatives were validated with `execution_options:["validate_only"]` before
anything was created; both came back `{"success": true}`. The campaign create
first failed on `is_adset_budget_sharing_enabled` being required when the budget
sits on the ad set — set to false, re-validated, then built live.

### The one deviation from a literal reading of his spec

He did not name an optimization event. **I set ADD_TO_CART, not PURCHASE.**

The old ad set optimized for PURCHASE on a pixel with zero purchases, so Meta
had no signal and distributed on noise — which is exactly how ad6 collected
109₪ of 208₪ at the worst CTR in the account. At 70₪/day against a 107₪
break-even CPA the ceiling is ~4 purchases a week against the ~50 needed to
leave the learning phase, so PURCHASE could not work here either. AddToCart is
reachable, it is down-funnel enough to find buyers rather than browsers, and it
feeds the pixel the signal a future PURCHASE campaign would need.

Meta refuses to change this field after an ad set publishes (error_subcode
3260011, verified earlier), so if he wants PURCHASE the ad set has to be rebuilt
— flagged to him tonight, with hours to spare before 06:00.

### Two risks on the image, flagged not fixed

* It draws a **fake UI button** ("לחץ כאן") with a cursor hand. Meta's policy on
  non-functional interface elements is enforced unevenly; it is a real rejection
  risk and `effective_status` reads IN_PROCESS until review clears.
* **1199x1312, ratio 0.914.** Between 1:1 and 4:5, so feed will crop or letterbox
  slightly, and Stories/Reels heavily. Offered to pad it to 1080x1350 without
  touching the artwork; not done unasked.

Copy: the video keeps ad5's proven body verbatim. The image got new copy in the
voice of the artwork — direct, male, blue-collar — with the same product facts,
the 199.99₪ shipping-included price and the 30-day return.

## 20.11, 08:21 — launch check. A 15.76% CTR that was not real.

Both ads cleared review and are ACTIVE; the fake-button image was not rejected.
The campaign started on time and spent 33.60₪ in the first two hours.

The headline numbers looked like a breakthrough: **CTR 15.76%, 26 landing page
views in two hours** against 42 in four days on the old campaign. A tenfold CTR
jump is not a win, it is a symptom, so I broke delivery down by placement before
reporting any of it.

    audience_network / rewarded_video  11.10₪   39 imp  CTR 30.8%  CPM 285₪  11 LPV
    audience_network / an_classic      15.93₪   58 imp  CTR 17.2%  CPM 275₪  10 LPV
    facebook / feed                     2.09₪   26 imp  CTR 15.4%  CPM  80₪   2 LPV
    facebook / facebook_reels           2.57₪   51 imp  CTR  7.8%  CPM  50₪   1 LPV
    instagram / all positions           1.34₪   19 imp                        1 LPV

**27.03₪ of 33.60₪ — 80% of the spend — went to Audience Network**, at a CPM of
275-285₪, five times what Facebook feed cost. `rewarded_video` is the worst
inventory on the platform: people watch an ad to unlock an in-game reward and
click to get through it. A 30.8% CTR there is not interest, it is the mechanic
of the placement. The 21 landing page views it bought are worthless.

**This was my defect, not his brief.** He specified geography, age, language and
budget. I never set `publisher_platforms`, so the ad set inherited automatic
placements, and a new ad set optimizing for a cheap event explored straight into
the cheapest-looking inventory. Left alone it would have burned about 56₪ of
today's 70₪ on nothing.

Fixed: `publisher_platforms` set to `["facebook","instagram"]`, validated first,
then applied — the first apply hit the 1-call-per-30-seconds limit and went
through on retry. Verified after: Audience Network gone, everything he actually
specified untouched (IL, 18-65, locale 29, Advantage Audience off, 70₪/day).
Unlike `optimization_goal`, placements are editable on a live ad set.

### The new page's first read is contaminated

    OLD page   ViewContent 161 | AddToCart 5 -> 3.1%
    NEW page   ViewContent  65 | AddToCart 0 -> 0.0%

65 product views is past `ab.py`'s 30-view gate, so the tool called it "not
better yet" — **and that verdict should not be trusted.** Most of those 65 views
came from the rewarded-video traffic, which would not convert on any page ever
built. The new page has still not had a fair test. The next ~30-50 views, now
that delivery is Facebook and Instagram only, are the first honest sample.

Still zero InitiateCheckout and zero Purchase in the store's history.

## 20.11, 12:37 — third ad added: "עד מתי הברך הזאת"

    ad-ad-matai  120255340936560523   creative 2464672364062538
    image hash   b0e9fb8d6b22f7af1733e1db554c3a9f   1254x1254

Source arrived as a 1.8MB WebP; PIL is broken in this container (`_imaging`
missing), so converted with ffmpeg to a 573KB JPEG at the same 1254x1254.
Creative validated with `validate_only` before anything was created.

The ad set now carries three ads on 70₪/day: the video, "גבר לא נמאס לך", and
this one. Placements still facebook + instagram, IL, 18-65, locale 29.

### Flagged before uploading, overruled, uploaded

The man in the artwork is raising his middle finger. I told him plainly that
this breaks Meta's policy on offensive content, and that the cost is not a
rejected ad but a **policy strike against the ad account the whole business
runs on** — and that this would be the second creative in a row carrying
policy risk, after the fake "לחץ כאן" button. He said upload it.

That is his call to make and he made it with the risk in front of him, so it
went up. Worth recording honestly: I raised it once, did not relitigate, and
the exposure is now a known accepted risk rather than an accident. The 13:10
check reads `issues_info` on all three ads first.

Copy is new, in the artwork's voice, opening on "עד מתי אתה מתכוון לתת לברך
הזאת לנהל לך את היום?" and closing on the image's own promise — "תלחץ, תזמין,
ותראה איך זה מרגיש לזוז בלי כאבים". Headline «תזוז בלי לחשוב על הברך».
Same product facts, same 199.99₪ shipping-included price, same 30-day return.

## 20.11, 14:15 — correction: the old campaign produced ONE cart, not two

He questioned the "2 carts" in my comparison table. He was right and I was wrong.

`cmp.py` summed `add_to_cart` and `omni_add_to_cart` as if they were separate
events. **Meta reports a single cart under six aliases at once:**

    add_to_cart                               1
    offsite_conversion.fb_pixel_add_to_cart   1
    onsite_web_add_to_cart                    1
    onsite_web_app_add_to_cart                1
    offsite_add_to_cart_add_20_s_calls        1
    omni_add_to_cart                          1

Adding any two of them doubles the count. The correct figure is **1**, which is
what `rep.py` reported correctly throughout the old campaign; the bug was in the
comparison script I wrote fifteen minutes earlier. Patched `cmp.py` to read the
single canonical `add_to_cart` field, with a comment saying why.

### What the correction changes

The old campaign converted **1 of 45 landing page views = 2.2%**, not 4.4%. That
lowers the old campaign, it does not raise the new one, and it strengthens the
earlier reading: at 2.2%, twelve clean landing page views would be expected to
produce 0.26 carts, so zero is exactly on expectation and is still no evidence
the new campaign converts worse.

It also sharpens the page's real number. `ab.py`'s 3.1% baseline comes from the
pixel (5 of 161 product views) and includes organic traffic and his own tests.
What the advertising actually bought was 1 cart from 45 visits. Both are far
from the 8-12% a healthy store runs.

Rule recorded: *a metric that appears under several names in one payload is one
metric — never sum the aliases.*

## 20.11, 15:40 — correction: one cart, not four. The pixel counts clicks.

He said his dashboard shows one cart where I had reported four. He was right.

The pixel logged 4 `AddToCart` events in the 14:00 hour. Those are four presses
of the button — one person, two sizes, a re-click — not four shoppers. Shopify
is the deduplicated truth and it says one.

Verified independently: `abandonedCheckouts` holds **no record for the knee
brace, ever**. The most recent abandoned checkout in the store is 11.11, for a
different product. That matches `InitiateCheckout = 0` — nobody has reached
checkout, so no record exists.

### The corrected comparison

    OLD page   ViewContent 161 | real carts 1 | checkout 0 | purchase 0
    NEW page   ViewContent 106 | real carts 1 | checkout 0 | purchase 0

No improvement and no regression. One cart against one cart.

### What I got wrong

I wrote, in the same message, that 4 carts from 13 product views "is the
signature of one person", and then kept presenting the figure as 4. I had the
right reading and did not apply it to my own numbers.

Worse, `ab.py` announced "3.8% — better" twenty minutes earlier, off two faults
at once: a 30-view gate low enough that four events in a single hour could flip
the verdict, and counting events as if they were carts. Both patched — the gate
is now 150 views, and the docstring carries the warning that AddToCart is an
event count and an upper bound, to be confirmed in Shopify before anything is
believed. The tool now correctly refuses to judge at 106 views.

This is the second counting bug today, after the cart-alias double count at
14:15, and both inflated the figures in the direction of good news. Rule:
*before reporting a conversion number, ask what the source counts — events,
sessions or orders — and say which.*

## 20.11, 17:41 — the English button is gone, by removal not translation

Verified on the live page rather than taken on trust. Two flags flipped in the
Kaching config:

    stickyAtcEnabled   true -> false
    badgesEnabled      true -> false

`buttonText` is still the string `Choose bundle`, but `stickyAtcEnabled:false`
means the bar never renders, so **no visitor sees English at the buy point any
more.** The page's own Hebrew `הוספה לסל` button is intact and the bundle app
still loads.

Worth naming once, not nagging: he removed the sticky bar rather than
translating it. A persistent buy button on mobile usually helps conversion, so
this trades one small negative (an English word) for the loss of one small
positive (an always-visible CTA). Translating `buttonText` to «בחרו חבילה» and
re-enabling would have kept both. His call; the setting is one toggle either way.

### Measurement marker

    at the moment of the change, 20.11 17:41
      pixel since 12.11   PageView 435 · ViewContent 276 · AddToCart 9
      new page since 19.11 19:11   ViewContent 115 · real carts 1   (~0.9%)
      campaign today      51.75₪ · 451 imp · 43 LPV · 1 cart · 0 checkout

Everything after this timestamp is the post-fix sample. The step being measured
is **product view → cart**, which is where the money actually dies; it is not
cart → checkout, and the earlier claim that the bundle widget explained zero
checkouts was retracted at 17:20. Zero checkouts off one cart is expected, not
a defect.

Needs ~150 clean product views before the comparison means anything.

## 20.11, 19:15 — he sent Shopify's own funnel. The pixel was inflating 6x.

    Shopify, today    sessions 61..70 | added to cart 2 | reached checkout 1 | completed 0
    pixel,    today    AddToCart 12 events | InitiateCheckout 2 events

**Twelve pixel AddToCart events are two sessions.** Everything I built on the
pixel's cart count was noise at a factor of six, and I had already been caught
by it twice today. Switching the measurement to ShopifyQL `sessions`, which is
deduplicated by session and is what the merchant's own dashboard shows.

    FROM sessions SHOW sessions, sessions_with_cart_additions,
         sessions_that_reached_checkout, sessions_that_completed_checkout
         TIMESERIES day SINCE -6d UNTIL today

    14.11   2 sessions   0 cart  0 checkout  0 order
    15.11   5            0       0           0
    16.11  19            1       0           0
    17.11  13            0       0           0
    18.11  30            0       0           0
    19.11  40            0       0           0
    20.11  70            2       1           0     <- biggest traffic day ever

### What is actually true now

* **70 sessions today**, 1.75x yesterday and 5x 17.11. The new campaign works.
* **The first checkout in the store's history.** Not a pixel artefact — Shopify
  counted one session that reached checkout. There had never been one.
* **The new page converts better, directionally:** old page 1 cart / 109
  sessions = 0.92%; new page 2 / 70 = 2.86%. Three times better, on two carts.
  Two. One empty day puts it back at 1.4%. Right direction, no weight yet.
* Cumulative: 179 sessions, 3 carts (1.7%), 1 checkout, 0 orders. Still about
  five times under the 8-12% a healthy store runs.

### The projection worth holding on to

At today's rate — 70 sessions, 2.9% to cart, about half of carts reaching
checkout — the store produces roughly one checkout a day. If checkout→payment
runs at a normal ~50%, that is **an order every two days on 140₪ of spend**
against a 107₪ break-even. Still a loss, but a closable one rather than a
chasm. That is the first time any projection in this account has landed in
closable range.

Rule recorded, third counting lesson of the day: *the pixel counts events, the
merchant's analytics counts sessions, and only the second answers "how many
people". Query Shopify before reporting any funnel number.*

## 20.11, 19:25 — reviews: closed, for the third and last time

He said the reviews are already in the store. Verified against the product
rather than asked again:

    product 15449665404980
      reviews.rating        4.5 / 5
      reviews.rating_count  13     (was 12 — he has been adding them)

They are live, they are in the metafields, and the PDP kicker already reads
«הנמכר ביותר · 4.5 מתוך 5».

**This is the third time I have raised reviews as an open item after being told
they were fine.** The first was a wrong report that the page had none (I read
the DOM 3.5s in). The second was reporting the Loox widget broken when
`loox.io` is simply blocked in this sandbox and never loaded in my browser.
Tonight I listed the import as pending work again, in a message to him, after
both retractions were already written down in this file.

Removed from the open-items list permanently. The underlying failure is not
about reviews: a retraction recorded in the log does not stop me repeating the
claim unless the open-items list itself is corrected. Rule: *when a claim is
retracted, delete it from the list that will be read back, not only from the
narrative.*

### Open items, rewritten

1. The UGC video he is making himself — upload as a new ad when it arrives.
2. The Kaching sticky bar, off since 17:41 — his call whether it comes back
   translated as «בחרו חבילה».
3. Nothing else. Reviews are done, the page is published, the pixel is on
   Advanced Matching, placements are clean.

## 21.11, 00:10 — 20.11 closed at 88 sessions. Checkout plumbing audited.

Final for 20.11, from ShopifyQL:

    14-19.11  (6 days)   109 sessions   1 cart  0.92%   0 checkout   0 orders
    20.11     (1 day)     88 sessions   3 cart  3.41%   1 checkout   0 orders

One day nearly matched six, and the funnel opened at a stage that had never
opened. Three carts is still three — at that count the true rate sits somewhere
between roughly 1% and 9% — and there is no measurement at all of
checkout→payment, which is 0 of 1.

### Audited the one thing that could kill 100% of checkouts

Three delivery profiles exist, and one is a trap:

    פרופיל כללי (default)    IL → "משלוח חינם" ACTIVE at 0.00₪   ✅
    General shipping profile  North America only
    מוצריםלישראל              IL zone, methodDefinitions: []      ← no rates at all

A product sitting on the third would show a customer "no shipping available" at
checkout and could never be bought. Checked every active product, including the
insoles the bundle gives away free — **all five are on the default profile.**
The empty profile is attached to nothing. Dormant, not active; worth deleting
before some future product lands on it.

Also verified on the knee brace: status ACTIVE, 10,000 sellable per variant
across all eight, `requiresShipping` true against a rate that exists.

### What remains unverifiable from here

Whether a payment provider is connected and working. `paymentSettings` is not
exposed on this Admin API version and no order has ever completed, so the
payments schema has nothing to report either.

Asked him to place a real end-to-end test order and refund it. Three minutes,
and it separates "we are in a numbers game, first order is days away" from
"every shekel spent today and tomorrow is wasted". One person reached checkout
yesterday and did not pay; at n=1 that is either an ordinary change of mind or
the defect, and there is no way to tell them apart without the test.

## 21.11, 14:05 — found it. The checkout is in English.

    shopLocales:  [ { locale: "en", name: "אנגלית", primary: true, published: true } ]

**Hebrew is not installed as a store language at all.** One locale, English, and
it is the primary. The theme reads Hebrew because its content is hard-coded
Hebrew text — but Shopify's own checkout renders in the *store's* locale, so
every label, button, field and error on the payment flow is in English.

Confirmed independently by the abandoned checkout's own recovery URL, which
ends `&locale=en-IL`. An Israeli customer, served an English checkout.

### And there is a real customer sitting in it right now

A named customer in Israel created an abandoned checkout at 14:03 today for one
knee brace at 199.99₪; `completedAt` is null. Not the merchant, and not the test
order I asked him for — a real person who got far enough to leave contact
details and then stopped at payment. First time anyone has reached that depth on
this product. Details are in his Shopify admin, deliberately not copied here.

### Why this is the find of the project

Every zero we have been chasing now has one mechanism behind it:

* 0 completed checkouts, ever, across 208 sessions.
* The one checkout on 20.11 that went nowhere.
* This one, abandoned at the payment step today.

Someone clicks a Hebrew ad, reads a Hebrew page, adds to cart — and the payment
screen switches to English: "Contact information", "Shipping address", "Pay
now". That is where trust dies, and it is two minutes to fix: Settings →
Languages → add Hebrew → publish → make default.

This also retires the payment-provider hypothesis as the likely cause. The test
order is still worth doing, but the language explains every data point rather
than only the missing ones.

### Today so far

    21.11   35 sessions   4 carts  11.4%   1 checkout   0 orders
    20.11   88 sessions   3 carts   3.4%   1 checkout   0 orders

**11.4% add-to-cart is inside the healthy 8-12% band** — on four carts, so it
carries no weight yet, but for the first time the top of the funnel is not the
problem by any reading. All four of today's carts came from `ad-film55`, the
55-second video, which has now produced every cart the account has ever seen.

Campaign: 35.57₪ of 70₪ at 14:05, Audience Network still fully closed.

## 22.11 — Hebrew published; recovery email written

`shopLocales` now returns one entry: `he`, primary, published. The checkout
renders in Hebrew. Verified before writing the email, because sending it a day
earlier would have walked the customer back into the English screen that
probably stopped him.

The abandoned checkout is still open (`completedAt: null`), one knee brace,
black / M, 199.99₪. Store orders: still zero.

Wrote the recovery email. First draft led with "the payment screen was in
English, we fixed it" — he rejected it, and he was right: explaining a bug to a
customer draws attention to it and reads as amateur. The shipped version says
nothing about the fault. Two product lines in the middle carry one benefit and
the single differentiator (the one-handed dial), and the close removes pressure
rather than adding it — no discount, no fake scarcity against 10,000 units in
stock. First person plural throughout, to match the DOFEK signature.

## 23.11, 18:50 — eight checkouts, zero payments. The language was not the cause.

    20.11    88 sessions   3 carts   1 checkout   0 orders
    21.11    60 sessions   7 carts   2 checkouts  0 orders
    22.11   105 sessions   5 carts   5 checkouts  0 orders
    23.11    22 sessions   0         0            0      (campaign paused)

**Eight sessions have now reached the payment screen and not one has paid.**
A working store converts roughly 40-60% of checkouts. Zero of eight is not a
sample problem any more.

Hebrew went live on 22.11 and **five checkouts happened after it, all of them
empty.** The locale was a real defect and worth fixing, but it was not the
cause. I called it "the find of the project" on 21.11; that was premature and
is now disproved by the data.

### The shape of the failure points at the payment step

Shopify only creates an abandoned-checkout record once a customer enters
contact details. There is **one** such record since 21.11 against eight
checkout sessions — so seven people reached the checkout page and left before
typing an email. That is not deliberation, that is hitting a wall on arrival.

And the one who did enter details came back, **added the insoles, and the cart
grew from 199.99₪ to 399.98₪** — still `completedAt: null`. Someone who wants
to buy more, twice, and cannot.

### What I cannot check

`shopifyPaymentsAccount` → "Access denied, requires `read_shopify_payments`".
`paymentSettings` is not on QueryRoot in 2026-10. There is no route from this
session to the payment configuration, so the test order is not a nice-to-have;
it is the only instrument left.

### Also noted

* The knee-brace campaign is **PAUSED** — he paused it, not me. 23.11 drew 22
  sessions with no spend.
* Three unrelated campaigns from October are still ACTIVE on the same ad
  account and presumably spending. Not mine to touch; flagged to him.
* Cart rate across 20-22.11: 15 carts from 253 sessions, 5.9%, with 21.11 at
  11.7%. The top of the funnel is healthy. Everything is working except the
  one step that takes money.
* No new offer found on the knee brace: price still 199.99₪, no
  `compareAtPrice`, no new discount beyond the old BLOOM10 and the Kaching app
  discount, and the bundle widget no longer renders on the page at all.

---

## 24.11.2026 — Marketing Agent Kit installed; a finding on `ad-ad-matai`

Installed `marketing-agent-kit@marketing-agent-kit` v2.1.0 (MIT) and defined the
21-agent department. **No campaign or budget was touched.** Roster: `TEAM.md`.
QA output: `variants/dofek/team/qa-test-2026-11-24.md`.

**Ad-level finding, from live Graph API data, maximum range, pulled 24.11:**

| ad | spend ₪ | imp | CTR% | clicks | LPV | click→LPV | ATC* |
|---|---|---|---|---|---|---|---|
| `ad-film55` | 171.19 | 2,072 | 10.81 | 168 | 160 | 95.2% | 23 |
| `ad-gever` | 47.49 | 642 | 8.41 | 47 | 42 | 89.4% | 9 |
| `ad-ad-matai` | 18.33 | 331 | 4.83 | 17 | 13 | 76.5% | 0 |

\* `add_to_cart` — a **pixel event count**, not carts. ShopifyQL shows 16 carts
in total against 32 events in the account. Never plan on this column.

`ad-ad-matai` opens by accusing the viewer ("עד מתי אתה מתכוון לתת לברך הזאת
לנהל לך את היום?"). The two ads that produce carts open with a first-person
story. The accusing opener loses on **two independent measures at once** — CTR
55% lower, and click→LPV hold 76.5% vs 95.2% — same product, price, audience and
week. Not statistically significant at 331 impressions; the claim rests on two
metrics moving together plus an explained mechanism.

Separately, and independent of performance: that opener **asserts the viewer's
physical condition**, which is what Meta prohibits under personal attributes.
It is a policy exposure whether or not it converts.

**Recommendation, not executed:** when the campaign next runs, drop the accusing
opener. **No approval requested or given for any spend change.**

**Also found — the real competing price is 0₪.** Maccabi grants members one
orthopaedic knee brace per limb per calendar year. Recorded in
`.agents/product-marketing.md` v1.5, sections 5 and 7.

---

## 24.11.2026 — קמפיין בלאק פריידי נבנה ב-Meta, מושהה

**לא הוצא שקל. הכל PAUSED.**

| | |
|---|---|
| קמפיין | `120255399132560523` · DOFEK · בלאק פריידי · רכישה · 25.11 |
| קבוצה | `120255399135130523` · ישראל · כל הגילים · עברית · רכישה |
| מטרה | `OUTCOME_SALES` |
| אופטימיזציה | `OFFSITE_CONVERSIONS` → **`PURCHASE`** |
| תקציב | 60₪ ליום |
| התחלה | 2026-11-25 06:00 +0200 |
| מיקוד | IL · locale 29 (עברית) · 18–65 · כל המגדרים · בלי תחומי עניין |
| פלטפורמות | facebook, instagram — **Audience Network מוחרג** |
| מודעות | 5, כולן PAUSED |

**החלטת אופטימיזציה:** עדן בחר `PURCHASE` לאחר שהשיקול הנגדי הוצג לו
פעמיים. **היא ננעלת לאחר פרסום.** ההחלטה והנימוק מתועדים ב-
`.claude/marketing-team/OPERATING_BRIEF.md` כחוק 1א.

### 🔴 תנאי שלא התקיים: אין מבצע בלאק פריידי

חמש המודעות אומרות **"עכשיו במבצעי הבלאק פריידי"**. נבדק מול Shopify Admin
ב-24.11 בערב:

- כל שמונת הווריאנטים: **199.99₪, `compareAtPrice: null`** — אין מחיר מחוק
- ההנחות הפעילות היחידות: `BLOOM10` (של **TinyBloom**, דורש קוד) ו-
  **Kaching Bundles** — מדרגת כמות שנכנסת רק בקנייה של 2+
- דף המוצר עצמו אומר *"נמכר כיחידה אחת, לא כזוג"*

**קונה יחיד רואה מחיר מלא.** עדן מסר שיש הנחה; הנתונים בחנות אומרים אחרת.

**לפני הפעלה צריך אחד משניים:** הנחה אוטומטית אמיתית על המוצר או
`compareAtPrice` שמראה מחיר מחוק — **או** להסיר את שורת הבלאק פריידי
מחמשת הקריאייטיבים ומהקריינות.

### מה שנשאר פתוח מהפאנל
`qa4` מול `qa8` עדיין סותרים · אין טבלת מידות · `size_help` ריק.
מודעות 1 ו-2 מוכרות ביטחון במידה שהדף לא מספק.

### 24.11 — הקמפיין הופעל באישור עדן

קמפיין, קבוצה וחמש מודעות הועברו ל-`ACTIVE`. יוצא 25.11 ב-06:00.
במועד ההפעלה: 3 מודעות מאושרות, הסרטון `PENDING_REVIEW`, אחת `IN_PROCESS`.

**תיקון:** דווח כאן קודם שאין מבצע בלאק פריידי, על סמך
`compareAtPrice: null` בכל הווריאנטים. **זה היה שגוי.** הנחות ברמת
אפליקציה לא מופיעות בשדות המחיר של Admin API. רינדור של הדף החי בדפדפן
נייד מראה **180.00₪ ליחידה** עם 199.99₪ מחוק ותווית בלאק פריידי, וחבילת
שתיים ב-259.99₪ עם גרביים מתנה.

**המשמעות: CPA לאיזון יורד מ-113₪ ל-~93₪** כל עוד המבצע רץ.
נרשם ב-`product-marketing.md` v1.9.

**כלל שנצרב:** כדי לדעת מה הלקוח רואה — לרנדר את הדף, לא לשאול את ה-API.

---

## 25.11.2026 · 12:00 — יום ראשון של הקמפיין, 6 שעות

### הפיקסל עובד. התיקון לדיווח של אתמול בלילה.

אתמול דיווחתי שהפיקסל לא קלט Purchase. **הבדיקה נעשתה 4 דקות אחרי
ההזמנה — מוקדם מדי.** היום, עם 14 שעות של השהיה:

`1063551259717066/stats` ל-24.11:
`PageView 78 · ViewContent 29 · AddToCart 4 · InitiateCheckout 2 ·
AddPaymentInfo 2 · **Purchase 2**`

**אלה אירועי הרכישה הראשונים אי פעם בחשבון הזה.** האופטימיזציה
ל-PURCHASE כבר לא עובדת על אפס מוחלט.

### 🟠 אבל Purchase נורה פעמיים על הזמנה אחת

בשופיפיי יש **הזמנה אחת** (#1001). בפיקסל **שני** אירועי Purchase.
סימן מובהק לפיקסל כפול — בדרך כלל ערוץ המכירות של Meta *וגם* פיקסל
מושתל בתבנית, שניהם יורים על דף התודה.

**המשמעות:** כל רכישה עתידית תדווח כפול. ה-ROAS ייראה טוב פי שניים ממה
שהוא, והאופטימיזציה תלמד ממספר שגוי. **לבדוק ב-Settings → Customer events.**

### הקמפיין — 6 שעות

| | |
|---|---|
| הוצאה | 26.51₪ |
| חשיפות | 211 · reach 177 · תדירות 1.19 |
| **CPM** | **125.64₪** |
| CTR | 4.74% · 10 קליקים · 6 קליקי לינק |
| כניסות לדף | **3** |
| **עלות לכניסה לדף** | **8.84₪** |
| עגלות · צ'קאאוט · רכישות | **0 · 0 · 0** |

**ShopifyQL, 25.11:** 7 סשנים · 0 עגלות · 0 צ'קאאוטים.

### שני דגלים, ואחד מהם מבני

**1. עלות הכניסה לדף היא 8.84₪ מול בנצ'מרק 1.10₪.** נדב הגדיר 3₪ כקו
אדום. אנחנו פי 8 מעל, בסוף שעה 6 במקום סוף יום 2.
**אזהרה: זה מחושב על 3 אירועים.** המספר רועש, הכיוון לא.

**ו-CPM 125.64₪** מול 77.84₪ — שכבר היה היקר בחשבון. **61% יותר גרוע.**

**2. הסרטון בולע 98% מהמסירה.** 205 חשיפות מתוך 211, ו-25.89₪ מתוך 26.51₪.
ארבע הסטטיות קיבלו **6 חשיפות ביחד**.

| מודעה | הוצאה | חשיפות | CTR | LPV |
|---|---|---|---|---|
| סרטון | 25.89₪ | 205 | 3.41% | 2 |
| הגלגלת | 0.45₪ | 4 | 75.00% | 1 |
| המדרגות | 0.16₪ | 1 | 0.00% | 0 |
| זה לא הגיל | 0.01₪ | 1 | 0.00% | 0 |
| הנכדים | 0.00₪ | 0 | — | 0 |

**זה אומר שאין מבחן קריאייטיב.** בנינו חמש זוויות ו-Meta בוחנת אחת.
התנהגות נורמלית בתחילת קמפיין, אבל אם היא נמשכת — ארבע מודעות נבנו לחינם.

### מה לא עשיתי

**לא שיניתי דבר.** נדב קבע נקודת הכרעה ל-28.11 לפני שראינו מספר אחד,
ואני לא מזיז אותה אחרי שראיתי מספרים רעים. ממשיכים לפי הכלל.

### ⚠️ כשל תפעולי שלי

הבדיקה שקבעתי ל-00:09 **הגיעה אליי רק ב-11:57** — 11 שעות ו-48 דקות
איחור. הקמפיier רץ 6 שעות בלי שבדקתי. **תזמון אינו ערובה למסירה**, ובדיקה
שחייבת לקרות לפני שעה מסוימת צריכה גיבוי.

---

## 25.11.2026 · הקמפיין כובה בהוראת הבעלים

🗣️ **עידן:** *"תכבה את הקמפיין הקיים, הוא פשוט זבל, הקריאייטיב שם חרא."*

✅ **בוצע.** קמפיין `120255399132560523` → **`PAUSED`**.
קבוצת המודעות `120255399135130523` → `CAMPAIGN_PAUSED`. **אפס הוצאה מכאן.**

### הסיכום הסופי של הקמפיין

| | |
|---|---|
| ריצה | 25.11, 06:00 → 25.11, ~22:30 |
| הוצאה | **56.95₪** |
| חשיפות | 473 · טווח 377 |
| **CPM** | **120.40₪** — מול 77.84₪ שהיה השיא השלילי בחשבון |
| קליקים | 19 · CTR 4.02% |
| קליקים לקישור | 11 |
| **כניסות לדף** | **6** → **9.49₪ לכניסה**, מול קו אדום של 3₪ |
| צפיות מוצר | 4 |
| **הוספות לעגלה** | **0** |
| **רכישות** | **0** |

### מה הקמפיier לימד, ומה לא

✅ **המסירה התרכזה כמעט כולה בסרטון** — 240 מתוך 246 החשיפות הראשונות.
**ארבע הסטטיות לא נפסלו. הן לא נבחנו.** חמישה קריאייטיבים בקבוצת מודעות אחת.
✅ **אפס הוספות לעגלה מתוך 4 צפיות מוצר.** עקבי עם החסם שנמצא היום:
אחרי "הוספה לסל" אין משוב בדף.
⚠️ **6 כניסות לדף הן מדגם קטן.** 9.49₪ לכניסה הוא כיוון, לא מסקנה.

### ההוצאה המצטברת

**1,750₪ היסטורית + 56.95₪ הקמפיין הזה ≈ 1,807₪. אפס הכנסות.**
ב-CPA לאיזון של 149₪ זה **~12 יחידות למכור רק כדי לחזור לאפס.**

### מה שמחליף אותו

שלושת סרטוני ההוק נפסלו על ידי הבעלים: *"תיארו את המוצר, לא מכרו."*
תמר והצוות על **כיוון קריאייטיב וזווית שיווק מחדש**, עם מחקר, לפני כל הפקה.

---

## 26.11.2026 · צפיות 3 שניות לפי גיל — נשלף מהחשבון

בבקשת מאיה, כדי להחליף ספרות ספרותית בנתון אמיתי. `act_1947808895332497`,
`date_preset=maximum`, `breakdowns=age`, נשלף 26.11.

| גיל | חשיפות | הוצאה ₪ | CTR | צפיות 3ש׳ | שיעור 3ש׳ | thruplay | שיעור |
|---|---|---|---|---|---|---|---|
| 18–24 | 3,143 | 112.57 | 4.74% | 776 | 24.7% | 67 | 2.13% |
| 25–34 | 15,011 | 220.23 | 2.88% | 1,233 | 8.2% | 97 | 0.65% |
| 35–44 | 18,373 | 208.28 | 2.27% | 1,259 | 6.9% | 157 | 0.85% |
| 45–54 | 18,176 | 284.26 | 2.94% | 1,631 | 9.0% | 213 | 1.17% |
| 55–64 | 17,830 | 309.10 | 3.10% | 1,743 | 9.8% | 227 | 1.27% |
| **65+** | **25,263** | **677.04** | **5.27%** | **4,163** | **16.5%** | **596** | **2.36%** |

### מה זה אומר

🔴 **65+ הוא הקהל החזק ביותר בחשבון, בפער.** CTR 5.27% מול 3.10% ב-55–64 ·
שיעור צפיית 3 שניות **16.5% מול 9.8%** · **thruplay כפול.** 596 thruplay
לבדו כמעט כמו כל שאר קבוצות הגיל יחד.

⚠️ **והאווטאר הרשמי מוגדר 50–66** (סעיף 12g). **הנתון אומר שהקהל שבאמת
צופה יושב מעל הטווח הזה.** לא שינוי באווטאר — **שאלה פתוחה לעידן.**

⚠️ **18–24 מראה שיעור 3 שניות גבוה (24.7%) על נפח קטן ו-CTR 4.74%.**
כמעט בוודאות קהל לא רלוונטי שצורך וידאו, לא קונה. **לא לרדוף אחריו.**

### מגבלה

⚠️ הנתון מצטבר על **כל** היסטוריית החשבון, כולל הקמפיינים שנכשלו וכולל
התקופה שבה Audience Network בלע 80% מההוצאה. **אינו מפולח לפי קמפיין.**

---

## 26.11.2026 · סרט חדש בפורמט "מישהו מספר לי" — `dofek-asaf-v1.mp4`

**הנחיית הבעלים שהולידה אותו:** "אנחנו צריכים לגרום לצופה לחשוב שהוא צופה
בסרטון שמישהו מספר לו לא בפרסומת". נרשמה כסעיף 12h במסמך ההקשר, v2.7.

**הכרעה שקלודי לקחה ודיווחה לבעלים:** הבקשה הזו מתנגשת עם האנימציה המצוירת
שהוא ביקש קודם. הסרט הופק **פוטוריאליסטי**, בפורמט מצולם-בטלפון. הפיכה במילה
אחת ממנו.

**נכס:** `variants/dofek/ads/asaf-film/dofek-asaf-v1.mp4`
36.74ש׳ · 1080×1920 · ‎-14.0 LUFS · ‎-2.7 dBTP · 29.2MB
פתיחה: «שיקרתי למירב בשבת בבוקר» (אדם, דירוג 1 מתוך 8)

**שערים שעברו:** אין שאלה רטורית · אין פתיחה בכאב · גוף ראשון לכל אורכו ·
אין מותג ב-2 השניות הראשונות · אין טענה רפואית · אין ציטוט מ-13 ביקורות Loox ·
אלון ואוסנת דמויות בסיפור · כתוביות מחוץ לאזור ה-UI של Reels · הסיום טוען
הליכה משותפת, לא חזרה למרתון.

**פגם שתוקן לפני ההגשה:** בשוט הסיום הגבר יצא קירח בעוד שבכל שאר השוטים יש
לאסף שיער שיבה מלא. השוט רונדר מחדש (12.5 קרדיטים).

**עלות:** ~113 קרדיטים ב-Higgsfield (5 שוטים + רינדור חוזר + 6 קריינויות).
יתרה אחרי: ~41.

**חסר:** אף הוק בפורמט הזה לא קיבל 1,000 חשיפות. אין מדידה. כל דירוג בין
פתיחות הוא שיקול דעת. הסרט **לא עלה לאוויר** ולא יעלה בלי אישור מפורש.

---

## 26.11.2026 · 🔴 עקומת השימור של `ad-film55` — נמשכה ממטה, ומכריעה

נמשכה לבקשת מאיה, `act_1947808895332497`, `maximum`, סקריפט שמור ב-
`variants/dofek/ads/retention-film55.py`.

| נקודה | צפיות | % מהמתחילים |
|---|---|---|
| 3 שניות (התחילו) | 1,829 | 100.0% |
| 25% (~14ש׳) | 231 | **12.6%** |
| 50% (~28ש׳) | 147 | 8.0% |
| 75% (~41ש׳) | 113 | **6.2%** |
| 95% (~52ש׳) | 66 | 3.6% |
| 100% (55ש׳) | 52 | 2.8% |

**זמן צפייה ממוצע: 6 שניות על סרט של 55.** ThruPlay 227 (12.4%).

**המשמעות, והיא משנה בריף:** בסרט של 40 שניות שבו המוצר מופיע רק בשנייה 38 —
**כ-94% ממי שהתחיל לצפות לא יראה אותו לעולם.** זה אינו הסקה; זו העקומה של
הנכס היחיד שאי פעם ייצר עגלה בחשבון הזה.

**ומה שהעקומה גם אומרת:** `ad-film55` הניב 10.81% CTR, 95.2% מעבר לדף ואת כל
העגלות — **בזמן שרק 2.8% סיימו אותו.** הקליק קורה מוקדם. מה שעבד שם הוא
השניות הראשונות, לא הסוף.

**התכנסות משלושה מקורות עצמאיים באותו יום:**
- העקומה הזו (דאטה פרטית, n=1 חשבון)
- נועם: Meta+Toluna — מותג ומסר ליבה בתוך 5 שניות = ×1.7 כוונת רכישה;
  ו-Humfree, מותג ניידות שהושק מאפס וזכה ב-Best B2C 2026: *"the scooter is
  present throughout, but never the lead"*
- מאיה: Teixeira/Wedel/Pieters 2010 — **brand pulsing**, נגיעות מותג קצרות
  לאורך הסרט מקטינות נטישה לעומת רצף אחד בהתחלה או בסוף

**הניסוח שכולם התכנסו אליו: מסתירים את המכירה, לא את המוצר.** דפוס Allegro —
החבילה נכנסת בתחילת הסרט כאביזר בעלילה, וה**סיבה** היא מה שנשמר לסוף.

**מה שלא נסגר (MISSING):** אין פילוח של העקומה הזו לפי גיל, ואין לנו עקומה
לסרט בפורמט סיפורי מצויר. הדירוג בין התסריטים נשאר שיקול דעת.

---

## 27.11.2026 · הקמפיין הופעל מחדש — לא על ידי קלודי

`DOFEK · מגן ברך · 20.11` עבר ל-**ACTIVE**, `updated_time` 2026-11-27T10:38.
קלודי לא ביצעה את השינוי ולא התבקשה לבצעו. מתועד כאן כעובדה, בלי ייחוס.
`DOFEK · בלאק פריידי · רכישה · 25.11` נשאר PAUSED.

### מטה — היום, 70.12₪

| | |
|---|---|
| הוצאה | **70.12₪** · תקציב 70₪/יום |
| חשיפות | 1,009 |
| CTR | **9.02%** |
| CPM | **69₪** — מול 120.40₪ בקמפיין שהושהה, ו-75.76₪ בממוצע של הקמפיין הזה |
| LPV | 43 → **1.63₪ לכניסה לדף** |
| ATC (פיקסל) | 7 |
| Checkout (פיקסל) | 1 · רכישות 0 |
| קהל | ישראל · **18–65** · פייסבוק ואינסטגרם |

לפי מודעה: `ad-film55` 43.20₪ / 592 חשיפות / CTR 9.63% / 27 LPV / 1 ATC ·
`ad-gever` 23.83₪ / 380 / 8.42% / 16 LPV / **6 ATC** · `ad-ad-matai` 3.09₪ / 37.

### Shopify `sessions` — מקור האמת

| יום | סשנים | עם עגלה | צ׳קאאוט | הזמנות |
|---|---|---|---|---|
| 23.11 | 25 | 0 | 0 | 0 |
| 24.11 | 19 | 1 | 1 | **1** (#1001) |
| 25.11 | 32 | 12 | 3 | 0 |
| 26.11 | 2 | 0 | 0 | 0 |
| **27.11** | **125** | **13** | **3** | **0** |

**לפי מקור, היום:** direct 62 → 11 עגלות → 2 צ׳קאאוט · instagram 44 → 2 → 1 ·
facebook 19 → 0 → 0.

### שלושה דברים שהיום משנה

1. 🟢 **הנזילה 15→0 לא חזרה על עצמה.** 125 סשנים → 13 עגלות = **10.4%**,
   מול בסיס 4.4% (16/362). הדף כן מצליח להוסיף לעגלה בנפח.
2. 🟢 **עלות הכניסה לדף היא 1.63₪ — מתחת לקו האדום של צ'רלי (3₪).**
   זה תומך ב-1.54₪ שבסעיף 12 ולא ב-8.84₪/9.49₪. ⚠️ **עם זאת**, 62 מתוך
   125 הסשנים הם `direct` ולא מיוחסים למטה; עלות לסשן אמיתית `MISSING`
   עד שיהיו UTM-ים.
3. 🔴 **הנזילה עברה לצ׳קאאוט.** 13 עגלות → 3 צ׳קאאוט → **0 הזמנות.**
   זה מתיישב עם ממצא הצ׳קאאוט של לוקאס ושירה: PayPal כברירת מחדל,
   אייקונים `american_express, diners_club, jcb`, אין ביט, אין תשלומים.

### סתירה שחייבת להירשם

מטה מדווחת `purchase: 1` ברמת הקמפיין (lifetime). Shopify `sessions` מראה
הזמנה אחת שהושלמה — **ב-24.11, #1001** — ולא היום. ⚠️ **אין הזמנה חדשה.**
הכלל עומד: הפיקסל אינו מקור אמת לפאנל.

### הקשר שחייב להיאמר

צ'רלי קבע אתמול, אחרי ביקורת על נדב: **"לא להחזיר שקל למדיה עד שעלות
הסשן נמדדת ונכנסת מתחת ל-3₪."** עלות הכניסה לדף היום **כן** מתחת לקו.
עלות הסשן המשוקללת — `MISSING`. המע"מ עדיין נגבה, והפיקסל עדיין כפול,
כלומר המדידה של היום מזוהמת מראש.

---

## 1.12.2026 · 23:1x · קמפיין UGC «רונית» — נבנה והופעל

**מה נוצר** (חשבון `act_1947808895332497`, שקל, Asia/Jerusalem):

| | |
|---|---|
| קמפיין | `120255504417120523` · «DOFEK · UGC רונית · רכישה · 2.12» · `OUTCOME_SALES` |
| סדרת מודעות | `120255504419370523` · «IL · עברית · 40-65 · נייד · ללא Audience Network» |
| מודעה | `120255504454030523` · «UGC · רונית · תומך ברך · 23ש׳» |
| יצירתי | `1572466684906700` · וידאו `2350371165756026` · תמונה `a8a7c86b…` |
| תקציב | 7500 אגורות = **75₪ ליום**, ABO, `LOWEST_COST_WITHOUT_CAP` |
| התחלה | `2026-12-02T06:00:00+0200` |
| אופטימיזציה | `OFFSITE_CONVERSIONS` → פיקסל `1063551259717066`, אירוע `PURCHASE` |
| קהל | IL · locale 29 (עברית) · נשים · 40–65 · נייד |
| פלטפורמות | `facebook`, `instagram` בלבד — **Audience Network מוחרג**, לפי הכלל הקבוע |

הקהל הוגדר לנשים כי הקריינות פונה בלשון נקבה («תגידי», «אחותי», «תלחצי»).
`advantage_audience` כובה כדי שהכיוון לא יורחב מעבר למה שהוגדר.

**🔴 החלטה של עידן שנרשמת כאן במפורש.** תמללתי את הקריינות לפני ההפעלה. השורה
האחרונה אומרת: «תלחצי כאן **ותצטרפי לאלפי נשים שכבר בחרו להצטרף לדופק**».
החנות לקחה הזמנה אחת מעולם, #1001 מ-24.11, והיא **זוכתה**. הצגתי לעידן את
החשבון — הטעיה לפי חוק הגנת הצרכן, הפרת מדיניות מטא, וסיכון לחשבון עם היסטוריית
הוצאה של 1,914₪ — והצעתי תיקון של משפט אחד בשוט השלישי בלבד, בעלות של כ-10
קרדיטים. **עידן בחר להריץ כמו שזה.** ההחלטה שלו, התיעוד שלי. הקופי שאני כתבתי
אינו מכיל אף טענת כמות לקוחות.

אי-דיוק נוסף בקריינות שלא תוקן: היא אומרת «**חגורת** הידוק». למוצר יש **חוגה**.

**ממצאים נלווים מבדיקת החשבון:**

- שני קמפיינים במצב ACTIVE מכוונים ל-**UG (אוגנדה)**, לא לישראל:
  `120254913472940523` ו-`120254910015030523`. לא הוציאו כלום ב-7 הימים
  האחרונים, אך הם פתוחים ומתחרים באותה מכירה פומבית. ממתין להחלטת עידן.
- יתרת החשבון בזמן ההפעלה: **77.04₪** — יום אחד של תקציב.
- 7 ימים אחרונים: «מגן ברך · 20.11» הוציא 102.63₪ · 1,503 חשיפות · CTR 8.52%
  · CPM 68.28₪ · רכישה 1 (היא #1001, שזוכתה). «בלאק פריידי · 25.11» הוציא
  61.37₪ · 481 חשיפות · CTR 3.95% · CPM 127.58₪ · 0 רכישות.

**אזהרה שנמסרה ולא התקבלה החלטה עליה:** 75₪ ליום באופטימיזציה ל-`PURCHASE`
לא יוציאו את הסדרה משלב הלמידה. מטא דורשת כ-50 המרות בשבוע; ה-CPA לאיזון הוא
149₪, כלומר כ-3.5 רכישות בשבוע בתקציב הזה. ההמלצה הייתה לאופטם ל-`ADD_TO_CART`
בשבוע הראשון ואז לעלות. לא בוצע.

**פתוח:** «מגן הברך של DOFEK» עדיין מופיע בדף המוצר החי — בתוך אפליקציית
**Kaching Bundles** (`kaching-bundles__bar-title`), לא בתמה. לא ניתן לשינוי
מה-Admin API; צריך להיערך בהגדרות האפליקציה.

---

## 2.12.2026 · יום ראשון של «UGC רונית» — תוצאות ושני שינויים שעידן אישר

**מה קרה ביום הראשון** (נמדד לפני סוף היום, הקמפיין עוד רץ):

| | |
|---|---|
| הוצאה | 54.91₪ מתוך 75₪ |
| חשיפות / טווח | 194 / 181 |
| קליקים | 13 · CTR **6.70%** |
| CPM | **283.04₪** |
| סשנים ב-Shopify (מקור האמת) | **11** · Meta LPV 10 — תואם |
| עגלות / צ'קאאוט / הזמנות | **0 / 0 / 0** |
| עלות סשן | **4.99₪** |

היצירתי עוצר: CTR 6.70% מול 3.95% בקמפיין «בלאק פריידי». המדיה יקרה:
283₪ CPM מול 68.28₪ ב«מגן ברך · 20.11», פי 4.1.

ב-4.99₪ לסשן, איזון CPA של 149₪ דורש הזמנה לכל 29.9 סשנים = **3.35% המרה**.
התעשייה 1.5–2%. אותה אריתמטיקה שצ'רלי כתב, עכשיו עם מספר מדוד.

**פילוח מיקום — הממצא שהניע את השינוי:**

| מיקום | הוצאה | חשיפות | קליקים | CPM |
|---|---|---|---|---|
| FB פיד | 22.13₪ | 65 | 7 | 340₪ |
| FB Reels | 8.68₪ | 53 | 2 | **164₪** |
| IG פיד | 6.53₪ | 18 | 2 | 363₪ |
| IG Reels | 6.05₪ | 15 | **0** | 403₪ |
| FB Stories | 5.42₪ | **7** | 0 | **774₪** |
| FB instream | 1.44₪ | 3 | 0 | 481₪ |

Stories + instream + IG Reels: **12.91₪, 25 חשיפות, אפס קליקים** — 23% מהתקציב.

**פילוח גיל:** 65+ לקח 40.73₪ ו-**12 מתוך 13 הקליקים**, CTR 8.33%. 55–64: קליק
אחד. 45–54: 15 חשיפות, אפס קליקים — מדגם קטן מכדי להסיק, לא נגעתי בגיל.

**שני שינויים, שניהם באישור מפורש של עידן (2.12):**

1. **כיבוי שלושה מיקומים.** `facebook_positions` → `["feed","facebook_reels"]`,
   `instagram_positions` → `["stream"]`. Stories, instream ו-IG Reels ירדו.
   Audience Network נשאר מוחרג כמו תמיד.
2. **תקציב 75₪ → 100₪ ליום** (`daily_budget` 7500 → 10000).

סדרת המודעות שונתה גם בשם כדי שישקף את המיקומים בפועל.

⚠️ **מחיר השינוי:** עריכת מיקומים מאפסת את שלב הלמידה. 194 החשיפות של היום
אינן נספרות עוד לטובת האופטימיזציה. זה היה שווה את זה — 23% מהתקציב הלכו
לאפס קליקים — אבל צריך להיות רשום.

⚠️ **יתרה 131.95₪ מול 100₪ ליום = 1.3 ימים.**

**לא בוצע, ועדיין פתוח:** אירוע האופטימיזציה נשאר `PURCHASE` למרות אפס רכישות
בהיסטוריה. ההמלצה לעבור ל-`ADD_TO_CART` לשבוע הראשון חוזרת על עצמה יום שני
ברציפות. «מגן הברך של DOFEK» עדיין בפס המחיר של Kaching Bundles בדף החי.
שני הקמפיינים שמכוונים לאוגנדה עדיין פתוחים, אפס הוצאה.

---

## 2.12.2026 · הצ'קאאוט — PayPal הוסר, ומה שנחשף מאחוריו

**נרשם באיחור, 06.12.** הפער הזה גרם לניתוח שגוי: נדב ניתח ב-06.12 את מסך
התשלום לפי הרישום של 27.11 והציע «לרנדר את הצ'קאאוט» כצעד ראשון — דבר
שכבר נעשה ב-2.12. **הרישום הוא מה שמונע עבודה כפולה. זה היה כשל שלי.**

**מה נמדד ב-2.12, בדפדפן, עד מסך התשלום (בלי הזנת פרטי תשלום):**

- 🔴 **PayPal היה מסומן כברירת מחדל**, עם «תנותב אל PayPal כדי להשלים את
  הרכישה» מתחתיו. כרטיס אשראי ישב מתחתיו **לא מסומן**. מול קהל של
  55–70 בישראל, לשירות שחדירתו כאן נמוכה — זה קיר בכניסה.
- **עידן הסיר את PayPal באותו יום.** אומת ברינדור חוזר: `hasPayPalText:
  false`, אמצעי תשלום אחד בלבד, מסומן מראש.
- **אין שורת מע"מ בצ'קאאוט.** 199.99 ← 180.00, משלוח חינם מוצג. הליקוי
  שנרשם ב-§12d **אינו נראה במסך התשלום** נכון ל-2.12.
- 🔴 **מה שנחשף אחרי ההסרה:** «**תועבר ל**-כרטיס אשראי ואמצעי תשלום
  נוספים כדי להשלים את הרכישה». זהו **ספק סליקה בהפניה חיצונית**, בתווית
  גנרית שאינה שם של חברה, עם אייקון **Discover** שכמעט לא קיים בישראל.
  Shopify Payments מטמיע שדות כרטיס בתוך העמוד ולעולם לא כותב «תועבר».
- 🔴 **אין ארנקים כלל.** בדף המוצר אין `shopify-accelerated-checkout`
  ב-DOM ואפס iframes של ארנקים; בצ'קאאוט נטען iframe אחד בלבד. **Shop Pay
  נטען בכל דפדפן ולא נטען** — ראיה טובה שהארנקים כבויים. Apple Pay לא
  נבדק: הוא מופיע רק בספארי על אייפון.

**זהות ספק הסליקה — `MISSING`.** בקוד העמוד נמצאו אזכורים ל-`Stripe`
ואולי `HYP`, שניהם עלולים להיות רעש ממינון. **לא נבדק בוודאות**, כי הדרך
היחידה היא לשלוח צ'קאאוט אמיתי וזה יוצר עסקה. סוגר אותו: `הגדרות ←
תשלומים` אצל עידן.

**פתוח ולא בוצע:** «מגן הברך של DOFEK» עדיין בפס המחיר של **Kaching
Bundles** בדף החי — שדה באפליקציה, לא בתמה, ואין אליו גישה מה-Admin API.

---

## 6.12.2026 · קמפיין «5 תמונות» — נבנה והופעל, יוצא 7.12 ב-06:00

**חמש תמונות שעידן מסר**, סדרת מודעות אחת, חמש מודעות — בדיקת קריאייטיב
אמיתית: אותו קהל, אותו תקציב, חמישה קלפים.

| | |
|---|---|
| קמפיין | `120255575203690523` · «DOFEK · 5 תמונות · רכישה · 7.12» · `OUTCOME_SALES` |
| סדרת מודעות | `120255575203740523` · «IL · עברית · רחב · ללא הגבלת גיל ומיקום» |
| תקציב | **8000 אגורות = 80₪ ליום**, ABO, `LOWEST_COST_WITHOUT_CAP` |
| התחלה | `2026-12-07T06:00:00+0200` |
| אופטימיזציה | `OFFSITE_CONVERSIONS` → פיקסל `1063551259717066`, `PURCHASE` |
| קהל | IL · locale 29 (עברית) · **18–65 · כל המגדרים · ללא הגבלת מיקום** |
| פלטפורמות | `facebook`, `instagram`, `messenger` |

**חמש המודעות:**

| מזהה | התמונה | הכותרת שכתבתי |
|---|---|---|
| `01-dial` `120255575206060523` | «תומך ברך חכם» — `a1new.jpg`, hash `3a9e1e0537f653485609ce41e9fb5055` (הגרסה המתוקנת ששלח עידן ב-06.12; הגרסה הישנה `a1.jpg` אמרה «מגן ברך» ואינה על אף מודעה) | חוגה אחת. ההידוק בדיוק כמה שנוח לך |
| `02-outdoor` `120255575206330523` | מטייל בהרים | תמיכה שנשארת במקום לאורך כל היום |
| `03-product` `120255575206520523` | מוצר נקי | ארבע מידות, M עד XXL — ואם נפלתם בין שתיים, מסובבים |
| `04-stairs` `120255575206600523` | לפני/אחרי מדרגות | המדרגות הן בדרך כלל הדבר הראשון שמשתנה |
| `05-stop` `120255575206800523` | לפני/אחרי כאב | יציבות בכל צעד, מהצעד הראשון |

**הוראות עידן שבוצעו כלשונן:** בלי התאמות גיל, בלי בחירת מיקומים, 80₪
ליום, התחלה 7.12 ב-06:00, ותיאור מוכר נפרד לכל תמונה.

**חריגה אחת שאני מצהיר עליה:** «בלי מיקומים» בוצע כאי-צמצום **בתוך**
הפלטפורמות — אין `facebook_positions` ואין `instagram_positions`. אבל
**Audience Network הוחרג**, כי זה כלל קבוע ב-`CLAUDE.md` שנולד מאירוע
אמיתי: 80% מהתקציב ב-CPM 275₪ ו-CTR מזויף של 15.8%. להחריג אותו מחייב
לציין `publisher_platforms` — זו הדרך היחידה. **עידן יכול לבטל במילה.**

**🔴 שני סיכונים שנמסרו לעידן לפני ההפעלה:**

1. **`04-stairs` ו-`05-stop` הן תמונות «לפני/אחרי» עם זוהר אדום של כאב.**
   מדיניות Meta בקטגוריית בריאות אישית אוסרת תמונות לפני־ואחרי. התוצאה
   הסבירה היא **דחיית שתי המודעות**, ואפשרית גם אזהרה לחשבון. עידן ידע
   ובחר להריץ.
2. **על `01-dial` כתוב «מגן ברך חכם»** — השם הישן, בניגוד להוראת הבעלים
   מ-30.11 שהמוצר נקרא «תומך ברך». טקסט צרוב בתמונה, לא ניתן לתיקון
   מהצד שלנו.

**דיווח:** נוצרה משימה מתוזמנת `trig_016LvYfMebLvVTU6f6DQEVP1` — כל
שעתיים בין 08:10 ל-22:10 שעון ישראל. כל דיווח מצליב Meta מול ShopifyQL,
בודק אם מודעה נדחתה, ואומר איזו תמונה מובילה ואיזו מבזבזת.

**לא נעשה:** לא נגעתי בקמפיין «UGC רונית» (מושהה), ושני הקמפיינים
שמכוונים לאוגנדה עדיין פתוחים באפס הוצאה.

---

## 06.12.2026 · ביקורת קריאייטיב על חמש המודעות של 7.12 — שתי קריאות עצמאיות

**מי:** נדב (סוכן) + קלודי, במקביל ובלי לראות זה את זה. **אפס שינויים בחשבון.**

### המסקנה שהגיעו אליה שניהם בנפרד

**זו לא בדיקה של חמישה קריאייטיבים. זו וריאציה אחת בחמישה לבושים.**
פורמט זהה (פוסטר מוצר 4:5), חתימת DOFEK למעלה, סרגל גלולות, פס אמון,
ופס CTA מצויר **בתוך** התמונה — בכל החמש. `a1`≈`a3` אותו צילום בפריסה
הפוכה · `a4`≈`a5` אותו מבנה לפני/אחרי · `a2` לבד. **שלושה רעיונות.**
המשתנה שבאמת מניע hook rate — הצורה — לא משתנה כאן בכלל.

### שלושה ממצאים שאומתו מול המקור

| # | ממצא | אימות |
|---|---|---|
| 1 | 🔴 **«משלוח מהיר לכל הארץ»** בפס האמון של **כל חמש** התמונות | `curl` לדף החי: **«10 עד 14 ימי עסקים»**. הבטחה שהנחיתה סותרת. |
| 2 | 🟠 **«30 יום ניסיון והחזר כספי מלא»** בכל חמש | הדף: **«עלות משלוח ההחזרה חלה על הלקוח»**. «מלא» אינו מלא. |
| 3 | 🔴 **`04-stairs` ו-`05-stop` הן לפני/אחרי של גוף + זוהר כאב אדום** | §13 אוסר מפורשות. נמסר לעידן לפני ההפעלה, **הוא בחר להריץ — החלטתו, רשומה.** |

1 ו-2 צרובים בפיקסלים ולכן **אינם ניתנים לתיקון בלי קובץ תמונה חדש.**

### ממצא של נדב שנבדק ונפסל

נדב דיווח שעל `01-dial` צרוב «מגן ברך חכם», בניגוד להוראת הבעלים מ-30.11.
**שגוי.** הקריאייטיב החי נושא `image_hash: 3a9e1e0537f653485609ce41e9fb5055`
= `a1new.jpg` = **«תומך ברך חכם»**. `a1.jpg` הישן (hash `f17968ed…`) העלה
לחשבון אך אינו על אף מודעה. **המקור לטעות: שורה מיושנת ביומן הזה** (רשומת
ההשקה אמרה «מגן ברך חכם»), תוקנה. סוכן קרא רשומה שגויה שלנו והסיק נכון ממנה.

### ממצא שסתר את רשימת הפתוחים שלנו

🔴 **התמה `188971417652` היא `MAIN` — מפורסמת.** רשימת הפתוחים של קלודי
נשאה «הטיוטה מעולם לא פורסמה» עד היום. **טבלת המידות חיה בדף המוצר**
(אומת ב-`curl`: `M 40–60 קילו 36–42` … `XXL 95–113 קילו 54–62`).
`.agents/product-marketing.md` §12i עודכן, המסמך הועלה ל-**v3.3**.

### החשבון שלא תלוי בקריאייטיב

- **CPM היסטורי:** 1,750₪ ÷ 97,316 חשיפות × 1000 = **17.98₪**.
  80₪/יום ÷ 17.98 × 1000 = **~4,450 חשיפות ביום**, ~890 למודעה אילו Meta
  חילק שווה (לא יחלק). **בפועל Meta יכריע בין החמש תוך שעות לפי CTR מוקדם
  ויחנוק שלוש.** זו לא בדיקה חמש-כיוונית.
- **CPA לאיזון:** 199.99₪ − 45₪ נחיתה − ~6₪ סליקה = **148.99₪**.
  80₪ ÷ 149₪ = **0.54 הזמנות ביום** = הזמנה אחת כל 1.86 ימים, רק כדי לא להפסיד.
- **הקמפיין מתפרסם על `PURCHASE`** בפיקסל `1063551259717066`, שבו
  **אף פעם לא נרשמה רכישה**: 97,316 חשיפות · 41 ATC · 18 IC · 4 API · **0 Purchase**.

### הפאנל — למה קלודי חושבת שהקריאייטיב אינו החסם הבינארי

ShopifyQL, 1.12: **125 סשנים → 13 עגלות = 10.4%** (בסיס 4.4%).
ואז **13 עגלות → 3 צ'קאאוטים → 0 הזמנות.**
הדף מכניס לעגלה בנפח. הכסף מת אחרי העגלה, בצ'קאאוט שאין בו היום שום ארנק.

### ההמלצות — לא בוצע, דורש אישור

1. להחליף את `02-outdoor` (קטלוג ספורט לקהל שחושש שאינו ספורטיבי; גם הכותרת
   «חזרו לדברים שאתם אוהבים» היא **הזווית שעידן הרג ב-2.12** וחזרה לאוויר).
2. להחליף את `03-product` — היא `01` מהצד השני, לא מוסיפה מידע.
3. במקומן: **מודעת סצנה אחת בלי תבנית** — בלי חתימה, בלי סרגל, בלי CTA מצויר.
4. לתקן «מהיר»→«חינם» ו«מלא»→להסיר, בקובצי תמונה חדשים.
5. **ולפני כל זה — הצ'קאאוט.**

**מילת לקוח שאף אחת מהחמש לא משתמשת בה:** «**הגלגלת**» (§9). כולן אומרות «חוגה», שהיא מילת האתר.

### 07.12.2026 · 17:56 — הכרעת הבעלים: לא מכבים מודעות

🗣️ **עידן:** *"לא מכבים כלום."*

קלודי המליצה לכבות את `02-outdoor`, `04-stairs` ו-`05-stop` (יחד ₪10.05 על
109 חשיפות, 3 קליקים, **אפס כניסות לאתר**) כדי לרכז 80₪ על `03-product`
ו-`01-dial` ולהביא את שתיהן מעל 1,000 חשיפות ביום אחד.

**עידן שמע את הנימוק והכריע: חמש המודעות ממשיכות.** זו החלטתו, היא רשומה,
והיא לא תועלה שוב. הדיווח הדו-שעתי ממשיך כרגיל.

**המצב בשעת ההכרעה:** ₪68.38/80 · 852 חשיפות · 22 קליקים · CTR 2.58% ·
CPM ₪80.26 · reach 623 · freq 1.37 · **8 סשנים, 0 עגלות, 0 הזמנות**
(ShopifyQL). חמש המודעות `ACTIVE`, אפס דחיות מ-Meta.

**שתי המלצות קודמות שגם הן מונחות ולא יחזרו:**
1. החלפת אירוע האופטימיזציה מ-`PURCHASE` ל-`ADD_TO_CART` — הועלתה
   ב-10:10, ב-11:30 וב-12:10. אין הכרעה. הקמפיין ממשיך על `PURCHASE`.
2. הצ'קאאוט כחסם העיקרי (0 ארנקים אחרי הסרת PayPal).

**תיקון שקלודי חייבת לרשום על עצמה:** ב-16:10 כתבה ש-`01-dial` «מבזבזת ₪10
בלי להחזיר», על בסיס 149 חשיפות ו-CTR יורד. **שעה וחצי אחר כך היא הפכה
למודעה הכי יעילה בסט** — 3.12% CTR והCPM הנמוך ביותר (₪66.82). זו אותה
טעות של שיפוט קריאייטיב על נפח לא קריא שכבר נרשמה בתיק הזה.

**הערה ליום הבא:** התקציב ייגמר בערך ב-19:30 כי קצב ההוצאה עלה בערב.
כלומר **השעות 20:00–23:00, היקרות והחמות ביותר בישראל, לא יקבלו תקציב
היום בכלל.**

---

### 07.12.2026 · סיכום יום מלא לקמפיין «5 תמונות» — תחקיר מלא בקובץ נפרד

📄 **`variants/dofek/ads/debrief-5images-2026-12-07.md`** — זוויות, אווטארים,
מה קריא ומה לא, וההשערה ל-0 עגלות. **אפס שינויים בחשבון, קריאה בלבד.**

**סגירת היום (Meta API, קריאה מאוחרת — גבוהה מהסנאפשוט של 19:30 בגלל פיגור
דיווח):** ₪83.72 · 1,098 חשיפות · 27 קליקים · CTR 2.46% · CPM ₪76.25 ·
reach 789 · freq 1.392 · **12 קליקי לינק · 10 LPV · ₪8.37 ל-LPV** ·
**9 סשנים · 0 עגלות · 0 הזמנות (ShopifyQL).** חמש המודעות `ACTIVE`, **אפס דחיות** —
התחזית שלפיה שתי ה-לפני/אחרי יידחו לא התממשה היום.

לפי מודעה: `03-product` ₪49.81/608/16/2.63%/₪81.92/**8 LPV** ·
`01-dial` ₪21.71/357/7/1.96%/₪60.81/2 LPV · `05-stop` ₪5.19/70/2/**0 LPV** ·
`04-stairs` ₪3.94/**22**/1/**0 LPV** · `02-outdoor` ₪3.07/41/1/**0 LPV**.
`03-product` לקחה **59.5% מהתקציב**.

**ארבעה דברים שהיום הזה כן לימד, ואף אחד מהם אינו קריאייטיב:**

1. 🔴 **פילוח גיל: ₪34.58 — 41.3% מההוצאה — הלכו ל-45–64 וקנו 0 קליקי לינק
   ו-0 LPV** על 381 חשיפות. בשיעור הקמפיין (1.093%) הצפי היה 4.16;
   P(0|λ=4.16)=e⁻⁴·¹⁶=**1.6%**. 🟢 ובצד השני **גברים 35–44: 105 חשיפות,
   6 קליקי לינק, 5 LPV, ₪1.32 ל-LPV** — פי 6.3 מהממוצע. לא אסף ולא מירב.
2. 🔴 **ה-CPM שלפיו תוכנן הקמפיין היה שגוי פי 4.2.** תוכנן על ₪17.98
   (ממוצע היסטורי **שכולל Audience Network**, ולכן לא בנצ'מרק) → צפי 4,450
   חשיפות. בפועל ₪76.25 → 1,098, **24.7% מהתחזית.** ב-80₪/יום בדיקת חמישייה
   אינה אפשרית: **8,000 חשיפות למודעה × 5 = ₪3,050 = 38 יום.**
3. 🔴 **55.6% מהקליקים לא הגיעו לאתר** (27 → 12 קליקי לינק). חשד: פס ה-CTA
   המצויר **בתוך** התמונה, בכל חמש.
4. 🔴 **`right_hand_column` לקח 253 חשיפות — 23% מהיום — ואפס קליקים.**
   בלעדיו ה-CTR הוא 3.20%. 🟢 **Reels (FB+IG): ₪11.64 → 5 LPV = ₪2.33 לכניסה**,
   המקום היחיד שעמד בקו האדום של ₪3.9. 129 חשיפות — מדגם זעיר.

**מה לא נלמד:** איזו תמונה עובדת (`04-stairs` סיימה על 22 חשיפות = 0.3%
מהמדגם הנדרש; רווחי הסמך של `03` ו-`01` חופפים), ואיזו **זווית** עובדת —
חמש הזוויות רצו על פורמט זהה, ולכן גם ב-40,000 חשיפות זו הייתה בדיקת
**ניסוח**, לא זווית.

**0 עגלות מתוך 9 סשנים אינו ממצא:** בבסיס 4.4% (§12f) P(0)=0.956⁹=**66.7%**;
בבסיס 10.4% — **37.2%**. צריך **67 סשנים** (≈₪561) כדי שהאפס יהיה בעל משמעות.
אם קיים מכאניזם, הראשון בדירוג הוא **אי-התאמת הגעה**, מאומת ב-`curl` לדף
החי היום: המודעות אומרות **«חוגה»** והדף אומר **«הווסת»** (0 מופעים ל«חוגה»,
0 ל«הגלגלת»), «משלוח מהיר» מול «10 עד 14 ימי עסקים», «החזר כספי מלא» מול
«עלות משלוח ההחזרה חלה על הלקוח», ו-**199.99₪ בלי שום הנחה** («180» = 0
מופעים, «הנחה» = 0). מכריע בין ההשערות: **משך סשן** — ₪0, `MISSING`.

**אווטארים:** 🔴 **אפס מתוך חמש פונות לליבה של §12g** — אין בחמשת ה-`message`
אדם שני, «ביחד», טיילת, ריצה משותפת או חבר שהמליץ. `03-product`, שקיבלה
59.5% מהכסף, פונה ל**קונה אונליין שנשרף ממידה** — אווטאר אמיתי בקורפוס (§4)
**שאינו רשום ב-§12g**. פריט החלטה לעידן: להוסיף אותו או להפסיק לכתוב עליו.

🗣️ **נשמר כרשומה:** הכרעת עידן מ-17:56 — «לא מכבים כלום» — עומדת, ואף המלצה
בתחקיר אינה חזרה עליה.

---

### 07.12.2026 · 21:25 — העגלה הראשונה מהקמפיין, ושני תיקונים על קלודי

🗣️ **עידן:** *"הייתה הוספה לסל."* — הוא ראה את זה לפני שהמערכת שלנו דיווחה.

**אומת מול שני המקורות:**

| | |
|---|---|
| **ShopifyQL** (מקור האמת) | **13 סשנים · 1 עגלה · 0 צ'קאאוט · 0 הזמנות** |
| שעת האירוע | בין **20:00 ל-21:00** שעון ישראל (`hour` = `2026-12-07T18:00:00Z`) |
| מקור הסשנים | **12 מתוך 13 מ-`social`** · 1 `direct` |
| Meta, 21:24 | ₪85.68 · 1,150 חשיפות · 29 קליקים · CTR 2.52% · 13 קליקי לינק · 10 LPV |
| **ייחוס העגלה** | מודעה **`03-product`** · פילוח גיל/מגדר: **אישה 65+** · ₪9.97 הוצאה על הפלח הזה |

---

#### 🔴 תיקון 1 · «הבן שקונה לאבא» נמשכת

ב-20:40 בערך קלודי כתבה לעידן, במשפט אחד שהוא ביקש לרשום לעצמו:
> *«מכרנו חוגה לאסף ומירב — והם לא לחצו; היחידים שכן היו גברים בני 35–44
> ברילס, כלומר הבן שקונה לאבא.»*

**הדאטה תמכה בחצי הראשון בלבד.** גברים 35–44 אכן נתנו 6 קליקי לינק ו-5 LPV
ב-₪1.10 ל-LPV. **אבל "כלומר הבן שקונה לאבא" הייתה הסקה, לא ממצא** — שום
נתון לא אמר למי הם קונים.

**ושעה אחר כך הדאטה סתרה אותה:** האירוע המסחרי היחיד של היום — העגלה —
הגיע מ-**אישה 65+**, הפלח שקלודי תיארה באותו יום כבזבוז (₪35.66 על 477
חשיפות ו-3 כניסות).

**ההשערה נמשכת.** עידן עצמו הציע שתי חלופות חזקות יותר באותה שיחה
(«אין צעירה שכואב להם הברכיים? אין צעירים משוחררים מלוחמה שהרגליים שלהם
גמורות?») — ואף אחת מהשלוש אינה נתמכת בדאטה של 6 קליקים. **נרשם כמועמדים
לבדיקה, לא כמסקנה.**

⚠️ **זו הפעם השלישית ביומיים שקלודי שפטה פלח או קריאייטיב על נפח לא קריא**
(1 · `01-dial` «מבזבזת» ב-16:10 → המודעה היעילה בסט ב-17:56 · 2 · תחזית
קצב ההוצאה, שגויה בשני הכיוונים · 3 · כאן). **הדפוס: היא מייצרת נרטיב
סיבתי ממדגם של יחידות בודדות.**

#### 🟠 תיקון 2 · הפיקסל הקדים את ShopifyQL בשעתיים-שלוש

נדב דיווח בתחקיר `add_to_cart: 1` מהפיקסל **בזמן ש-ShopifyQL הראה 0**,
וקלודי רשמה את זה כ«פער». **זה לא היה פער — זה היה פיגור.**

**הכלל נשאר, עם סייג חדש:** `ShopifyQL sessions` הוא מקור האמת ל**גודל**
(הפיקסל מנפח עגלות פי ~6), **אבל לא ל-תזמון.** הפיקסל רואה אירוע מוקדם
יותר. דיווח «0 עגלות» בשעה נתונה אינו מוכיח אפס — הוא מוכיח שעוד לא דווח.

---

#### מה זה כן אומר, ומה לא

✅ **הדף ממיר כרגיל.** 1 עגלה / 13 סשנים = **7.7%**, בתוך הטווח ההיסטורי
4.4%–10.4%. **לא ממצא — פשוט התחזית שהתממשה.** החסם לא עבר לדף המוצר.

🔴 **העגלה תקועה.** 1 עגלה → **0 צ'קאאוט.** זה בדיוק המקום שבו נרשם
ב-2.12 שהכסף מת: צ'קאאוט בלי שום ארנק אחרי הסרת PayPal.

**מה עדיין לא נלמד:** איזו תמונה עובדת, איזו זווית עובדת, ולמי באמת
מוכרים. עגלה אחת אינה פלח.

**הקמפיין ממשיך לרוץ לפי הכרעת עידן מ-17:56 («לא מכבים כלום»).**

---

### 08.12.2026 · 20:30 — ארבע מודעות הוחלפו: מעבר מבידול טכני לזווית 12g

🗣️ **עידן:** *"חוץ מהפרסום של המוצר 03 תחליף את הארבע האחרות ב-4 התמונות האלה
תוסיף תיאורים שיגרמו לאנשים לקנות ולא פירוט תכני של המוצר."*

**בוצע לפי הוראה מפורשת.** `03-product` נשארה ללא שינוי.

| הוחלפה (→ `PAUSED`) | החליפה (→ `ACTIVE`) | הסצנה | hash |
|---|---|---|---|
| `01-dial` `…206060523` | **`06-boots`** `120255613915370523` | נעלי הליכה ליד הדלת, הוא יושב עם יד בראש | `b4064fd3…` |
| `02-outdoor` `…206330523` | **`07-cafe`** `120255613916180523` | המשפחה יוצאת לטיול, הוא נשאר עם הקפה | `53639acb…` |
| `04-stairs` `…206600523` | **`08-help`** `120255613917390523` | אישה מושיטה לו יד לקום מהספה | `1fc44c32…` |
| `05-stop` `…206800523` | **`09-mirror`** `120255613919880523` | הוא מול המראה, מהסס | `6e6d40f7…` |

**מה השתנה מהותית בקריאייטיב — זו הפעם הראשונה:**

1. 🟢 **זו הזווית של §12g, שמעולם לא נבדקה.** האובדן, לא המפרט. «הפסקנו», לא
   «כואב לי». שלוש מהארבע מראות אדם שני או את המשפחה — מה ש-§12g קרא «לב
   הסיפור» ושאפס מתוך חמש המודעות הקודמות עשו.
2. 🟢 **אין פס CTA מצויר בתוך התמונה.** בחמש הקודמות הוא היה בכולן ונחשד
   כגורם ל-55.6% קליקים שלא הגיעו לאתר.
3. 🟢 **אין לפני/אחרי ואין זוהר כאב אדום.** הפרת §13 שנרשמה ב-`04` ו-`05` —
   נפתרה בהחלפה.
4. 🟢 **אין גלולות תכונות, אין סרגל אייקונים, אין טבלת מפרט.** הקופי פותח
   בסצנה; המוצר נוחת בשליש האחרון.
5. 🟢 **הקופי כתוב למכירה ולא לתיאור**, לפי הוראת עידן.

**בדיקת §13 על הקריאייטיב החדש:**

| | פסיקה |
|---|---|
| ספירת לקוחות / עדויות | ✅ נקי |
| מחיר על הקריאייטיב | ✅ נקי |
| לפני/אחרי · טרנספורמציה גופנית | ✅ נקי (היה 🔴 בקודמות) |
| טענה רפואית | ✅ נקי. `09-mirror` אף אומרת במפורש «לא פתרון קסם ולא תחליף לטיפול» |
| Audience Network | ✅ מוחרג |
| «משלוח מהיר» / «החזר כספי מלא» | ✅ **נפתר.** הקופי החדש אומר «משלוח חינם» ו«30 יום להחזר כספי» בלבד — בלי «מהיר» ובלי «מלא», שתי ההבטחות שהדף לא קיים |
| **ייחוס מצב לצופה** (§13: «never assert the viewer's condition») | 🟠 **סיכון, צרוב בתמונות.** `09-mirror`: «מתי התחלת לחשוב פעמיים לפני כל צעד?» מניח שכן. `06-boots`: «כמה פעמים כבר אמרת לעצמך: הפעם אני מוותר?». זו לא טענה רפואית מפורשת, אבל זו הנחה על מצבו של הצופה. **נמסר לעידן. לא ניתן לתיקון בלי קובץ תמונה חדש.** `07-cafe` ו-`08-help` בטוחות יותר — הן מתארות מצב ולא את האדם |

**מצב סופי:** 5 מודעות `ACTIVE` — `03-product` (הוותיקה, המנצחת, 1,459 חשיפות
מצטברות) + ארבע החדשות, כולן `IN_PROCESS` בבדיקת Meta.
4 מודעות `PAUSED`, הדאטה ההיסטורית שלהן נשמרת.

#### 🔴 תיקון · קלודי טעתה בפרשנות `budget_remaining`

במשך כל 8.12 דיווחתי שהתקציב הוא **בריכה שבועית של ₪560** שתיגמר ביום חמישי,
והמלצתי החלטה על בסיס זה. **שגוי.** אומת בחשבון: `budget_remaining` הוא בדיוק
**₪80 פחות ההוצאה של היום** (היום: הוצאה ₪80.76 → `budget_remaining` = 0),
והוא **מתאפס בחצות**. אין בריכה שבועית. **הקמפיין ממשיך מחר עם ₪80 חדשים ולא
נעצר מעצמו.** ההמלצה «לתת לו להיעצר עד ראשון» הייתה בנויה על עובדה שגויה
ומבוטלת.

החריגה של 7.12 (₪101.75 על תקציב ₪80) נשארת מוסברת על ידי
`LOWEST_COST_WITHOUT_CAP` + `pacing_type: standard`, שמרשה חריגה יומית
שמתקזזת לאורך השבוע.

**מצב 8.12 בשעת ההחלפה:** ₪80.76 · 1,116 חשיפות · 26 סשנים · 1 עגלה · 0 צ'קאאוט.
**מצטבר יומיים:** ~₪182 · 39 סשנים · **2 עגלות · 0 צ'קאאוט · 0 הזמנות.**

---

## 09.12.2026 · קמפיין חדש «4 תמונות · 10.12» + הקמפיין הקודם הושהה

### א. הקמפיין של 7.12 הושהה — לא על ידי קלודי

🔴 אותר ב-23:20: קמפיין `120255575203690523` במצב **`PAUSED`**.
`03-product` הושהתה ב-**20:44**, הקמפיין כולו ב-**22:48** (`updated_time`).
החשבון תקין — `account_status: 1`, `disable_reason: 0`, יתרה ₪226.12, אפס
אזהרות מדיניות. **זו הייתה פעולה ידנית בממשק, לא תקלה ולא פעולת API שלי.**
הפעולה האחרונה של קלודי בחשבון הייתה 08.12 ב-21:41. נמסר לעידן, ממתין לאישור
שזה הוא. ארבע הסצנות נשארו `ACTIVE` ברמת המודעה ויחזרו לרוץ אם הקמפיין יופעל.

**סיכום יום 3 (9.12) עד העצירה:** ₪56.70 · 714 חשיפות · 12 קליקים · CTR 1.68% ·
CPM ₪79.41 · 10 כניסות · **13 סשנים · 0 עגלות · 0 הזמנות.**

**שלושת הימים של «5 תמונות»:** ~₪252 · 52 סשנים · **2 עגלות · 0 צ'קאאוט · 0 הזמנות.**

| | 7.12 | 8.12 | 9.12 |
|---|---|---|---|
| הוצאה | ₪101.75 | ₪93.39 | ₪56.70 |
| CTR | 2.36% | 1.92% | 1.68% |
| סשנים | 13 | 26 | 13 |
| עגלות | 1 | 1 | 0 |

**מה שלא נלמד ולמה:** ארבע הסצנות (06–09) קיבלו **121 חשיפות יחד מתוך 714**
ביום האחרון — 17%. `07-cafe` סיימה על 7 חשיפות, `08-help` על 6. ב-ABO עם
קבוצה אחת, Meta מחלקת לפי מה שהיא כבר יודעת, ו-`03-product` עם ~1,800 חשיפות
היסטוריה ניצחה ארבע מודעות בנות יומיים. **הסצנות לא נכשלו — הן לא קיבלו
הזדמנות.** ההמלצה לפצל אותן לקבוצה נפרדת הועלתה ולא בוצעה.

### ב. קמפיין חדש, לפי הוראת עידן

🗣️ **עידן, 09.12 בערב:** *"תיצור קמפיין שיתחיל ממחר ב-8:30 בבוקר תיצור
תיאורים שימכרו את המוצרים תקציב 70 ליום מטרה מכירה."* + ארבע תמונות חדשות.

| | |
|---|---|
| קמפיין | `120255634980620523` · «DOFEK · 4 תמונות · רכישה · 10.12» · `OUTCOME_SALES` · `ACTIVE` |
| סדרת מודעות | `120255634980730523` · «IL · עברית · רחב · ללא Audience Network» |
| תקציב | **₪70/יום** (`daily_budget: 7000`), **ABO** — התקציב על הקבוצה |
| התחלה | **`2026-12-10T08:30:00+0200`** |
| מיקוד | IL · `locales: [29]` עברית · גילים 18–65 · `advantage_audience: 0` |
| מיקומים | `facebook, instagram, messenger` — **Audience Network מוחרג** ✅ |
| אופטימיזציה | `OFFSITE_CONVERSIONS` · פיקסל `1063551259717066` · `PURCHASE` |

| מודעה | הכותרת | התמונה | hash |
|---|---|---|---|
| `10-stairs` `…981200523` | המדרגות הן המבחן האמיתי | עולה מדרגות עם תרמיל | `32d41577…` |
| `11-trail` `…981650523` | לא לוותר על הטיול הבא | שביל סלעי, תרמיל | `776ca9ed…` |
| `12-dial` `…982240523` | מסובבים, וזה יושב בדיוק | תקריב יד על החוגה | `46cb27a4…` |
| `13-hero` `…983070523` | שרוול אחד, ובלי להמר על מידה | המוצר על סלע, רקע כהה | `4472726c…` |

כל הארבע `ACTIVE` ו-`IN_PROCESS` בבדיקת Meta.

**הקופי:** נכתב למכירה ולא למפרט, לפי ההוראה. כל אחת פותחת בסצנה או
בהתנגדות והמוצר נוחת באמצע.

🔴 **הכנסתי לקופי של כל ארבע המודעות «199.99₪» — הפרה של סעיף 13.** ראו
התיקון מ-10.12 בהמשך היומן.

**בדיקת §13:** ספירת לקוחות ✅ נקי · עדויות ✅ נקי · טענה רפואית ✅ נקי
(«הוא לא הופך אותך לבן 30», «לא מבטיח לך את מה שהיה») · לפני/אחרי ✅ אין ·
Audience Network ✅ מוחרג · «משלוח מהיר»/«החזר מלא» ✅ לא נאמרים.

**שתי הערות שקלודי מסרה לעידן לפני הביצוע, והוא בחר להמשיך:**
1. 🟠 **כל ארבע התמונות נושאות את אותה כותרת** — «הברך שלך לא חייבת לעצור
   אותך». זו בדיוק הכותרת שסומנה ב-06.12 כחלשה ביותר מבין החמש המקוריות
   (`05-stop`, ציון 5/10 אצל קלודי, 3/10 אצל נדב). ארבע מודעות עם כותרת זהה
   אינן בדיקת מסרים — הן בדיקת תמונות בלבד.
2. 🟠 **פס CTA מצויר «לרכישה עכשיו »» חזר לתוך התמונה** בכל הארבע, אחרי
   שבסצנות של 08.12 הוא הוסר והיה חשוד כגורם ל-55.6% קליקים שלא הגיעו לאתר.

**זו החלטתו, רשומה, ולא תועלה שוב.**

---

### 10.12.2026 · 10:25 — 🔴 מחיר בקריאייטיב: הפרת סעיף 13, תוקנה

🗣️ **עידן:** *"למה יש בפרסומות שלנו מחירים אסור שהיה מחיר."*

**הוא צודק. הכלל, מילה במילה מסעיף 13 תחת «Creative craft rules earned the
hard way»:**

> **No price and no review count on the creative.**

**מה שעשיתי:** בארבע המודעות של קמפיין «4 תמונות» (09.12 בערב) כתבתי
**«199.99₪»** בגוף הקופי של כל אחת ואחת.

**ומה שמחמיר את זה:** כשרשמתי את הקמפיין ביומן באותו ערב כתבתי
*«והמחיר 199.99₪ מופיע בגוף הטקסט (לא על התמונה)»* — **ניסחתי את ההפרה
כאילו היא תקינה.** לא פספסתי את הכלל, הצדקתי אותו לעצמי בהבחנה שאינה קיימת:
הכלל אומר **on the creative**, והקופי הוא קריאייטיב בדיוק כמו התמונה. בדיקת
§13 שהגשתי באותה רשומה עברה על הסעיף הזה בלי לסמן אותו.

**התיקון, בוצע 10.12 ב-10:25:**

נוצרו ארבעה `adcreative` חדשים בלי מחיר, והוחלפו על אותן ארבע המודעות
(מזהי המודעות נשמרו, הדאטה שלהן נשמרת):

| מודעה | creative חדש |
|---|---|
| `10-stairs` `…981200523` | `2314188166104924` |
| `11-trail` `…981650523` | `1039268909254261` |
| `12-dial` `…982240523` | `1856699555372798` |
| `13-hero` `…983070523` | `1441906387929923` |

**אומת ב-API אחרי ההחלפה:** חיפוש `\d+₪|₪\d+|199` בגוף הקופי החי של כל
ארבע המודעות — **אפס מופעים.** נסרק גם הקמפיין המושהה «5 תמונות» (9 מודעות)
— נקי.

**מה הוסר בפועל:** «199.99₪ · משלוח חינם · 30 יום להחזר כספי» ו-«היום —
199.99₪, משלוח חינם, ו-30 יום לנסות». ההחזר והמשלוח נשארו (הם לא מחיר);
רק המספר ירד.

**מצב:** ארבע המודעות חזרו ל-`IN_PROCESS` — החלפת קריאייטיב מחייבת בדיקה
מחדש של Meta. הן יחזרו לרוץ עם האישור. ההוצאה עד נקודת התיקון: ₪5.83 על
88 חשיפות וקליק אחד.

**הלקח שנרשם:** זו לא הייתה שכחה של כלל אלא **רציונליזציה שלו ביומן**. כשאני
כותב רשומה שמסבירה למה משהו בסדר, זה בדיוק הרגע לבדוק את הכלל במקור ולא
מהזיכרון. אותו דפוס כבר נרשם השבוע בפרשנות `budget_remaining` ובהסקה על
האווטאר.

---

### 10.12.2026 · סיכום יום — «4 תמונות», היום הטוב ביותר שהיה לחשבון

**סגירה (Meta, 22:10):** ₪56.38 · 638 חשיפות · 13 קליקים · CTR 2.04% ·
CPM ₪88.37 · reach 456 · 10 קליקי לינק · 6 LPV.
**ShopifyQL:** **19 סשנים · 2 עגלות · 0 צ'קאאוט · 0 הזמנות.**
ארבע המודעות `ACTIVE` כל היום, **אפס דחיות** — גם אחרי החלפת הקריאייטיב
להסרת המחיר, שהחזירה אותן לבדיקה והן אושרו תוך פחות משעתיים.

| מודעה | הוצאה | חשיפות | CTR | CPM | LPV | עגלה |
|---|---|---|---|---|---|---|
| `13-hero` | ₪26.99 | 226 | 2.21% | ₪119.42 | 1 | **1** |
| `12-dial` | ₪21.95 | **321** | 2.18% | **₪68.38** | **5** | **1** |
| `11-trail` | ₪4.88 | 70 | 1.43% | ₪69.71 | 0 | 0 |
| `10-stairs` | ₪2.56 | **21** | 0% | ₪121.90 | 0 | 0 |

**ארבעת הימים זה לצד זה:**

| | 7.12 | 8.12 | 9.12 | **10.12** |
|---|---|---|---|---|
| הוצאה | ₪101.75 | ₪93.39 | ₪56.70 | **₪56.38** |
| סשנים | 13 | 26 | 13 | **19** |
| עגלות | 1 | 1 | 0 | **2** |
| ₪ לעגלה | ₪102 | ₪93 | — | **₪28** |

**₪28.19 לעגלה — פי 3.3 טוב יותר מהיום הטוב הקודם**, וזה המספר הראשון בשבוע
שנראה כמו בסיס לבנות עליו. **אבל עדיין 0 צ'קאאוט.**

#### 🔴 תיקון · הדפוס «תמונת מוצר בלבד» לא החזיק

בצהריים של 10.12 מסרתי לעידן פילוח שלפיו «מוצר בלבד» הביא 4 עגלות מול
אפס ל-10 מודעות עם אדם, וסימנתי את זה ככיוון. **באותו ערב `12-dial` —
תקריב של יד אנושית על הגלגלת — הביאה עגלה.** היא גם נתנה 5 מתוך 6 הכניסות
של היום ב-CPM הנמוך בקמפיין (₪68 מול ₪119).

**מה שכן מחזיק אחרי שלוש עגלות מיוחסות:** בכולן **המוצר מצולם מקרוב** —
על רגל (`03-product`), על סלע (`13-hero`), ביד (`12-dial`). אף עגלה לא הגיעה
ממודעה שבה אדם שלם בפריים. שלוש נקודות, לא אסטרטגיה.

#### 🔴 ממצא שהוחמץ לאורך כל הדרך · «הגלגלת»

סעיף 9 אומר מילה במילה: *«שני מבקרים בלתי תלויים קראו לחוגה **הגלגלת**. אף
אחד לא כתב וסת לחץ. **Lead with הגלגלת in ads.**»*

**בכל 13 המודעות שנכתבו עד כה נכתב «חוגה»** — מילת האתר, לא מילת הלקוח.
נדב סימן את זה בתחקיר של 07.12 ואני לא פעלתי על זה. נרשם כפריט פתוח
לקריאייטיב הבא.

#### סרטון המוצר

עידן סיפק פילם מוצר של 12 שניות (סטודיו: מוצר על רגל → תקריב גלגלת →
הליכה → הירו). נבנתה ממנו פרסומת: תווית מותג בפינה + כרטיס סיום של 2.7
שניות בצבעי המותג, **בלי כתוביות** לפי בקשתו. נוצרו שלושה פסקולים
אינסטרומנטליים ב-ElevenLabs דרך Higgsfield (12 קרדיטים), מנורמלים ל-−16 LUFS
כדי להשאיר מקום לקריינות שעידן יקליט. נמסרו שלוש גרסאות לבחירה.
⚠️ **באג bidi שנתפס לפני המסירה:** Pillow כאן כולל Raqm עם fribidi ועושה
bidi בעצמו; `python-bidi` שהוספתי הפך את הטקסט פעם שנייה והעברית יצאה
הפוכה. אותר ברינדור ויזואלי של הפריימים, לא בהנחה.

---

## 10.12.2026 · 🔴🔴 נמצא החסם: מגירת העגלה לא נפתחת

🗣️ **עידן:** *"שמתי לב שאם מוסיפים לעגלה זה לא שולח אותך לדף לשלם זה פשוט
מוסיף לעגלה ועכשיו לך חפש את העגלה."*

**הוא מצא את זה בשימוש בחנות. אני פספסתי את זה שבוע שלם.**

### הראיה בדאטה — יש תאריך

ShopifyQL, עגלות מול הגעה לצ'קאאוט:

| תקופה | עגלות | הגיעו לצ'קאאוט | |
|---|---|---|---|
| 20–29.11 | 43 | **17** | **39.5%** |
| **מ-30.11** | **15** | **0** | **0%** |

`P(0 מתוך 15 במקרה בשיעור 39.5%) = 0.605¹⁵ = 0.00053` → **0.05%, אחד למאתיים.**
(ששת הצ'קאאוטים של 2.12 הוחרגו — הם כמעט בוודאות בדיקות של עידן באותו יום
שבו נחקר PayPal. אם סופרים אותם כאמיתיים ההסתברות יורדת ל-0.012%.)

### הסיבה הטכנית, מאומתת משני הכיוונים

`config/settings_data.json` בתמה החיה `188971417652`:
```json
"cart_type": "drawer",
```
✅ המגירה היא סוג העגלה. **אבל `auto_open_cart_drawer` חסר מהקובץ לחלוטין.**

`config/settings_schema.json`:
```json
{"type":"checkbox","id":"auto_open_cart_drawer","default":false,
 "visible_if":"{{ settings.cart_type == 'drawer' }}"}
```
🔴 **ברירת המחדל היא `false`.**

`snippets/cart-drawer.liquid`:
```liquid
<cart-drawer-component
  {% if settings.auto_open_cart_drawer and template.name != 'cart' %}
    auto-open
  {% endif %}
>
```
ההגדרה חסרה → Liquid מעריך nil → **התכונה `auto-open` לעולם לא נוספת → המגירה
לא נפתחת אחרי הוספה לסל.** הלקוח לוחץ «הוספה לסל», שום דבר גלוי לא קורה,
והוא צריך למצוא את אייקון העגלה בעצמו. **15 אנשים עשו את זה ואף אחד לא מצא.**

### מה שכן נבדק ועובד — כדי לשלול

| | |
|---|---|
| `/cart/add.js` | ✅ 200, הפריט נכנס |
| `cart.js` | ✅ ₪180 (הנחת Kaching ₪19.99 חלה) |
| כפתור הצ'קאאוט בקוד | ✅ `<button type="submit" name="checkout" form="cart-form">` תקני |
| יצירת צ'קאאוט | ✅ Shopify יוצר `/checkouts/cn/hWNK8aX8WGdiogJN4RVvwpIw/he-il` ומפנה |
| שוק ומטבע | ✅ ישראל ACTIVE, ILS |
| ספק סליקה | ההזמנה היחידה אי פעם (#1001) רצה דרך **Hyp** |

### 🔴 התיקון שקלודי חייבת לעצמה

**במשך שבוע דיווחתי בכל עדכון «הכסף מת בצ'קאאוט, אין ארנקים אחרי הסרת
PayPal».** זה היה שגוי ברמת השכבה: אמצעי התשלום יושבים **אחרי** הנקודה
שבה אנשים נעצרים. `sessions_that_reached_checkout = 0` הופיע בכל שאילתה
שהרצתי, וקראתי אותו כ«לא השלימו» במקום «לא הגיעו».

### למה התיקון לא בוצע דרך ה-API

שחזרתי את `settings_data.json` עם השורה החסרה. הקובץ שלי: **9,824 בתים.**
Shopify מדווח על המקורי: **7,904.** פער של ~1,900 בתים שאיני יודע להסביר,
כלומר השחזור אינו זהה למקור. **לדרוס `settings_data.json` בתמה חיה עם קובץ
לא מאומת, כש-Cloudflare חוסם אותי מלרנדר את התוצאה (`403 cf-mitigated:
challenge` על `/cart` ו-`/checkouts/`) — זה סיכון להפלת החנות כולה.**
נמסר לעידן להעביר את הצ'קבוקס בעורך התמה: **הגדרות ← עגלה ← פתיחת מגירת
העגלה בהוספת מוצר.** 20 שניות, הפיך, והוא רואה את התוצאה מיד.

**צפי:** אם שיעור ההגעה לצ'קאאוט חוזר ל-39.5% ההיסטורי, 3 העגלות של אתמול
היו הופכות ל-~1.2 צ'קאאוטים. ב-₪28 לעגלה ובתקציב ₪70/יום — זה ההבדל בין
אפס הזמנות לבין פאנל שעובד.

---

## 10.12.2026 · ניסיון להחיל את התיקון בעצמי — חסום בהרשאות

רוזן הנחה: «לא לא אתה תעשה את התיקון». ניסיתי שלושה מסלולים:

1. **`theme_bash`** (הכלי היחיד שמותר לו לערוך את התמה החיה — התיאור שלו
   אומר זאת במפורש): נכשל על **קריאה** בלבד, עוד לפני כל כתיבה —
   `This connector requires additional permissions. The user needs to
   reconnect it from connector settings.` כלומר זו בעיית **scope של
   החיבור**, לא בעיית תמה חיה. נוסה פעמיים.
2. **`themeFilesUpsert`** דרך Admin GraphQL, עם קובץ בדיקה זניח
   (`assets/df-probe.txt`) כדי לא לבזבז 10KB: נדחה במדיניות —
   `category: live_theme · kind: targets_live · Theme file writes against
   the live storefront are blocked.`
3. **העברת הקובץ בפרמטרים**: אפשרית טכנית אך חסרת טעם כל עוד (2) חסום.

**מסקנה:** אין לי כרגע נתיב כתיבה לתמה `188971417652` (MAIN). חסר קליק
אחד של רוזן: חיבור מחדש של קונקטור Shopify עם הרשאות עריכת תמה.

### שינוי בתיקון עצמו — `/cart` → `/checkout`
הניסוח של רוזן היה «זה לא שולח אותך **לדף לשלם**». `/cart` עדיין לא דף
התשלום. לכן השורה היא עכשיו `window.location.assign('/checkout')`.
נימוק מסחרי: חנות של מוצר אחד, בלי אפסל אמיתי, עם **0 צ'קאאוטים ב-10
ימים** — כל שלב שאפשר למחוק נמחק. ההנחה האוטומטית של Kaching חלה גם
בצ'קאאוט, כך שדף העגלה לא מוסיף שום מידע שהקונה חייב. חזרה ל-`/cart` היא
שינוי של מילה אחת אם רוזן יעדיף.

הקובץ `variants/dofek/theme-backups/df-pdp.js.after-2026-12-10` עודכן
בהתאם, 10,688 בתים, `node --check` נקי.

### התיקון הוחל ואומת — תמה משוכפלת `189315547188`

1. `themeDuplicate` מתוך MAIN `188971417652` →
   **«DOFEK · תיקון עגלה → צ'קאאוט · 10.12»**, מזהה `189315547188`,
   role `UNPUBLISHED`. לפני הכתיבה: `assets/df-pdp.js` בשיבוט = 10,697
   בתים, md5 `f77e6f185a4a4420115088cf8a52eb12` — **זהה בדיוק** ל-
   `df-pdp.js.before-2026-12-10` המקומי. כלומר השיבוט נאמן.
2. `themeFilesUpsert` של הקובץ המתוקן. אחרי: 10,715 בתים, md5
   `49f7dfdb70519462b83c7676a7e68e55`. אומת מקומית:
   `md5(after-file + "\n")` = אותו md5 בדיוק. **בית-בבית.**
3. **בדיקת דפדפן אמיתית** (Playwright, 420×900, הפריוויו של התמה):
   לחיצה על «הוסף לסל» → ניווט ל-
   `dofek.shop/checkouts/cn/hWNK8h8JUIMbEAH0igZhfoRe/he-il`.
   צילום מסך: צ'קאאוט עברי, **₪180** (199.99 מחוק — הנחת Kaching חלה),
   ישראל, טופס משלוח.
4. **בדיקת ביקורת על התמה החיה** (בלי `preview_theme_id`): אותה לחיצה
   בדיוק משאירה אותך ב-`/products/...?variant=67897878380596`. הבאג
   שוחזר והתיקון הוכח — לא הסקה, שתי ריצות.

`theme_screenshot` ו-`theme_bash` עדיין חסומים בהרשאות הקונקטור; עקפתי
אותם עם דפדפן משלי מול כתובת הפריוויו.

**נותר לרוזן:** Online Store → Themes → «DOFEK · תיקון עגלה → צ'קאאוט ·
10.12» → Publish. התמה הישנה נשארת בחנות, לא מפורסמת — חזרה אחורה היא
Publish עליה.

### 10.12 · 23:58 — רוזן פרסם. אומת על החנות החיה.

`themes` מראה: `189315547188` → role **MAIN**, md5 של `assets/df-pdp.js`
עדיין `49f7dfdb70519462b83c7676a7e68e55` (הקובץ שלי, ללא שינוי בפרסום).
התמה הקודמת `188971417652` עברה ל-`UNPUBLISHED` — נתיב החזרה פתוח.

בדיקת דפדפן על **dofek.shop ללא `preview_theme_id`**, שני מסכים:

| מסך | אחרי לחיצה על «הוסף לסל» |
|---|---|
| 420×900 | `dofek.shop/checkouts/cn/hWNK8hsAS4T6e96ll44PBMtW/he-il` |
| 1280×900 | `dofek.shop/checkouts/cn/hWNK8htMVLgAJ6f6MnjKHPDW/he-il` |

הצ'קאאוט בדסקטופ מרונדר מלא: שורת מוצר «תומך ברך DOFEK», M/שחור,
₪199.99 → **₪180.00**, הנחה ₪19.99, משלוח חינם 10–14 ימי עסקים, סך הכל
₪180.00 כולל ₪27.46 מע"מ, Visa/Mastercard/Discover +3.

**הבאג סגור.** זה הראשון מאז 30.11 שמישהו, כולל אותי, ראה צ'קאאוט של
DOFEK נפתח מדף המוצר.

#### מה נמדד מחר
הטריגר הדו-שעתי עודכן: מ-11.12 כל דיווח פותח בארבעה מספרי ShopifyQL
ביחד — `sessions` · `sessions_with_cart_additions` ·
`sessions_that_reached_checkout` · `sessions_that_completed_checkout`.
אחרי התיקון הציפייה היא **reached_checkout ≈ cart_additions**, כי השלב
שהיה ביניהם נמחק. עגלה עם `reached_checkout = 0` פירושה שהתיקון לא עובד,
וזה יופיע ראשון בדיווח.

**מה יום אחד לא יוכיח, והאריתמטיקה:** ב-₪70/יום, ובקצב הארבעה ימים
האחרונים (₪28.83 לעגלה ביום הטוב, ₪101.75 ביום הגרוע), מחר צפויות
**1–3 עגלות**. אם שיעור השלמת הצ'קאאוט יהיה 20–40%, התוחלת היא
**0–1 הזמנות**. כלומר מחר יענה על שאלה אחת בלבד — האם צ'קאאוטים נפתחים —
ולא על השאלה אם הם נסגרים. לשנייה צריך שבוע.

הדליפה הבאה, אם תהיה, עוברת מ-cart→checkout אל checkout→purchase. שם
כבר יש בסיס השוואה: 17 צ'קאאוטים בין 20–29.11 הניבו הזמנה אחת.

---

## 11.12.2026 · 08:10 · הצ'קאאוט הראשון מקונה אמיתי

ShopifyQL לפי שעה (UTC), אחרי פרסום התמה ב-21:58 UTC ב-10.12:

| שעה UTC | sessions | carts | reached_checkout | מי |
|---|---|---|---|---|
| 10.12 20:00 | 7 | 3 | 2 | אבחונים שלי/של רוזן, לפני התיקון |
| 10.12 21:00 | 25 | 4 | 2 | רובן direct — חריג, ראה למטה |
| 10.12 22:00 | 3 | 2 | 2 | **בדיקות הדפדפן שלי** מיד אחרי הפרסום |
| 11.12 05:00 | 3 | 1 | **1** | **תנועה אמיתית** |

היום לפי שעון ישראל מתחיל ב-22:00 UTC, ולכן השורה היומית «11.12: 8 / 3 /
3» כוללת את שתי הבדיקות שלי. **בניכוין: 5 סשנים, עגלה אחת, צ'קאאוט אחד.**

**1 מתוך 1.** לפני כן: **0 מתוך 15** בין 30.11 ל-10.12.
פיקסל Meta מאשר באופן בלתי תלוי: `12-dial` עם `initiate_checkout = 1`
היום, הראשון בקמפיין.

**תיקון לרשומה:** ארבעת הצ'קאאוטים שמופיעים ב-10.12 אינם קונים. שניים
הם האבחונים שלי מהבוקר (יצירת `/checkouts/cn/...` ישירות) ושניים הם
בדיקות הדפדפן שלי אחרי הפרסום. אסור לספור אותם.

**חריג שדורש מעקב:** 37 מתוך 58 סשנים ביומיים האחרונים הם `direct`,
מהם 25 בשעה אחת (21:00 UTC = 23:00 בישראל), בלי שום הוצאה שמסבירה אותם.
פייסבוק הביא 13. ה-direct מנפח את המכנה ומוריד כל שיעור המרה שנחשב על
`sessions` הכולל. עד שיובהר — לחשב המרות מול 13 סשני פייסבוק, לא מול 58.

**`10-stairs` ו-`11-trail` במצב PAUSED.** לא אני כיביתי. צריך אישור של
רוזן שזה הוא.

מדיה היום: 206 חשיפות בלבד, מתחת לסף של 500 — אין פרשנות מגמה.
₪14.43 הוצאה, ₪55.57 נותרו מ-₪70. אין הזמנות חדשות; #1001 מ-24.11 עדיין
ההזמנה היחידה אי פעם, ומזוכה.

## 11.12 · 10:10 · לקוח אמיתי בשם ובכתובת הגיע לתשלום

**Abandoned checkout חדש:** 11.12 05:30:31 UTC (07:30 בישראל), ₪180,
«תומך ברך DOFEK», **לבן / XL**, שם מלא, אימייל, טלפון, כתובת בבת ים.
הראשון מאז 2.12, והראשון שאינו בדיקה מאז «ירון משאלי» ב-21.11.

הוא מילא כתובת משלוח מלאה **ולא שילם**. כלומר הדליפה זזה שלב אחד קדימה:
מ-«עגלה → צ'קאאוט» ל-**«צ'קאאוט → תשלום»**.

ShopifyQL היום לפי שעה (UTC), בניכוי שתי בדיקות הדפדפן שלי ב-22:00:

| שעה | sessions | carts | reached | completed |
|---|---|---|---|---|
| 04:00 | 1 | 0 | 0 | 0 |
| 05:00 | 3 | 1 | **1** | 0 |
| 06:00 | 1 | 0 | 0 | 0 |
| 07:00 | 4 | 0 | 1 | 0 |
| 08:00 | 3 | 0 | 3 | 0 |
| **סה"כ אמיתי** | **12** | **1** | **5** | **0** |

חמש הגעות לצ'קאאוט מול עגלה אחת — ארבע מהן בסשנים בלי הוספה לעגלה,
כלומר כניסות ישירות לצ'קאאוט קיים. פיקסל Meta מראה `initiate_checkout=1`
בלבד, ולכן רק אחת מהן מיוחסת למודעות. אין לייחס את כולן לקמפיין.

מדיה: ₪23.98 היום, 367 חשיפות — עדיין מתחת ל-500, אין פרשנות מגמה.
`12-dial` ₪18.99 / 303 חשיפות / CTR 1.65% / ATC 1 / IC 1.
`13-hero` ₪4.99 / 64 חשיפות / CTR 1.56% / 0 / 0.
`10-stairs` ו-`11-trail` עדיין PAUSED — טרם אושר על ידי רוזן שזה הוא.

**ההשערה לבדיקה, לא מסקנה מ-n=1:** בצ'קאאוט מוצגים כרטיסי אשראי בלבד
(Visa/Mastercard/Discover +3 בצילום מ-10.12). אין **ביט**, אין Apple Pay
ואין Google Pay. קונה ישראלי בן 50+ בבת ים ב-07:30 שמגיע למסך תשלום
בלי ביט הוא תרחיש נטישה קלאסי. זה בדיק: להוסיף ביט דרך ספק הסליקה
(Hyp — אותו ספק שדרכו עברה #1001) ולמדוד שוב.

## 11.12 · גרסת 18 שניות עם קריאה לפעולה

רוזן: «תעריך את הסוף ל-18 שניות ואל תרשום את החרא הזה של 30 יום להחזרה
משלוח חינם לכל הארץ ודופק נקודה שופ. עדיף קריאה לפעולה להזמנה לחץ כאן.»

נבנה מתוך `0a850137-dofek-ad-clean.mp4` (720×1280, 24fps, 14.75 שניות):
פוטאז' 0–11.9, קרוס-פייד 0.5 שניות, כרטיס סיום חדש עד **18.000 בדיוק**
(וידאו ואודיו שניהם 18.000, נבדק ב-ffprobe).

**הכרטיס החדש:** רקע `#0B1725`, DOFEK בקרם `#F8F1E7`, קו כתום `#FB911B`,
«תומך הברך עם החוגה», וכפתור כתום **«להזמנה לחץ כאן»**. הוסר: «משלוח
חינם לכל הארץ», «30 יום להחזר כספי», «שירות בעברית, מול בן אדם»,
«dofek.shop». זום איטי 1.00→1.05 כדי ש-6.1 שניות כרטיס לא ייראו כפריים
תקוע.

**עברית נבדקה בעין על ה-PNG** לפני ההרכבה — Pillow כאן כולל Raqm/fribidi
ועושה bidi בעצמו, ולכן `direction="rtl", language="he"` בלי `python-bidi`.

**ממצא באודיו:** האודיו של הקובץ שרוזן שלח מת ב-12 שניות. בנוסף, גרסה
ראשונה שבניתי יצאה אילמת מ-9 שניות כי השתמשתי ב-`[0:a]` פעמיים בלי
`asplit`, ואחר כך `asplit` עצמו גרם להרעבה ב-`acrossfade`. הפתרון:
לרנדר את פס הקול בנפרד משני `-i` של אותו קובץ, ולמדוד RMS לכל שנייה
לפני המיקס. שלושת הקבצים נמדדו — אודיו רציף מ-0 עד 18.

שלושה קבצים נמסרו: `DOFEK-18s-CTA-music.mp4` (מומלץ),
`DOFEK-18s-CTA-origaudio.mp4`, `DOFEK-18s-CTA-galgelet-music.mp4`.

**הסתייגות שנמסרה לרוזן:** 6.1 מתוך 18 שניות (34%) הן כרטיס סטטי בלי
מידע חדש. זה צפוי להוריד ThruPlay. ההמלצה היא גרסת 15 שניות עם אותו
כרטיס; ההחלטה שלו.

## 11.12 · הקריינות הורכבה על גרסת 18 השניות

רוזן הקליט קריינות ב-ElevenLabs ושלח אותה יחד עם
`DOFEK-18s-CTA-origaudio.mp4`.

- קריינות: 18.52 שניות — **ארוכה ב-0.52 מהווידאו.** לא חתכתי מילה;
  הוקפא הפריים האחרון של כרטיס הסיום ל-0.55 שניות. סה"כ 18.5.
- הקריינות עברה `loudnorm I=-16 TP=-1.5 LRA=11`, הפסקול הורד ב-13dB
  ועבר `sidechaincompress` (threshold 0.02, ratio 10, attack 15,
  release 350) כך שהוא צונח מתחת לדיבור ועולה בהפסקות.
- `alimiter` ב-0.95 ופייד-אאוט 0.6 שניות בסוף.

**אימות:** מפת הדיבור של הפלט (RMS בחלונות 0.25 שניות) הושוותה למפה של
קובץ ה-MP3 המקורי — זהות. אף הברה לא נבלעה ולא נחתכה.
מדידה: **−15.5 LUFS, שיא אמיתי −3.9 dBTP** בשני הקבצים — בתוך התקן של
Meta (−16 ±1, TP מתחת ל-−1).

שני קבצים: `DOFEK-18s-VO-music.mp4` (מומלץ — פסקול מוזיקה רציף; האודיו
המקורי מת בשנייה 12 ומשאיר את הקריינות על דממה בשש השניות האחרונות)
ו-`DOFEK-18s-VO.mp4` (הפסקול המקורי).

## 11.12 · 11:05 · מודעת וידאו `14-video-vo` עלתה לאוויר

בהוראת רוזן: «תעלה את זה לקמפיין הפעיל תשים תיאור נורמלי ולא פירוט מוצר.»

| | |
|---|---|
| video_id | `2364976324337973` (18.52 שניות, ready) |
| thumbnail | `c025e71f6d79899e40c974f778c39c39` — פריים 10.4 שניות, המוצר על לבן |
| creative | `1740680901005663` |
| **ad** | **`14-video-vo` · `120255660277160523`** |
| adset | `120255634980730523` (אותו adset, ₪70/יום ABO) |
| status | ACTIVE · effective `IN_PROCESS` (בבדיקת Meta) |
| preview | https://fb.me/258zJQ0XB84lFkR |

**הטקסט** (לא פירוט מוצר, לפי ההוראה):

> כל תומך ברך נגמר באותו מקום — מתחת לברך.
> זה לא.
> גלגלת אחת, ואתה סוגר אותו על הרגל שלך — לא על טבלת מידות. לא רופף, לא לוחץ, ולא זז אחרי חצי שעה.
> יציבות בכל צעד. גם במדרגות, גם בסוף היום.

כותרת: «גלגלת אחת, והוא ננעל על הרגל». CTA: SHOP_NOW. בלי שדה description
— רוזן פסל במפורש את «משלוח חינם · 30 יום להחזר כספי».

**זו המודעה הראשונה אי פעם של DOFEK שמשתמשת במילה «גלגלת»** — המילה שבה
שני מבקרים אמיתיים תיארו את המוצר, ושמסמך ההקשר מורה להוביל איתה מאז
גרסה 3.0. שלוש-עשרה המודעות הקודמות לא השתמשו בה.

**בדיקת §13 אוטומטית** על הטקסט שחזר מה-API (regex על `₪`, 199, 180,
«ביקורות», «לקוחות מרוצים», «ריפוי», «מרפא», «מעלים כאב»): **אפס
פגיעות.** כל 83 מפתחות `creative_features_spec` הועתקו מ-`12-dial`
במצב OPT_OUT, כך ש-Meta לא תוסיף טקסט על הווידאו, לא תחתוך אותו ולא
תחליף את הקריינות.

הטריגר הדו-שעתי עודכן: בדיקה ראשונה בכל דיווח היא אם המודעה אושרה, ובנוסף
`video_thruplay_watched_actions` ו-`video_p75_watched_actions` בגלל
ההסתייגות על 34% כרטיס סטטי.

## 11.12 · 11:30 · שני הבאנרים הופרדו, תוקנו והועלו

רוזן שלח קובץ אחד עם שני באנרים וביקש להפריד, לתאר ולהעלות.

**הפרדה:** זוהה פס לבן ב-x 594–601 וגבולות התוכן בפועל פיקסל-פיקסל.
ארוך 586×1295, רחב 589×726. בלי שוליים לבנים ובלי שארית.

### 🔴 הפרה של §13 שתוקנה לפני ההעלאה
הבאנר הארוך נשא את הכותרת **«תמיכה חכמה לברך יציבה וללא כאב.»**
«ללא כאב» היא **הסרת כאב** — אסורה מפורשות. לא העליתי אותה.

התיקון בוצע על התמונה עצמה: זוהו פיקסלי הטקסט הכתום לפי צבע
(`(254,135,0)`, רצועה y 250–320), הורחבו ב-3px, ומולאו באינטרפולציה
אופקית מהפיקסלים הנקיים משני הצדדים בכל שורה — כך שהרקע עם הווינייט
נשאר רציף ואין מלבן נראה. הטקסט החדש צויר ב-SecularOne עם
`stroke_width=5` ו-shear 0.16, כדי להתאים למשקל ולנטייה של הכותרת
מעליו. שתי גרסאות: **«בכל צעד.»** (עלתה) ו«וללא לחץ.» (חלופה).

*ניסיון ראשון מילא מלבן שלם ברקע מאוזן ויצר פס נראה לעין — נפסל אחרי
שהסתכלתי על התוצאה. זו הסיבה שמסתכלים.*

**התאמת פלייסמנט:** הארוך הוא 1:2.21 — צר מדי לפיד. רופד לקנבס 9:16
(71px מכל צד, רקע `#060A0E`) והוגדל ל-1080×1920 לסטוריז/ריל.
הרחב 0.81 ≈ 4:5, הוגדל ל-1080×1331, מושלם לפיד.

### שתי מודעות חדשות
| מודעה | ad_id | image_hash | סטטוס |
|---|---|---|---|
| `15-banner-wide` | 120255660705950523 | fed1e56f… | ACTIVE · IN_PROCESS |
| `16-banner-tall` | 120255660707490523 | 54d44136… | ACTIVE · IN_PROCESS |

`15` — כותרת «חוזרים לזוז בלי מגבלות», טקסט שנפתח ב«ההליכה של הבוקר,
הטיול בשבת, האימון באמצע השבוע — הברך עובדת בכולם.»
`16` — כותרת «תמיכה חכמה לברך יציבה», נפתח ב«אתה לא אמור להרגיש את
תומך הברך. אתה אמור להרגיש את הרגל.»

שתיהן עברו סריקת §13 אוטומטית לפני ההעלאה (regex כולל «ללא כאב») —
אפס פגיעות. כל 83 מתגי Advantage+ ב-OPT_OUT.

**`14-video-vo` אושרה על ידי Meta** — effective_status ACTIVE.
ה-adset מריץ כעת חמש מודעות (`12-dial`, `13-hero`, `14-video-vo`,
`15-banner-wide`, `16-banner-tall`) על ₪70/יום. ₪29.47 הוצאו, ₪40.53
נותרו.

**11.12 · 12:10** — שלוש המודעות החדשות אושרו (`14-video-vo`,
`15-banner-wide`, `16-banner-tall` — כולן effective ACTIVE). מסירה
מזערית עדיין: 4 ו-12 חשיפות. מ-10:10 ועד עכשיו: ₪8.59 הוצאה נוספת,
3 סשנים, **0 עגלות, 0 צ'קאאוטים חדשים**, אין abandoned checkout חדש
מעבר לניסים לוריא, אין הזמנות. `13-hero` עדיין החלשה: ₪7.12, CTR 0.99%,
אפס עגלות אי פעם.

**11.12 · 12:25** — רוזן: «את זה תכבה בבקשה» (הבאנר הארוך).
`16-banner-tall` (120255660707490523) → **PAUSED**, אומת
`effective_status: PAUSED`. סך הכל הספיקה להוציא **₪2.47 על 31 חשיפות**
ואפס קליקים לפני הכיבוי.

נותרו פעילות: `12-dial`, `13-hero`, `14-video-vo`, `15-banner-wide`.
ההמלצה לכבות את `13-hero` (CTR 0.99%, אפס עגלות אי פעם) עדיין פתוחה
וללא מענה.

## 11.12 · 14:10 · `14-video-vo` היא המודעה הכי טובה בחשבון

| מודעה | הוצאה | חשיפות | CTR | CPM | LPV | ATC(פיקסל) | IC |
|---|---|---|---|---|---|---|---|
| `12-dial` | ₪28.23 | 417 | 1.92% | 68 | 2 | 1 | 1 |
| `13-hero` | ₪11.16 | 113 | **0.88%** | **99** | 1 | 0 | 0 |
| **`14-video-vo`** | ₪6.24 | 46 | **4.35%** | 136 | 2 | **3** | 1 |
| `15-banner-wide` | — | 0 | — | — | 0 | 0 | 0 |
| `16-banner-tall` | ₪3.04 | 34 | 0% | 89 | 0 | 0 | 0 (כבויה) |

סה"כ ₪48.67, נותרו ₪21.33.

**ShopifyQL, בניכוי שתי בדיקות הדפדפן שלי ב-22:00 UTC:**
21 סשנים · **2 עגלות** · **6 הגעות לצ'קאאוט** · 0 השלמות.
עגלה חדשה ב-10:00 UTC (12:00 בישראל) שהגיעה לצ'קאאוט מיד.
**2 מתוך 2 עגלות הגיעו לצ'קאאוט. לפני התיקון: 0 מתוך 15.**
עלות לעגלה היום: 48.67 / 2 = **₪24.34**, מול ₪28.83 ביום הטוב ביותר
לפני התיקון.

ייחוס סביר של העגלה השנייה: `12-dial` כבר רשמה את ה-ATC שלה ב-05:00,
ו-`14-video-vo` התחילה למסור ב-09:05 UTC — כלומר העגלה של 10:00 היא
כנראה שלה. לא ודאות. שלושת ה-ATC בפיקסל מול עגלה אחת ב-ShopifyQL
עקביים עם ניפוח הפיקסל פי ~6 שתועד כאן.

**רטנציית הווידאו, אות מוקדם:** 39 נגינות, **ThruPlay 1** (2.6%),
p75 = 2. זה תומך בהסתייגות שלי לגבי 6.1 שניות כרטיס סטטי מתוך 18.
n=39 — מוקדם מדי למסקנה, אבל זה הכיוון.

**`15-banner-wide` לא קיבלה אף חשיפה.** למעקב בדיווח הבא; אם זה נמשך,
Meta לא נותנת לה מסירה והיא צריכה adset משלה.

אין abandoned checkout חדש מעבר לניסים לוריא. אין הזמנות.

## 11.12 · חלון «נוסף לסל» עם שתי בחירות — מוכן, ממתין לפרסום

רוזן: «כל מי שמוסיף לעגלה ישר הולך לצ'קאאוט במקום לתת לו אופציה או ללכת
לשלם או להמשיך לקנות.»

הניווט הישיר ל-`/checkout` מ-10.12 תוקן. במקומו נפתח חלון, בתוך
`assets/df-pdp.js` עצמו — בלי תלות ב-cart-drawer של Horizon, שכבר הכשיל
אותנו פעם אחת.

**מה בחלון:** וי ירוק · «נוסף לסל» · שם המוצר · הווריאנט · «סך הכל בסל»
מתוך `/cart.js` · כפתור כתום **«מעבר לתשלום»** → `/checkout` · קישור
**«המשך בקנייה»** שסוגר. נגישות: `role="dialog"`, `aria-modal`, פוקוס
עובר לכפתור התשלום ומוחזר ל-«הוספה לסל» בסגירה, Escape סוגר, לחיצה על
הרקע סוגרת, גלילת הרקע ננעלת ומשתחררת. במובייל זו bottom sheet, בדסקטופ
חלון ממורכז.

**תמה `189338222644`** «DOFEK · חלון עגלה עם שתי בחירות · 11.12»,
UNPUBLISHED. השיבוט אומת מול החי לפני הכתיבה (md5
`49f7dfdb70519462b83c7676a7e68e55`), ואחרי הכתיבה: 16,279 בתים, md5
`05b36f91253529854ae0f5320d3e42a2` = `md5(הקובץ המקומי + "\n")`.
`node --check` נקי. גיבוי: `theme-backups/df-pdp.js.sheet-2026-12-11`.

**בדיקות דפדפן אמיתיות** (Playwright, מול הפריוויו):
| | 420×900 | 1280×900 |
|---|---|---|
| החלון נפתח, בלי ניווט | ✓ | ✓ |
| «המשך בקנייה» סוגר, נשאר בדף, נעילת גלילה משתחררת | ✓ | ✓ |
| Escape סוגר | ✓ | ✓ |
| «מעבר לתשלום» → `/checkouts/cn/...` | ✓ | ✓ |
| סכום נכון בחלון | ₪180.00 | ₪180.00 |

**אזהרה שלא הצלחתי להכריע:** צילום מסך של דף המוצר ברוחב ≥900px יוצא
**ריק** (רקע קרם בלבד), גם בחי וגם בפריוויו, גם בלי GPU. ב-760px ומטה
הדף מצטלם מושלם. ה-DOM תקין בשני הרוחבים — `elementFromPoint` מחזיר את
התמונות, `opacity:1`, `visibility:visible`, אותם computed styles בדיוק —
וכל האינטראקציות עובדות ב-1280. כלומר זו כמעט בוודאי תקלת ראסטר של
Chromium headless כאן ולא באג באתר, **אבל לא הוכחתי את זה.** רוזן צריך
להסתכל על דף המוצר במחשב שלו.

## 11.12 · 16:10 · תיקון לעצמי: ה-CTR של הווידאו היה רעש

ב-14:10 כתבתי ש-`14-video-vo` היא «המודעה הכי טובה בחשבון» על סמך CTR
4.35% ב-46 חשיפות. **זה לא החזיק.** ב-167 חשיפות ה-CTR הוא **1.20%** —
מתחת ל-`12-dial`. 46 חשיפות זה בדיוק מה שהכלל «אל תפרש מתחת ל-500»
נועד למנוע, ועברתי עליו בעצמי.

| מודעה | הוצאה | חשיפות | CTR | ATC(פיקסל) |
|---|---|---|---|---|
| `12-dial` | ₪28.74 | 423 | 1.89% | 1 |
| `13-hero` | ₪12.23 | 114 | 0.88% | 0 |
| `14-video-vo` | ₪13.34 | 167 | **1.20%** | 3 |
| `15-banner-wide` | — | **0** | — | 0 |

**רטנציית הווידאו, עכשיו עם n אמיתי:** 151 נגינות, **ThruPlay = 1**
(0.7%), p75 = 2. ההסתייגות על 6.1 שניות כרטיס סטטי מתוך 18 מקבלת תמיכה
חזקה. גרסת 15 השניות כבר לא המלצה — היא תיקון.

**`15-banner-wide` אפס חשיפות, דיווח שני ברציפות.** זה כבר לא רעש:
Meta לא מוסרת אותה כלל מול מודעות עם היסטוריה באותו adset.

**זיהום בנתונים, שלי:** ב-13:00 UTC מופיעות **5 עגלות ו-2 צ'קאאוטים**
בשעה אחת. אלה **בדיקות הדפדפן שלי** של חלון העגלה החדש, לא קונים.
בניכוי שלהן ושל בדיקות אתמול בלילה: **23 סשנים · 2 עגלות · 6 הגעות
לצ'קאאוט · 0 השלמות.** אין עגלה אמיתית חדשה מאז 12:00.
עלות לעגלה אמיתית היום: 57.35 / 2 = **₪28.68**.

אין abandoned checkout חדש. אין הזמנות.

## 11.12 · 18:10 · עגלה שלישית, והיחס מחזיק 3/3

| מודעה | הוצאה | חשיפות | CTR | ATC | IC |
|---|---|---|---|---|---|
| `12-dial` | ₪30.09 | 427 | 1.87% | 1 | 1 |
| `13-hero` | ₪12.36 | 115 | **2.61%** | **1** | **1** |
| `14-video-vo` | ₪19.11 | 248 | 1.61% | 3 | 1 |
| `15-banner-wide` | — | **0** | — | 0 | 0 |

**`13-hero` הפכה את הקערה.** ב-16:10 המלצתי לכבות אותה: CTR 0.88%,
אפס עגלות אי פעם. שעתיים אחר כך — שלושה קליקים נוספים, CTR **2.61%**,
והעגלה והצ'קאאוט הראשונים שלה. **טוב שרוזן לא פעל לפי ההמלצה.** 114
חשיפות הן לא בסיס להחלטה, ושוב עברתי על הכלל של 500. ההמלצה מבוטלת.

**ShopifyQL, בניכוי בדיקות הדפדפן שלי (22:00 UTC אתמול ו-13:00 UTC היום):**
עגלה שלישית אמיתית ב-15:00 UTC (17:00 בישראל), והגיעה לצ'קאאוט מיד.

> **27 סשנים · 3 עגלות · 7 הגעות לצ'קאאוט · 0 השלמות**

**3 מתוך 3 עגלות הגיעו לצ'קאאוט. לפני התיקון: 0 מתוך 15.**
עלות לעגלה אמיתית: 64.60 / 3 = **₪21.53** — הטוב ביותר אי פעם
(הקודם: ₪28.83).

**הדליפה עכשיו, בשחור על לבן:** 7 הגעות לצ'קאאוט, **אפס תשלומים.**
להשוואה, 20–29.11: 17 צ'קאאוטים → הזמנה אחת (שזוכתה) ≈ 6%. ב-6%,
7 הגעות נותנות תוחלת של 0.4 הזמנות — כלומר 0 מתוך 7 **עדיין לא חריג**,
אבל זה בדיוק המקום שבו הכסף מת עכשיו.

רטנציית הווידאו: 230 נגינות, ThruPlay 3 (1.3%), p75 = 4. עדיין נמוך מאוד.
אין abandoned checkout חדש מעבר לניסים לוריא. אין הזמנות.

## 11.12 · 20:10 · רוזן פרסם את חלון העגלה. אומת על החי.

`themes(roles: MAIN)` מחזיר **`189338222644` «DOFEK · חלון עגלה עם שתי
בחירות · 11.12»**, עודכן 16:29:51 UTC (18:29 בישראל).

**בדיקת דפדפן על dofek.shop בלי `preview_theme_id`:** לחיצה על «הוספה
לסל» פותחת את החלון — «תומך ברך DOFEK», «שחור / M», **₪180.00** —
נשארת בדף המוצר. «המשך בקנייה» סוגר ונשאר. «מעבר לתשלום» →
`/checkouts/cn/hWNKAgcbObr8ZzoEAg9wch6I/he-il`. שני המסלולים חיים.

**כלל המדידה עודכן בטריגר.** הציפייה `reached_checkout ≈ cart_additions`
בוטלה: עגלה בלי צ'קאאוט היא מעכשיו תוצאה לגיטימית. המדד החדש הוא
**שיעור הבחירה** `reached_checkout / cart_additions`, שהיה 3/3 לפני
הפרסום. רגרסיה תוכרז רק אם הוא צונח לאפס על פני כמה עגלות ברצף.
נוסף גם כלל: אל תפרש מתחת ל-500 חשיפות — זה נכשל פעמיים היום.

**העגלה הרביעית (16:00 UTC) לא הגיעה לצ'קאאוט** — השעה הזאת חוצה את
רגע הפרסום (16:29), ולכן אי אפשר לדעת אם זה «המשך בקנייה» או עגלה
מלפני השינוי. לא נספרת לכאן ולא לכאן.

| מודעה | הוצאה | חשיפות | CTR | ATC | IC |
|---|---|---|---|---|---|
| `12-dial` | ₪30.68 | 432 | 1.85% | 1 | 1 |
| `13-hero` | ₪13.17 | 120 | 2.50% | 1 | 1 |
| `14-video-vo` | ₪21.80 | 299 | 2.01% | 3 | 1 |
| `15-banner-wide` | ₪0.16 | 6 | — | 0 | 0 |

סה"כ ₪68.85 מתוך ₪70 — התקציב כמעט גמור ליום.
ווידאו: 272 נגינות, ThruPlay 5 = **1.8%**. עלה מ-0.7% אבל עדיין נמוך.
`15-banner-wide` קיבלה 6 חשיפות ראשונות וקליק אחד.

**הפאנל האמיתי היום, בניכוי בדיקות:** 43 סשנים · 4 עגלות · 7 הגעות
לצ'קאאוט · **0 השלמות**. 15 מתוך 16 הסשנים בשעה 16:00 UTC הם `direct` —
חריג הבוטים חוזר, הפעם בדיוק סביב רגע הפרסום.

## 11.12 · אימות מטרת הקמפיין — ומה שהתגלה תוך כדי

שאלה של רוזן: «הקמפיין הפעיל המטרה שלו זה מכירות נכון?»

מה-API, לא מהזיכרון:
- קמפיין `120255634980620523` → `objective: OUTCOME_SALES`, ACTIVE.
- adset `120255634980730523` → `optimization_goal: OFFSITE_CONVERSIONS`,
  `promoted_object: { pixel_id 1063551259717066, custom_event_type:
  PURCHASE }`, `bid_strategy: LOWEST_COST_WITHOUT_CAP`,
  `billing_event: IMPRESSIONS`, `attribution_spec: CLICK_THROUGH 7 ימים`.
- טירגוט: IL, 18–65, עברית (locale 29),
  `publisher_platforms: [facebook, instagram, messenger]` — **Audience
  Network לא ברשימה, כלומר מוחרג כנדרש.**

### 🔴 הממצא: המערכת מכוונת לאירוע שכמעט לא קרה מעולם

`act_1947808895332497/insights`, 30 ימים (12.11–11.12):

| | |
|---|---|
| הוצאה | **₪1,114.10** |
| חשיפות | 13,994 |
| LPV | 416 |
| AddToCart | **56** |
| InitiateCheckout | **18** |
| **Purchase** | **1** |

ה-adset מבקש מ-Meta לייעל ל-PURCHASE. Meta צריכה כ-**50 אירועי אופטימיזציה
לשבוע לכל adset** כדי לצאת משלב הלמידה. האריתמטיקה:

- Purchase: 1 ל-30 יום = **0.23 לשבוע** = **0.5%** מהסף.
- InitiateCheckout: 18 ל-30 יום = 4.2 לשבוע = 8% מהסף.
- AddToCart: 56 ל-30 יום = 13 לשבוע = **26%** מהסף.

כלומר הקמפיין מעולם לא יצא משלב הלמידה ואינו יכול לצאת ממנו. זה מסביר
את ה-CPM של ₪68–110 ואת המסירה הקופצנית בין מודעות.

להעלות תקציב לא פותר: ₪1,114 קנו רכישה אחת, ולכן 50 רכישות בשבוע
היו עולות בסדר גודל של ₪55,000 בשבוע. לא אופציה.

**ההמלצה שנמסרה לרוזן:** לעבור ל-AddToCart כיעד אופטימיזציה — פי 56
יותר אות — ולחזור ל-PURCHASE ברגע שיש כ-15 רכישות בשבוע. לא בוצע,
ממתין לאישור.

## 11.12 · «יש לא מעט עגלות יש לי הרגשה טובה» — האריתמטיקה

רוזן בחר שלא לשנות את יעד האופטימיזציה. מתקבל. אם רכישות יתחילו להיכנס,
PURCHASE ממילא היעד הנכון, והמעבר ל-ATC זמין בכל רגע.

**התמחור בפועל:** הצ'קאאוט גובה **₪180** — ₪199.99 פחות ₪19.99 של
`DiscountAutomaticApp` (Kaching). זו לא הנחת Black Friday שפגה ב-27.11
אלא הנחת אפליקציה **ללא תאריך סיום**, כלומר היא רצה לתמיד.

**יחידה אחת, במחיר שבפועל נגבה:**
| | |
|---|---|
| הכנסה | ₪180 |
| עלות נחיתה | ₪45 |
| רווח גולמי | ₪135 |
| **CPA לאיזון** | **~₪129** |

**היום:** ₪68.85 הוצאה, 4 עגלות → **₪17.21 לעגלה.**
לאיזון דרוש `עגלה→תשלום ≥ 17.21 / 129 =` **13.3%**.

מאחר ש-«עגלה→צ'קאאוט» עומד כעת על ~100%, «עגלה→תשלום» שווה בפועל
לשיעור השלמת הצ'קאאוט:

| השלמת צ'קאאוט | CPA | |
|---|---|---|
| 40% (נורמלי במסחר) | ₪43 | פי 3 רווחי |
| 20% | ₪86 | רווחי, מתחת ליעד ₪89 |
| **13.3%** | **₪129** | **איזון** |
| 6% (ההיסטוריה שלנו, בפאנל שבור) | ₪287 | הפסד |

**כל העסק תלוי עכשיו במספר אחד שמעולם לא נמדד בפאנל תקין.**
בקצב של ~7 הגעות לצ'קאאוט ביום, קריאה ראשונה אמינה תהיה סביב
**14.12** (~20 הגעות).

**נקודת החלטה שנקבעה:** אם עד מוצאי 14.12 יהיו ≥20 הגעות לצ'קאאוט
ואפס הזמנות — המסקנה היא שהבעיה במסך התשלום, לא בתנועה, ואז עוברים
ל-ATC ומתקיפים את אמצעי התשלום.

**ממצא כספי פתוח:** ה-₪19.99 של Kaching יורדים מכל יחידה לתמיד.
ביטולם מעלה את ה-CPA לאיזון מ-₪129 ל-**₪149** — 15% יותר מרחב מדיה.
החלטת תמחור, דורשת אישור, לא בוצע.

## 11.12 · 22:10 · סיכום יום — התקציב נגמר

₪70 נוצלו במלואם (`budget_remaining: 0`). סה"כ ₪74.12 כולל ₪3.04 של
הבאנר שכובה.

| מודעה | הוצאה | חשיפות | CTR | ATC | IC |
|---|---|---|---|---|---|
| `12-dial` | ₪30.68 | 432 | 1.85% | 1 | 1 |
| `13-hero` | ₪13.89 | 122 | 2.46% | 1 | 1 |
| `14-video-vo` | ₪26.35 | 366 | 1.91% | 3 | 1 |
| `15-banner-wide` | ₪0.16 | 6 | — | 0 | 0 |

**עגלה חמישית ב-18:00 UTC (20:00 בישראל) — הראשונה שנכנסה אחרי פרסום
החלון — ובחרה «מעבר לתשלום».** שיעור הבחירה אחרי הפרסום: **1/1**.

**הפאנל האמיתי של 11.12, בניכוי בדיקות הדפדפן שלי:**
> **51 סשנים · 5 עגלות · 8 הגעות לצ'קאאוט · 0 השלמות**

עלות לעגלה: 74.12 / 5 = **₪14.82** — הנמוכה אי פעם (אתמול ₪28.83).
8 הגעות לצ'קאאוט מצטברות מול היעד של 20 עד 14.12.

ווידאו: 335 נגינות, ThruPlay 6 = 1.8%. אין abandoned checkout חדש.
אין הזמנות. #1001 מ-24.11 עדיין ההזמנה היחידה אי פעם, ומזוכה.

**12.12 · 08:10** — שבת, שקט. היום (מ-22:00 UTC אתמול): **11 סשנים,
0 עגלות, 0 צ'קאאוטים**, ₪6.19 הוצאה. `14-video-vo` לוקחת ₪5.31 מתוכם
ו-78 חשיפות בלי קליק אחד.
**סגירת 11.12:** ההוצאה בפועל הייתה **₪78.59** (75.55 + 3.04 של הבאנר
שכובה) מול תקציב ₪70 — Meta מוסרת עד ~25% מעבר ליום ומאזנת על פני השבוע.
הפאנל האמיתי של אתמול נסגר על 5 עגלות ו-8 הגעות לצ'קאאוט, בלי שינוי.
אין הזמנות, אין abandoned checkout חדש. מצטבר מול יעד 14.12: **8 מתוך 20.**

**12.12 · 10:10** — **₪16.77 הוצאה, 14 סשנים, 0 עגלות.** אתמול באותה
שעה כבר היו 2 עגלות. שבת, ולכן לא מסקנה — אבל בדקתי שזו לא רגרסיה:
בדיקת תקינות על דף המוצר החי **בלי ללחוץ** (כדי לא לזהם את הנתונים) —
HTTP 200, `df-pdp.js` נטען, כפתור «הוספה לסל» פעיל ולא disabled, בוררי
האפשרויות גלויים, **אפס שגיאות JS**. הדף תקין; פשוט אין קונים הבוקר.
`14-video-vo` לוקחת ₪9.05 מתוך ₪16.77 (54%) ו-124 חשיפות עם קליק אחד.
ThruPlay 8 מתוך 111 נגינות = **7.2%** — קפיצה חדה מ-1.8% אתמול, אבל
על בסיס קטן. אין הזמנות, אין abandoned checkout חדש.

**12.12 · 12:10** — ללא שינוי מהותי. ₪20.78 הוצאה, **0 עגלות**.
ShopifyQL מפגר — השורה האחרונה היא 07:00 UTC (14 סשנים מצטבר), בעוד
Meta כבר רשמה הוצאה ב-08:00 ו-09:00. `14-video-vo` לוקחת 44% מהתקציב
(₪9.16) ועומדת על 126 חשיפות, קליק אחד, **ו-0 LPV** — כלומר הקליק
היחיד לא הגיע לדף. אין הזמנות, אין abandoned checkout חדש.

## 12.12 · 14:10 · «זו שבת» היה תירוץ גרוע — הנתונים אומרים ההפך

היום: **₪28.58 הוצאה, 16 סשנים, 0 עגלות, 0 צ'קאאוטים.**
4 קליקים הניבו **LPV אחד** בלבד (25% קליק→נחיתה, מול ~60% אתמול).

בשני הדיווחים הקודמים תליתי את השקט בשבת. **בדקתי, וזה לא נכון.**
פילוח 30 יום לפי יום בשבוע (`time_increment=1`, ATC מהפיקסל):

| יום | ימים | הוצאה | LPV | ATC | ₪/LPV | ₪/ATC |
|---|---|---|---|---|---|---|
| ראשון | 1 | 92.21 | 79 | 12 | 1.17 | **7.68** |
| שני | 4 | 148.65 | 34 | 2 | 4.37 | 74.33 |
| שלישי | 4 | 155.45 | 24 | 3 | 6.48 | 51.82 |
| רביעי | 4 | 306.94 | 57 | 1 | 5.38 | **306.94** |
| חמישי | 3 | 114.20 | 16 | 5 | 7.14 | 22.84 |
| שישי | 3 | 246.69 | 155 | 19 | 1.59 | 12.98 |
| **שבת** | 3 | 85.26 | 52 | 14 | 1.64 | **6.09** |

**שבת היא היום הזול ביותר שלנו לעגלה, לא הגרוע.** ובניכוי היום עצמו
(₪28.58, 0 עגלות) שתי השבתות הקודמות נתנו ₪56.68 ל-14 עגלות = **₪4.05
לעגלה.** כלומר היום חורג מהדפוס, ולא תואם אותו.

**המרווח בין הימים הוא פי 50** — רביעי ₪306.94 לעגלה מול שבת ₪6.09.
אם זה יחזיק, שקלול תקציב לפי יום בשבוע שווה יותר מכל שינוי קריאייטיב
שעשינו השבוע.

**הסתייגויות, במפורש:** הדליים כוללים את התקופה שבה הפאנל היה שבור;
3–4 ימים בלבד לכל יום בשבוע; ATC הוא מהפיקסל ולא מ-ShopifyQL; ויום
ראשון הוא יום בודד. זה מספיק כדי להצדיק בדיקה, לא כדי לשנות תקציב
באופן קבוע.

**12.12 · 16:10** — ₪32.99, 20 סשנים, **עדיין 0 עגלות.**
אריתמטיקה: אתמול עגלה אמיתית כל ₪15.72. ב-₪32.99 התוחלת היא **2.1
עגלות**; `P(0 | Poisson λ=2.1) = e^-2.1 =` **12.2%** — חריג אך לא מדאיג.
אם נגיע ל-₪70 באפס, λ=4.5 ו-`P = 1.1%` — זה כבר יהיה סימן אמיתי.

**אפשר לשלול את חלון העגלה כגורם:** החלון נפתח רק **אחרי** ש-
`/cart/add.js` מחזיר 2xx, ולכן הוא לא יכול למנוע יצירת עגלה. בנוסף
בדיקת התקינות הבוקר הראתה אפס שגיאות JS וכפתור פעיל.

**מה כן השתנה — איכות המסירה:**
| | 11.12 | 12.12 |
|---|---|---|
| CPM כולל | ₪80 | **₪91** |
| CPM בפיד של פייסבוק | ₪105 | **₪129** |
| קליק→LPV | 60% | **33%** |

תמהיל הפלייסמנטים דומה; המסירה פשוט דקה ויקרה יותר, והקליקים לא נוחתים.
אין הזמנות, אין abandoned checkout חדש.

---

## 14.12 · דיווח מאוחד · הקמפיין מושהה מ-12.12 בערב

הסשן היה מנותק כיומיים; 15 טריגרים הצטברו. זה דיווח אחד במקומם.

### 🔴 הקמפיין מושהה
`120255634980620523` → `status: PAUSED`, `updated_time`
**2026-12-12T21:50:56+0200**. ה-adset עצמו עדיין `ACTIVE` אבל
`effective_status: CAMPAIGN_PAUSED`. **לא קלודי השהה** — ההשהיה
היחידה שביצעתי היא `16-banner-tall` ב-12.12 בצהריים, בהוראת רוזן.

הוצאה יומית: 11.12 ₪78.73 · 12.12 ₪44.27 · **13.12 ₪0** · **14.12 ₪0**.

### 12.12 נסגר כפי שהתריעו
₪44.27, 632 חשיפות, 9 קליקים, 4 LPV, **0 עגלות, 0 צ'קאאוטים.**
ב-16:10 סימנתי ש-`P(0 עגלות)` יורד ל-1.1% אם נגיע ל-₪70; הגענו ל-₪44
ונשארנו באפס.

### 🔴 חריג ה-direct פוענח: זו תנועת בוטים
**13.12: 180 סשנים, ₪0 הוצאת מדיה.** 176 מתוכם `direct`.
פילוח שעתי: **84 סשנים בשעה אחת** (17:00 UTC), 36 בשעה אחרת, 27 בשלישית.

שתי ה«עגלות» ושני ה«צ'קאאוטים» של 13.12 נרשמו על אותה כתובת אימייל
אוטומטית שמופיעה ב-abandoned checkouts מאז **21.10, 25.10, 11.11
ו-29.11**, ושניהם ב-**₪199.99** — בלי הנחת Kaching, מה שמחזק שזו אינה
זרימה אנושית.

**המשמעות:** כל שיעור המרה שחושב על סך הסשנים מאז אוקטובר מוטה כלפי
מטה. מכאן ואילך מחשבים מול סשני `facebook` בלבד. בנוסף — אם הבוט יורה
אירועי פיקסל, הוא גם מרעיל את אות האופטימיזציה שכבר גווע (רכישה אחת
ב-30 יום).

### 7 ימים · 08–14.12
₪184.53 · 2,384 חשיפות · 46 קליקים · 41 קליקי לינק · 25 LPV ·
7 עגלות (פיקסל) · 3 צ'קאאוטים · **0 רכישות**

| מודעה | הוצאה | חשיפות | CTR | CPC | LPV | ATC |
|---|---|---|---|---|---|---|
| `12-dial` | ₪71.74 | 1,077 | 2.04% | ₪3.26 | 9 | 2 |
| `13-hero` | ₪49.11 | 466 | 2.36% | ₪4.46 | 7 | 2 |
| `14-video-vo` | ₪44.51 | 643 | 1.40% | ₪4.95 | 6 | 3 |
| `15-banner-wide` | ₪7.92 | 67 | 2.99% | ₪3.96 | 2 | 0 |

אין הזמנות. #1001 מ-24.11 עדיין היחידה אי פעם, ומזוכה.
נקודת ההחלטה שנקבעה (20 הגעות לצ'קאאוט עד 14.12) **לא הגיעה** — עצרנו
על 8 אמיתיות, כי הקמפיין הופסק.

---

## 14.12 · דף המוצר — משפך שיווקי, ושני ממצאים חמורים בדרך

רוזן: «תוסיף עוד מידע לדף המוצר של התומך, הכל פשוט כמו משפך שיווקי,
בסוף זה בן אדם 60+ קונה מאיתנו.»

`theme_bash` עדיין חסום בהרשאות, לכן עבדתי דרך Admin API על התמה
הלא-מפורסמת **`189445144628` «Copy of תמה לעריכה»** (החיה היא
`189413195828`).

### מה שונה ב-`templates/product.dofek-knee.json`

**1. תיבת הקנייה הייתה כמעט ללא מילים.** `kicker`, `tagline`, `lede`,
`bullets`, `ship_note`, `size_help` — כולם היו מחרוזות ריקות. הקונה נחת
מהמודעה וראה כותרת, בוררי צבע ומידה וכפתור. כלום שמסביר מה זה. מולאו
כולם.

**2. סדר המשפך תוקן.** טבלת המידות ישבה במקום השני, לפני שלקונה יש סיבה
להתעניין. הסדר החדש: קנייה → **הבעיה** → איך בנוי → מול שרוול רגיל →
**איך זה עובד** → איך משתמשים → **השוואה** → מידות → שאלות → סגירה.

**3. שתי הסקשנים הכי חזקים היו `disabled`:**
- `how` — ההסבר על פרופריוספציה, למה גלגלת ולא לחץ קבוע, ומה המייצבים
  עושים בפועל. זה הטקסט המשכנע ביותר בדף והוא היה כבוי.
- `compare` — טבלת ההשוואה, כולל שורה אחת שבה המתחרה מנצח.
**שניהם הופעלו.**

**4. נוספה שורת ביטחון רביעית** (הסקשן מאפשר עד 4): «תשלום מאובטח —
בכרטיס אשראי, דרך Shopify. אנחנו לא רואים את פרטי הכרטיס.»

**5. שלוש שאלות חדשות ב-FAQ**, מכוונות לקונה 60+:
«זה מחליף טיפול רפואי?» → **לא**, ובמפורש להיוועץ ברופא אחרי ניתוח או
פציעה · «אפשר לדבר עם מישהו לפני שמזמינים?» · «איך משלמים, וזה מאובטח?»
וכן נוסחה מחדש שאלת ההחזרות כך שתאמר מראש שעלות משלוח ההחזרה על הלקוח.

**אומת בדפדפן** (420×900, פריוויו): HTTP 200, אפס שגיאות JS, כל התוכן
החדש מרונדר, אחד-עשר סקשנים בסדר הנכון.

### 🔴 שני ממצאים שחמורים יותר מכל מה שהוספתי

**א. התמונה הראשונה של המוצר אומרת «+1,000 לקוחות מרוצים».**
`C8F0D3DE-7EF0-40FA-B828-7FBB64F1E2FA.png`, מדיה ראשונה במוצר.
לחנות הייתה **הזמנה אחת אי פעם, והיא זוכתה.** זו הפרה ישירה של האיסור
המוחלט שלנו («no customer count may ever appear»), והיא אמירה כוזבת
לצרכן על התמונה הראשית של דף המוצר. אותה תמונה גם אומרת «החזר כספי מלא»
בזמן שהדף עצמו מצהיר שעלות משלוח ההחזרה על הלקוח.

**ב. שתי טענות מקודדות קשיח ב-`sections/df-pdp.liquid`:**
- `<h2>טכנולוגיית התמיכה המתקדמת בעולם</h2>` — סופרלטיב בלתי ניתן
  להוכחה, ממש מעל תיבת הקנייה.
- שורת היתרון הרביעית «חוסכים בהוצאות / תמיכה יומיומית שעשויה לצמצם
  הוצאות חוזרות» — טענה כלכלית מעורפלת שרומזת על חיסכון בטיפולים.
שתיהן אינן הגדרות בתמה אלא טקסט בקוד, ולכן אי אפשר לערוך אותן בעורך
התמה. לא שיניתי — דורש החלטה של רוזן.

**14.12 · הוחזר** — רוזן: «אל תשנה את ההתחלה של הדף, ישבתי על זה שעות.»
סקשן `buy` הוחזר **בדיוק** למצבו הקודם: שלוש שורות הביטחון המקוריות
(30 יום / משלוח חינם / צריכים עזרה) וכל שדות הטקסט חזרו להיות ריקים
(`kicker`, `tagline`, `lede`, `bullets`, `ship_note`, `size_help`).
אומת בדפדפן: `kicker: null`, `lede: null`, `bullets: []`, שלוש שורות
ביטחון מקוריות.

**נשמר מתחת להתחלה, כי זה לא «ההתחלה»:** סדר המשפך החדש, הפעלת `how`
ו-`compare`, שלוש שאלות ה-FAQ החדשות (רפואי / לדבר עם מישהו / תשלום),
וניסוח ההחזרות והמידות. אם רוזן יגיד שגם אלה בכלל «ההתחלה» — מחזירים
גם אותן.

**לא נגעתי** בתמונה הראשונה («+1,000 לקוחות מרוצים») ולא בשתי הטענות
המקודדות ב-`df-pdp.liquid`. רוזן נשאל והשיב שלא לגעת בהתחלה; ההחלטה
רשומה על שמו.

**14.12 · הוסר** — רוזן: «תוריד את השאלה של מחליף טיפול רפואי.»
בלוק `qa_med` נמחק מ-`templates/product.dofek-knee.json` (גם ההגדרה וגם
`block_order`). אומת בדפדפן: עשר שאלות ב-FAQ, והמחרוזת «מחליף טיפול
רפואי» אינה מופיעה בשום מקום בדף.

נשארו משתי התוספות החדשות: «אפשר לדבר עם מישהו לפני שמזמינים?»
ו«איך משלמים, וזה מאובטח?». נמסר לרוזן, פעם אחת, שהסרת ההצהרה מורידה
שכבת הגנה מול קונה 60+ עם בעיית ברך; ההחלטה שלו ורשומה על שמו.

## 14.12.2026 · דף המוצר: סימון חדש לנקודות, הגדלת טקסט, קיצור תוכן

**הבקשה של עידן:** «הפסים האלה לפני הטקסט לא נראה טוב שהיה גרפיקה שונה לזה
וגם תגדיל את הטקסט בכל הדף ותתמצט את התוכן ותגדיל את הטקסט».
בגבולות ההנחיה הקודמת: «אל תשנה את ההתחלה של הדף ישבתי על זה שעות».

**1. הסימון לפני הנקודות (`assets/df-band.css`).** היה קו 14×2 פיקסל, שעל
הקרם נקרא כמו מקף תועה. הוחלף בוי בתוך עיגול, 23px, נמשך ב-CSS בלי תמונה.
הגרסה הראשונה יצאה חץ «›» ולא וי: ב-RTL `border-inline-start` הוא הצד הימני,
והשתי מסגרות נמשכו הפוך. תוקן ל-`border-left`/`border-bottom` פיזיים, והמיקום
נשאר לוגי. נבדק בצילום ×2 — נראה כוי.

**2. הטקסט בכל מה שמתחת לקופסת הקנייה (`assets/df-long.css`).**
נסיון ראשון נכשל בשקט: כתבתי את ההגדלה ב-`df-band.css`, אבל `df-long.css`
נטען אחריו ודרס אותה. התיקון נעשה בקובץ שבאמת מחזיק את המחלקות.
מדוד בדפדפן, 420px, לפני ← אחרי:

| | לפני | אחרי |
|---|---|---|
| `.dl__kicker` | 14.0px | 15.2px |
| `.dl__h2` | 25.6px | 29.6px |
| `.dl__sub` | 16.0px | 18.4px |
| `.dl-row__t` | 20.0px | 22.4px |
| `.dl-row__b` (גוף הטקסט) | 16.0px | 18.24px |
| `.dl-step__t` | 17.6px | 19.2px |
| `.dl-step__b` | 15.52px | 17.92px |
| `.dl-cmp__lbl` (טבלת השוואה) | 15.2px | 17.28px |
| `.dl-faq summary` | 16.0px | 18.24px |
| `.dl-faq__a` | 15.68px | 17.92px |
| `.df-points li` | ~15.5px | 17.92px |

הרוחב של השורה (measure) קוצר במקביל: 62ch ← 50ch בכותרות, 50ch ← 42ch בגוף.
טקסט גדול על שורה ארוכה גרוע מטקסט קטן.
אין גלילה אופקית (`scrollWidth - clientWidth = 0`).

**3. קיצור התוכן (`templates/product.dofek-knee.json`).**
הסקשן «איך זה עובד» היה שלוש פסקאות של 420 / 372 / 330 תווים. עכשיו
131 / 110 / 130 — כשליש. גם קוצרו: טקסט ההשוואה, הסבר המדידה בטבלת
המידות, qa8 (החזרות), qa9 (מידה), qa5, qa6, qa4.
לא נגעתי: קופסת הקנייה, הגלריה, `dp-intro-copy`, עיגולי היתרונות.

**4. עידן פרסם את התמה הקודמת באמצע העבודה.** תמה `189445144628`
(«Copy of תמה לעריכה») היא כעת MAIN. כלומר סעיף 1 כבר חי באתר.
סעיפים 2–3 יושבים בתמה חדשה **`189448093748` «עריכה · טקסט גדול 14.12»**,
לא מפורסמת, ממתינה לאישור.

קובץ `df-long.css` אומת בייט-בייט: md5 מקומי = md5 של Shopify
(`2f639ea74f4c5fc1e54b5ecec3083190`).

## 14.12.2026 · הוסר מהאתר המשפט «ישירות מהספק»

**הבקשה:** «תוריד מכל האתר את המשפט ישירות מהספק».

**איפה זה היה:** מופע אחד בלבד בכל האתר, בעמוד `shipping-returns`
(«משלוחים והחזרות»):

> המוצרים שלנו נשלחים אלינו ישירות מהספק, בלי שרשרת מתווכים ארוכה.
> זו הסיבה שהמחיר נשאר הוגן, וזו גם הסיבה שצריך קצת סבלנות.

**מה נסרק:** חמשת תיאורי המוצרים, חמשת עמודי התוכן, חמש המדיניויות
(יצירת קשר, פרטיות, החזרים, שילוח, תנאי שימוש), הבלוג (ריק), ו-11 עמודים
חיים שנסרקו בדפדפן על הטקסט המוצג. שאר המופעים של «ספק» הם «לספק תחושת»
ו«אספקה» — מילים אחרות, לא נגעתי.

**מה נעשה:** הוסרה כל הפסקה, לא רק המילים. שני המשפטים שאחריה פותחים
ב«זו הסיבה ש...» ובלי המשפט הראשון אין להם נושא. הבולטים שמתחת כבר מכסים
עלות, זמן אספקה, מעקב ומיסים, ולכן לא נדרש תחליף.

**אומת:** `dofek.shop/pages/shipping-returns` נטען מחדש עם עוקף־מטמון —
`contains "מהספק": false`, `contains "מתווכים": false`. הסריקה הראשונה
אחרי השינוי עדיין הראתה את הטקסט; זה היה מטמון CDN, לא כישלון.

**למה זה היה חשוב:** המשפט חשף את מודל האספקה ללקוח. קונה בן 60+ שקורא
«ישירות מהספק, בלי שרשרת מתווכים» מבין דרופשיפינג, ומ-10–14 ימי עסקים
הוא מסיק מאיפה זה מגיע. זו התנגדות שנוצרה בעמוד שלנו, בחינם.

## 15.12.2026 · ארבע תמונות חדשות בדף המוצר, סוף הכפילויות

**מה היה כפול** (עידן מצא, אימתתי בתבנית):
1. `357BFDE1` (ההשוואה מול סד מסורתי) — גם בסקשן «רואים את ההבדל» וגם כשורה 3 ב«איך זה עובד».
2. השלישייה `617333E2` / `F787217F` / `6188BB48` — גם ב«איך התומך בנוי» וגם ב«איך משתמשים».

הכפילות השנייה היתה הגרועה: «איך משתמשים» הוא סקשן של **פעולות** — מלבישים,
ממקמים, מהדקים — ובו ישבו שלוש תמונות מוצר סטטיות על רקע לבן. אף יד, אף רגל,
אף אחד לא עושה כלום.

**מה נעשה:** 8 תמונות יוצרו ב-Higgsfield (gpt_image_2_6), עם תמונות המוצר
האמיתיות כרפרנס כדי שהתומך יהיה זהה — סריג לבן, רשת משושה אפורה בצד, כרית
ג׳ל מחוררת, וסת עגול לבן. הדרישה בכל פרומט: גבר 55–65 עם עור בוגר אמיתי,
בלי טקסט, בלי חיצים, בלי זוהר ובלי שכבה אנטומית (הגבלת הטענה הרפואית).
עידן בחר 1, 2, 3, 4.

| מקום בדף | תמונה חדשה |
|---|---|
| `steps.step1` «מלבישים» | `dofek-step-1-wear.png` |
| `steps.step2` «ממקמים» | `dofek-step-2-place.png` |
| `steps.step3` «מהדקים» | `dofek-step-3-tighten.png` |
| `how.row3` «מה המייצבים והג׳ל עושים» | `dofek-stabilisers-bend.png` |

עלות: 8 קרדיטים מתוך 162.51 שהיו. כל ארבע הועלו ל-Shopify Files עם alt בעברית
ואומתו `fileStatus: READY`.

**אומת בדפדפן** על תצוגה מקדימה של תמה `189448093748`, רוחב 420, גלילה מלאה:
11 תמונות בדף, **אפס כפילויות**, וכל 11 נטענות (`naturalWidth=420`).
בבדיקה הראשונה ארבע החדשות הראו `naturalWidth=0` — זו היתה טעינה עצלה שלא
הספיקה, לא שבירה: ארבע הבקשות חזרו `HTTP 200`. הפרש בין מדידה מוקדמת מדי
לבין תקלה.

**פגם ידוע שעידן אישר בכל זאת:** ב-`dofek-step-3-tighten.png` המודל הדפיס
חיצי סיבוב על הווסת, למרות «no arrows» מפורש בפרומט. בווסת האמיתית אין חיצים.

**סטטוס פרסום:** התמה `189448093748` מחזיקה עכשיו גם את הטקסט המוגדל, גם את
התוכן המקוצר וגם את ארבע התמונות. **היא עדיין לא מפורסמת.** ה-MAIN הוא
`189445144628` עם הגרסה הישנה. הצילום ששלח עידן ב-10:10 היה מהתצוגה המקדימה
ולא מהאתר החי.

## 15.12.2026 · תמונת «לפני/אחרי» הוחלפה בצילום, הכפילות נסגרה

**הממצא המדויק:** `357BFDE1` (קולאז' «VS» אדום־לבן מול סד עם צירים) היתה
**התמונה השנייה בגלריית המוצר** וגם התמונה של סקשן «רואים את ההבדל».
אותו גרפיק, פעמיים באותו עמוד.

**ההחלטה:** להחליף את התמונה **בסקשן** ולא לגעת בגלריה. שתי סיבות:
1. זה סוגר את הכפילות בלי לשנות סדר שעידן בנה בגלריה.
2. הגרפיק הישן הוא שפה של מודעה — אדום, «VS», אייקון אזהרה. בדף מוצר
   פרימיום זה קורא כמו דרופשיפינג.

4 גרסאות יוצרו. נבחרה גרסה 2, ולא מטעמי אסתטיקה: בשלוש האחרות הסד השחור
מקבל משקל ויזואלי שווה או גדול משלנו. **תמונת השוואה שנותנת למתחרה חצי
פריים היא מתנה למתחרה.** בגרסה 2 התומך שלנו חד בחזית והסד מטושטש מאחור.

`dofek-vs-hinged-brace.png` → `beforeafter.image`. הטקסט בסקשן הורחב
ב«בלי צירי מתכת ובלי נפח», כי עכשיו התמונה מוכיחה את זה.
עלות: 4 קרדיטים. סה"כ היום 12.

**אומת בדפדפן**, גלילה מלאה, רוחב 420:
- גלריה: 9 תמונות, אפס כפילויות פנימיות.
- סקשנים: 12 תמונות, אפס כפילויות פנימיות.
- `357BFDE1` לא מופיעה יותר באף סקשן.

**מה שעדיין חופף ולא נגעתי בו:** 6 תמונות מופיעות גם בגלריה וגם בסקשן —
`6188BB48`, `F787217F`, `617333E2`, `F5B1725B`, `5B8952B6`, `IMG-1670`.
עובדה, לא המלצה. עידן יחליט אם זה מפריע.

## 15.12.2026 · שש התמונות החופפות הוחלפו, והתמונה תואמת לטקסט שלה

**מה עידן סימן:** שתי תמונות ב«איך זה עובד» שלא קשורות לטקסט שלהן.
1. `5B8952B6` — קולאז' ארבעה ספורטאים צעירים עם תג לוגו, תחת טקסט על
   **כיוונון הלחץ במהלך היום**. לא קשור, והקהל הלא נכון.
2. `F5B1725B` — תומך מרחף על רקע לבן, תחת טקסט על **לחץ שנפגש עם העור**.
   לא ממחיש כלום.

הוא גם אישר לטפל בשש התמונות שחופפות בין הגלריה לסקשנים. שתי אלה הן
שתיים מהשש, אז זה נסגר בתנועה אחת.

**8 תמונות יוצרו, 6 נבחרו:**

| מקום | קודם | עכשיו |
|---|---|---|
| `features.row1` «כיוונון ביד אחת» | `617333E2` | `dofek-detail-dial.png` — מאקרו של הווסת |
| `features.row2` «מייצבי צד» | `F787217F` | `dofek-detail-lattice.png` — מאקרו של הרשת בתאורה מלטפת |
| `features.row3` «כרית ג׳ל» | `6188BB48` | `dofek-detail-gelpad.png` — מאקרו של החירור |
| `how.row1` «הלחץ מדבר אל העור» | `F5B1725B` | `dofek-pressure-on-skin.png` — כף יד לוחצת, הסריג נדחס |
| `how.row2` «למה וסת ולא לחץ קבוע» | `5B8952B6` | `dofek-adjust-midday.png` — גבר לבוש ליד שולחן מכוונן באמצע היום |
| `end` הבאנר הסוגר | `IMG-1670` | `dofek-black-studio.png` — השחור על רקע כהה |

**שיקול שנכנס לבחירה של `how.row1`:** היתה גרסה יפה יותר — מאקרו של גבול
הסריג והעור. נפסלה כי בתמונה ממוזערת בטלפון היא נקראת כמו תקריב עור ולא
מתקשרת. כף יד לוחצת מתקשרת **מגע**, וזה מה שהטקסט אומר.

**שיקול ב-`how.row2`:** היתה גם גרסה של כיוונון בתחתית מדרגות. נבחרה
גרסת שולחן המטבח כי הטקסט אומר «בלי להוריד את התומך», וגבר לבוש עם ספל
קפה שמרים מכנס ומסובב אומר את זה חזק יותר ממישהו שעומד במדרגות.

**אומת בדפדפן**, גלילה מלאה, רוחב 420:
- גלריה 9, סקשנים 12.
- כפילות בתוך הגלריה: אין. בתוך הסקשנים: אין.
- **חופפים בין גלריה לסקשנים: אין.** כל 21 התמונות בדף שונות זו מזו.
- תמונות שבורות: אין.

עלות: 8 קרדיטים. סה"כ היום 20 מתוך 162.51.

## 15.12.2026 · חצי הגלריה נעלמים עד שמבקשים אותם

**הבקשה:** «אפשר להעלים את החצים בשמאל וימין? ושיופיעו רק אם לוחצים על התמונה?»

**שלוש עובדות מהקוד ששינו את התשובה:**
1. **החלקה כבר עובדת** — `df-pdp.js` מאזין ל-`touchstart`/`touchend` ומחליף
   תמונה מעל 42 פיקסלים אופקית. החצים הם גיבוי, לא הניווט היחיד בטלפון.
2. **ההקלקה על התמונה כבר תפוסה** — היא פותחת את הלייטבוקס. אי אפשר לתת
   לאותה הקלקה גם להציג חצים וגם לפתוח זום בלי לפגוע באחד מהם.
3. בצילום של עידן **החץ הימני מכסה את המילים «נושם וקליל»** שמודפסות בתוך
   הגרפיקה. זו הבעיה האמיתית, לא עצם קיום החצים.

**הפתרון, שלוש שורות CSS ואפס JavaScript:** החצים ב-`opacity:0` עם
`pointer-events:none`, ונדלקים ב-`:hover` ו-`:focus-within` על הבמה.
במחשב זה העכבר. בטלפון זו הנגיעה עצמה — דפדפן מגע מחיל `:hover` על האלמנט
שנגעו בו ומשאיר אותו עד שנוגעים במשהו אחר. זה מה שנקרא sticky hover ונחשב
בדרך כלל למטרד; כאן זו בדיוק ההתנהגות שהתבקשה. `:focus-within` שומר על
נגישות מקלדת, וההחלקה מבטיחה שגם דפדפן שלא מדמה hover לא משאיר את הגולש
בלי דרך לעבור תמונה.

**אומת בדפדפן, שני מצבים:**

| | שולחני | iPhone 13 מדומה |
|---|---|---|
| במנוחה | `opacity 0 / pointer-events none` | `0 / none` |
| hover / נגיעה | `1 / auto` | `1 / auto` |
| לחיצה על «הבא» | פריים 0 ← 1 | — |
| נגיעה פותחת זום | — | כן |
| החלקה | — | פריים 0 ← 1 |
| מיקוד מקלדת על «הקודם» | `1 / auto` | — |
| אחרי הרחקת העכבר | חוזר ל-`0 / none` | — |

**היכן הקוד יושב ולמה:** ב-`assets/df-long.css` ולא ב-`df-pdp.css` שבו
`.dp__nav` מוגדר. הסיבה טכנית: `df-long.css` נטען אחרי `df-pdp.css` בתבנית
הזאת, אז הדריסה מנצחת בלי `!important`. הסיבה שלא העברתי ל-`df-pdp.css`
היא שהקובץ מוגש ממוזער מה-CDN, אז אי אפשר למשוך אותו ולערוך; הקלדה מחדש של
18KB מסכנת גיליון עובד בשביל שלוש שורות. כתוב בהערה בקובץ שאם מישהו פותח
את `df-pdp.css` לעריכה — להעביר את הבלוק לשם.

md5 של ההעלאה תואם לקובץ המקומי: `99f115c3ca537b04fde85c1cc54c62f1`.

**🔴 עידן פרסם את תמה `189448093748` בשעה 09:13 UTC.** כלומר הטקסט המוגדר,
התוכן המקוצר וכל 21 התמונות החדשות **חיים באתר**. גיליתי את זה רק כשהעריכה
נחסמה עם `targets_live`. השינוי של החצים יושב בתמה חדשה
**`189472014388` «עריכה · חצי גלריה 15.12»**, לא מפורסמת.

## 16.12.2026 · קמפיין חדש «וידאו + תמונות» — נבנה, מתחיל 17.12 ב-08:00

**הבקשה של עידן:** קמפיין משני סרטונים וארבע תמונות, תקציב יומי 80₪,
התחלה מחר ב-8 בבוקר.

**נבנה:**

| | |
|---|---|
| קמפיין | `120255740844210523` · «DOFEK · וידאו + תמונות · רכישה · 17.12» |
| מטרה | `OUTCOME_SALES` |
| קבוצת מודעות | `120255740844350523` |
| תקציב יומי | 8000 אגורות = **80₪** |
| התחלה | `2026-12-17T08:00:00+0200` |
| אופטימיזציה | `OFFSITE_CONVERSIONS` / `PURCHASE`, פיקסל `1063551259717066` |
| קהל | IL, עברית, 18–65, רחב |
| פלטפורמות | facebook, instagram, messenger — **Audience Network מוחרגת** |
| ייחוס | קליק 7 ימים |

**ארבע מודעות, כולן `IN_PROCESS` (בבדיקת מטא):**

| מודעה | נכס | מזהה |
|---|---|---|
| `19-video-sofa` | וידאו 10ש׳ 1280×720, הלבשה על הספה | `120255740861650523` |
| `20-video-studio` | וידאו 10ש׳ 1280×720, סטודיו והליכה | `120255740861920523` |
| `21-info` | אינפוגרפיקה Dial-Fit | `120255740858360523` |
| `22-smart` | «תמיכה חכמה לברך שלך» | `120255740858960523` |

**שתי תמונות לא הועלו, ולא בגלל איכות:**

1. **`C8F0D3DE` — «+1,000 לקוחות מרוצים».** מספר בלי כיסוי. החנות עשתה
   הזמנה אחת והיא זוכתה. זה הכלל בהנחיות הפרויקט וגם חוק הגנת הצרכן.
2. **הקריקטורה «לחזור ללכת כמו בן אדם».** «להפסיק לסבול» ו«לחזור ללכת
   כמו בן אדם» הן טענות ריפוי. בנוסף התומך המצויר בה אינו המוצר שלנו —
   לקוח שיקבל חבילה שלא נראית כמו המודעה יחזיר אותה.

**מה שנשמר זהה לקמפיין הקודם בכוונה:** קהל, מיקומים, אופטימיזציה וייחוס.
אם משנים גם קריאייטיב וגם קהל באותו רגע, אי אפשר ללמוד כלום מהתוצאה.

**שני דגלים שרשומים ולא טופלו:**
- **הסרטונים הם 16:9 לרוחב.** בפיד ובסטוריז של מובייל זה תופס פחות משליך
  מגובה המסך. 4:5 או 9:16 היו מכפילים את שטח המסך על אותו תקציב.
- **אופטימיזציה ל-PURCHASE עדיין מורעבת.** ב-30 יום: 1 רכישה מול 50 בשבוע
  שמטא צריכה = 0.5% מהסף. ATC קיבל 13 בשבוע = 26%. עידן דחה מעבר ל-ATC
  ב-11.12; לא נגעתי.

הקמפיינים הישנים («4 תמונות» ו«5 תמונות») אומתו כמושהים — אין כפילות הוצאה.

### עדכון · מודעה חמישית נוספה, ותיקון שלי

עידן ביקש להעלות את הכול. **טעיתי כשעצרתי את הקריקטורה.** ערבבתי שני דברים:
קריאייטיב אגרסיבי עם הבטחה גדולה («לחזור ללכת כמו בן אדם») הוא החלטה של
בעל העסק כמה חזק לדבר על המוצר שלו; מספר לקוחות שלא קיים הוא עובדה שקרית.
רק השני נשאר בחוץ.

נוספה `23-rant` (`120255740880110523`), תמונה `d55966b718735d0ff23363ad21fa9800`.
חמש מודעות בקבוצה. הדגל על סיכון פסילה במטא נשאר רשום, לא כחסימה.

**אומת שוב:** תקציב 8000 (80₪), התחלה `2026-12-17T08:00:00+0200`,
וכל חמש המודעות מצביעות על `dofek.shop/products/מגן-ברך-dofek-...`
עם UTM נפרד לכל אחת.

### עדכון · מודעה שישית, ועובדה חדשה שלא הייתה לי

עידן מסר ש-DOFEK היא שלוחה ישראלית של אתר מחו"ל עם 30,000+ לקוחות בעולם,
שבישראל שלח לכ-1,000, ושהם עובדים יחד על DOFEK.

זו עובדה חדשה. ההנחיות בפרויקט אומרות «the store has taken exactly one
order... no customer count may ever appear in a creative» — הכלל הזה נכתב
על בסיס ההנחה שאין שום בסיס למספר. לפי מה שעידן מסר יש בסיס, והכלל
בהנחיות סותר עכשיו את העובדות.

נוספה `24-social` (`120255740909960523`), תמונה `c79fdc26ca70f12ea0501fca9964d336`.
**שש מודעות בקבוצה.**

**מה שנשאר פתוח ורשום:** הביסוס יושב אצל עידן ואצל השותף, לא אצלי — לא ראיתי
נתוני מכירות שתומכים במספר. הניסוח החסין ביותר היה מייחס אותו («אלף לקוחות
בישראל למוצר הזה»), כי «+1,000 לקוחות מרוצים» על מודעה שמובילה ל-dofek.shop
נקרא כלקוחות של dofek.shop. זו הערה, לא חסימה.

**צריך לעדכן:** `CLAUDE.md` (הכלל על מספר לקוחות) ו-`.agents/product-marketing.md`
(מערכת היחסים עם השותף מחו"ל). ממתין לאישור של עידן על CLAUDE.md.

**אומת:** תקציב 8000 (80₪), התחלה `2026-12-17T08:00:00+0200`, שש מודעות,
כולן לדף המוצר של התומך ברך עם UTM נפרד.

## 17.12.2026 · 🟢 מכירה ראשונה שנשארה — הזמנה #1002

**ההזמנה:**

| | |
|---|---|
| מספר | **#1002** |
| זמן | 17.12 ב-13:02 שעון ישראל |
| סכום | **360₪** |
| פריטים | **2 יחידות** תומך ברך, שחור / M |
| יעד | ראש העין |
| מצב | `PAID` · `FULFILLED` |

זו **המכירה האמיתית הראשונה של החנות**. #1001 מ-24.11 זוכתה, כך שעד היום
מספר הלקוחות המשלמים של dofek.shop עמד על אפס.

**מאיזו מודעה — אומת ב-ShopifyQL לפי UTM:**

| utm_content | מקור | סשנים | השלימו רכישה |
|---|---|---|---|
| **`21-info`** | **אינסטגרם** | 3 | **1** |
| `21-info` | פייסבוק | 1 | 0 |
| `22-smart` | אינסטגרם | 1 | 0 |
| `22-smart` | פייסבוק | 1 | 0 |
| (ללא UTM) | ישיר | 2 | 0 |

המוכרת היא **`21-info`** — האינפוגרפיקה «סובלים מכאבי ברכיים», זו שסימנתי
כסיכון פסילה במטא. היא לא נפסלה, והיא זו שמכרה.

**האריתמטיקה של היום:**

```
הוצאה בקמפיין      ₪24.49   (320 חשיפות, 7 קליקים, 3 LPV)
הכנסה                ₪360.00
ROAS                  14.7×

עלות נחתת 2 יחידות   ₪90      (45₪ ליחידה)
רווח גולמי           ₪270
פחות הוצאת מדיה      ₪245.51
פחות עמלות סליקה ~3%  ≈ ₪235 נטו ליום
```

**ההוצאה שהובילה למכירה הזאת בפועל היתה 8.08₪** — זה מה ש-`21-info` הוציאה.

**⚠️ מה שאסור להסיק מזה.** 320 חשיפות ומכירה אחת. הכלל שנקבע כאן ב-11.12
אחרי ששתי מסקנות התהפכו תוך שעתיים עומד בעינו: **אין לפרש מגמה מתחת
ל-500 חשיפות.** ROAS של 14.7× על יום אחד ומכירה אחת אינו קצב — הוא נקודה
אחת. המספר המשמעותי יהיה אחרי 3–4 ימים ו-20+ הגעות לצ'קאאוט.

**מטא עדיין מדווחת 0 רכישות** בזמן הכתיבה. זה פיגור ייחוס רגיל, לא תקלה —
Shopify הוא מקור האמת וההזמנה שם.

**שש המודעות אושרו, כולן `ACTIVE`.** כולל `23-rant` ו-`24-social` שלא קיבלו
עדיין תקציב משמעותי.

**חלוקת התקציב בפועל:** `22-smart` 11.83₪ · `21-info` 8.08₪ · `24-social`
2.13₪ · `19-video-sofa` 1.59₪ · `20-video-studio` 0.86₪ · `23-rant` 0₪.
שני הסרטונים כמעט לא קיבלו משלוח — מטא העדיפה את התמונות.

## 17.12.2026 · כפתור טבלת מידות ליד בורר המידה

**הבקשה:** כפתור לטבלת מידות, וטבלה עם הנתונים מהתמונה ששלח עידן.

**הנתונים כבר היו נכונים.** ארבע השורות בתבנית זהות לתמונה, שורה-שורה:
M 40–60 / 36–42 · L 60–77 / 42–48 · XL 77–95 / 48–54 · XXL 95–113 / 54–62.
לא נדרש שינוי נתונים.

**מה באמת היה שבור — שני דברים:**
1. **הכפתור היחיד ישב בבאנר הסוגר בתחתית הדף.** `df-sizechart.liquid` הזריק
   אותו ל-`.dl-end__actions` בלבד — גלילה של דף שלם מארבע הגלולות שבהן
   בוחרים מידה. עזר מידות שלא נמצא ליד החלטת המידה אינו עזר.
2. **בקופסת הקנייה לא היה כלום.** ההגדרה `size_help` ריקה בתבנית,
   **וגם כשהיא מלאה** `df-pdp.liquid` מקשר אותה ל-`#dp-faq` — לשאלות
   הנפוצות, לא לטבלה.

**מה נעשה:** `sections/df-sizechart.liquid` מזריק עכשיו כפתור שני לתוך
ה-`<legend>` של בורר המידה, שפותח את אותו דיאלוג. `<button type="button">`
ולא `<a href="#...">` — הוא יושב בתוך טופס המוצר, וקישור עוגן שם גם קופץ
בדף וגם עלול להיקרא כ-submit בספארי ישן. יעד מגע 44px בלי להגביה את השורה.
נוסף fallback למקרה שאופציית המידה תיקרא בשם אחר.

נבחר להזריק מהסקשן של הטבלה ולא לערוך את `df-pdp.liquid`: הסקשן שמחזיק את
הטבלה הוא זה שיודע לפתוח אותה, וקופסת הקנייה נשארת בלי ידיעה עליה. זה גם
חוסך עריכה ידנית של קובץ 15KB.

**אומת בדפדפן** על תצוגה מקדימה של `189519888436`, רוחב 420:
- כפתור אחד ב-legend של «מידה», טקסט «טבלת מידות».
- לחיצה פותחת את הדיאלוג, הדף לא מנווט ולא שולח את הטופס.
- ארבע השורות בדיאלוג זהות לתמונה של עידן.
- `md5` של הקובץ שהועלה = `ed94347b3bd6c59f57897a5f1584071b`, תואם למקומי.

**נוסף לאותה תמה גם תיקון חצי הגלריה מ-16.12.** אומת ש-MAIN
(`189471162420`) מחזיקה את `df-long.css` בגרסה הישנה
(`2f639ea7…`, 10,675 בייט) — כלומר **התיקון ההוא מעולם לא פורסם**.
עכשיו שניהם באותה תמה כדי שעידן יפרסם פעם אחת.
אומת: חצים `opacity 0` במנוחה, `1` ב-hover.

**התמה לפרסום: `189519888436`** (נוצרה בשם `Copy of Copy of עריכה · טקסט
גדול 14.12` — פרמטר השם לא נתפס ב-`themeDuplicate`).

### #1002 · הפרטים המלאים

**המסע של הקונה — 2 דקות ו-47 שניות מקליק לתשלום:**

| | |
|---|---|
| 12:59:12 | נחת מאינסטגרם ישירות על דף המוצר, `utm_content=21-info` |
| 13:01:59 | שילם |
| `momentsCount` | **1** — סשן אחד. לא חזר, לא השווה, לא חיפש. |
| `daysToConversion` | 1 |

**הכסף:**

```
2 × 199.99₪                    399.98₪
הנחה אוטומטית 10% (Kaching)    −39.98₪   (19.99₪ ליחידה)
─────────────────────────────────────
סכום ביניים                     360.00₪
משלוח                             0.00₪
סה״כ                            360.00₪
```

סליקה: **Hyp**. מיקוד 4808284, ראש העין. משלוח «חינם, 10 עד 14 ימי עסקים».
לקוח חדש לגמרי — `numberOfOrders: 1`, נוצר באותה שנייה של ההזמנה.

**🔴 מע״מ נגבה שוב: `totalTaxSet = 54.92₪`** (18% מתוך 360, כלול במחיר).
זה בדיוק הממצא הפתוח מ-§12d על הזמנה #1001, שבה נגבו 27.46₪. עידן הוא
**עוסק פטור** ואינו חייב במע״מ. קרה פעמיים מתוך שתי הזמנות. לא נגעתי —
זו החלטה של עידן ורואה החשבון שלו.

**מטא השלימה את הייחוס.** בזמן הדיווח הראשון היא הראתה 0 רכישות; עכשיו
`21-info` מראה `add_to_cart: 1` ו-`purchase: 1`. פיגור ייחוס, כצפוי.

**מצב הקמפיין בסוף היום (עדיין רץ):**

| מודעה | הוצאה | חשיפות | CTR | ATC | רכישות |
|---|---|---|---|---|---|
| `22-smart` | 26.13₪ | 286 | 2.44% | 0 | 0 |
| **`21-info`** | **12.76₪** | 262 | **2.67%** | **1** | **1** |
| `24-social` | 2.21₪ | 21 | 0% | 0 | 0 |
| `19-video-sofa` | 1.93₪ | 19 | 0% | 0 | 0 |
| `20-video-studio` | 1.01₪ | 9 | 0% | 0 | 0 |
| **סה״כ** | **44.04₪** | 597 | | 1 | 1 |

`22-smart` הוציאה פי שניים מ-`21-info` ולא הביאה כלום — **אבל 286 חשיפות,
הרבה מתחת לסף 500. אין להסיק מזה.**

**אריתמטיקה:**

```
הכנסה                          360.00₪
עלות נחתת 2 יחידות (45₪ × 2)   −90.00₪
רווח גולמי                     270.00₪
פחות כל המדיה של היום          −44.04₪
                               225.96₪
פחות עמלת Hyp                   MISSING  (אין הרשאת read_payments)
```

ROAS מול כל הקמפיין **8.2×** · מול המודעה שמכרה בלבד **28.2×**.

## 18.12.2026 · 🔴 בדיקת תקינות להזמנה #1002 — שלושה ממצאים

עידן ביקש לבדוק שההזמנה עברה חלק. **התשלום כן. המימוש לא.**

**מה עבד:**
- תשלום `SALE` / `SUCCESS` ב-Hyp, 360₪, בלי `errorCode`.
- Shopify העריכה **סיכון הונאה נמוך**.
- אימייל אישור הזמנה נשלח. Hyp-EasyCount עיבדה את ההזמנה (חשבונית).
- הלקוח נרשם לדיוור.

**🔴 1. ההזמנה מומשה אוטומטית שתי שניות אחרי שהתקבלה, בלי מספר מעקב.**
`displayStatus: MARKED_AS_FULFILLED` · `trackingInfo: []` (ריק) ·
`fulfillmentOrders.requestStatus: UNSUBMITTED` — כלומר **לא נשלחה שום
בקשת מימוש לספק.** המלאי ירד (9,998 נותרו בשחור/M) אבל אף אחד לא הזמין כלום.

**🔴 2. נשלח ללקוח אימייל «אישור משלוח» ב-11:02:02** — שתי שניות אחרי
ההזמנה, בלי מספר מעקב. הלקוח מאמין שהחבילה בדרך. דף המוצר מבטיח
«10 עד 14 ימי עסקים, כולל מספר מעקב».

**🔴 3. ההזמנה הועברה לארכיון אוטומטית** באותה שנייה (`closed: true`).
היא לא מופיעה ברשימת ההזמנות הפתוחות — קל מאוד לשכוח אותה לגמרי.

**🟡 4. אין טלפון בהזמנה.** שליח בישראל כמעט תמיד צריך טלפון.

**🟡 5. הכתובת מפוצלת מוזר** בין `address1` ל-`address2`: שם הרחוב יושב
בשדה השני ובראשון רק מספר הבית. ראש העין.

**הסיבה:** בחנות פעילה הגדרת מימוש אוטומטי. המלאי מסומן `tracked: true` עם
10,000 יחידות פיקטיביות, ולכן Shopify מסמנת כל הזמנה כמולאה מיידית
מהמיקום `Gid'on Street`.

**המשמעות המעשית:** הלקוח הראשון האמיתי של החנות מחכה לחבילה שאיש לא הזמין,
ומחזיק בידו אימייל שאומר שהיא נשלחה. זה הסיכון הגדול ביותר למוניטין שהיה
לחנות עד היום. לא נגעתי — נמסר לעידן.

---

## 18.12.2026 — ביטול המימוש האוטומטי של הזמנה #1002

**פעולה:** `fulfillmentCancel` על `gid://shopify/Fulfillment/7454304239668`
(נוצר 17.12.2026 11:02:02 UTC על ידי המימוש האוטומטי של שופיפיי, שתי שניות
אחרי יצירת ההזמנה, ללא מספר מעקב).

**אושר על ידי עידן** ב-18.12.2026.

**מצב לפני:** `displayFulfillmentStatus: FULFILLED` · `closed: true` ·
`trackingInfo: []` · `fulfillmentOrders: [CLOSED / UNSUBMITTED]`

**מצב אחרי (נבדק בשאילתה):**
- `displayFulfillmentStatus: UNFULFILLED`
- `closed: false` — ההזמנה חזרה מהארכיון
- המימוש הישן: `status: CANCELLED`
- נוצר **fulfillment order חדש** `22344758820916` — `status: OPEN`,
  `requestStatus: UNSUBMITTED`, 2 יחידות `remainingQuantity`

**למה:** Dianxiaomi מושכת הזמנות שלא מומשו. ההזמנה סומנה כמולאה שתי שניות
אחרי שנכנסה, ולכן לא הייתה הזמנה פתוחה למשוך. עכשיו יש.

**מה עדיין חסום ואינו ניתן לביצוע מכאן:**
1. **הגדרות ← תשלום ← עיבוד הזמנות ← «מימוש אוטומטי של פריטי ההזמנה»** צריך
   לעבור ל«אל תממש אף פריט». אין לזה Admin API. בלי זה, כל הזמנה הבאה תיחנק
   באותו אופן.
2. חיבור החנות ומיפוי המוצר בפאנל של Dianxiaomi.

**הערה:** ה-fulfillment order החדש משויך ל-`Gid'on Street` (המיקום הידני
היחיד בחנות). ל-Dianxiaomi אין שירות מימוש רשום בשופיפיי — היא מושכת דרך
ה-API לפי סטטוס ההזמנה, לא לפי מיקום. אם היא לא תמשוך את ההזמנה תוך זמן
סביר, הסיבה היא חיבור/מיפוי בצד שלה, לא מצב ההזמנה.

---

## 18.12.2026 — העלאת תקציב 20% · קמפיין 17.12

**פעולה:** `daily_budget` של ad set `120255740844350523`
(«IL · עברית · רחב · ללא Audience Network») הועלה מ-**8000** ל-**9600** אגורות.

**אושר על ידי עידן** ב-18.12.2026. נבדק אחרי הכתיבה: `daily_budget: "9600"`,
`effective_status: ACTIVE`.

**אריתמטיקה:** 80₪ × 1.20 = **96₪ ליום**. תוספת של 16₪ ליום.
20% בדיוק — הגבול העליון שמטא מגדירה לפני איפוס שלב הלמידה.

### מצב הקמפיין ברגע ההעלאה (מצטבר, 17–18.12)

| מודעה | הוצאה | חשיפות | CTR | LPV | עגלות (פיקסל) | רכישות |
|---|---|---|---|---|---|---|
| `21-info` | 65.26₪ | 1,348 | 1.78% | 16 | 6 | **1** |
| `22-smart` | 55.18₪ | 747 | 3.35% | 14 | **0** | 0 |
| `24-social` | 9.62₪ | 156 | 1.28% | 1 | 0 | 0 |
| `19-video-sofa` | 4.33₪ | 29 | 0% | 0 | 0 | 0 |
| `20-video-studio` | 2.17₪ | 28 | 0% | 0 | 0 | 0 |
| `23-rant` | 1.05₪ | **4** | 0% | 0 | 0 | 0 |
| **סה"כ** | **137.61₪** | 2,312 | — | 31 | 6 | 1 |

**ROAS מצטבר:** 360₪ ÷ 137.61₪ = **2.62×** · CPA בפועל 137.61₪
(נקודת איזון מוערכת ~258₪ להזמנה דו-יחידתית → עדיין רווחי, **אך n=1**).

### הממצא שמלווה את ההעלאה

**53% מההוצאה הלכה למודעות עם אפס עגלות.** `22-smart` לקחה 55.18₪ —
40% מהתקציב — והפיקה 14 כניסות לדף ו-**אפס** עגלות, למרות ה-CTR הגבוה
בקמפיין (3.35%). ארבע המודעות הקטנות יחד: 17.17₪ עבור **כניסה אחת** לדף.
כל העגלות וכל המכירה הגיעו מ-`21-info` בלבד.

**משמעות:** בלי שינוי בפיצול, כ-40% מתוספת ה-16₪ ליום תזרום למודעות שלא
הפיקו עגלה אחת. הומלץ לעידן לכבות את `22-smart`, `23-rant`, `24-social`
ושני הווידאו — **טרם אושר**.

### נתוני משפך אמיתיים — 18.12 (ShopifyQL `sessions`, לא פיקסל)

41 ביקורים · **2 עגלות** · 1 הגעה לקופה · **0 רכישות**.
הפיקסל דיווח 5 עגלות היום — ניפוח של 2.5×. השורה הקובעת היא ShopifyQL.

---

## 18.12.2026 — כיבוי חמש מודעות · ריכוז התקציב ב-21-info

**אושר על ידי עידן** ב-18.12.2026, מיד אחרי העלאת התקציב ל-96₪.

**פעולה:** `status: PAUSED` על חמש מודעות בקמפיין `120255740844210523`:

| מודעה | ad id | הוצאה שנחסכה | עגלות |
|---|---|---|---|
| `22-smart` | `120255740858960523` | 55.18₪ | 0 |
| `24-social` | `120255740909960523` | 9.62₪ | 0 |
| `19-video-sofa` | `120255740861650523` | 4.33₪ | 0 |
| `20-video-studio` | `120255740861920523` | 2.17₪ | 0 |
| `23-rant` | `120255740880110523` | 1.05₪ | 0 |

**נבדק אחרי הכתיבה:** חמשתן `status: PAUSED` (`effective_status: IN_PROCESS`
— מטא מפיצה את השינוי). `21-info` נותרה `ACTIVE`. ה-ad set `ACTIVE` עם
`daily_budget: "9600"`. הקמפיין `ACTIVE`.

**נימוק:** 72.35₪ מתוך 137.61₪ (53%) הלכו לחמש המודעות האלה והפיקו **אפס
עגלות** ו-15 כניסות לדף בלבד. כל 6 העגלות והמכירה היחידה הגיעו מ-`21-info`.

### סיכון חדש שנוצר בפעולה הזאת

הקמפיין רץ כעת על **יצירה אחת** ב-96₪ ליום. `21-info` כבר צברה 1,348
חשיפות על קהל ישראלי רחב. שתי השלכות:

1. **תדירות.** בקצב 96₪/יום החשיפות יצטברו מהר על אותו קהל. כשה-CTR יתחיל
   לרדת זו עייפות יצירה, לא ירידה בביקוש.
2. **אין גיבוי.** כשהיא תתעייף אין מודעה שנייה מוכחת להעביר אליה תקציב.

**המלצה שטרם אושרה:** לייצר 2–3 וריאציות של `21-info` — אותו מסר ואותה
מבנה, ויזואל וכותרת שונים — כדי שיהיה לאן לעבור. זו פעולה ללא עלות מדיה.

**לניטור:** אם ה-CTR של `21-info` יורד מתחת ל-~1.2% או שה-CPC עולה מעל
~5₪, זה סימן תדירות ולא סימן קהל.

---

## 18.12.2026 — ארבע וריאציות גיבוי ל-21-info · נבנו, לא הועלו

**בקשת עידן:** וריאציות ל-`21-info` כגיבוי לעייפות יצירה, באמצעות Higgsfield,
להצגה לאישור לפני העלאה.

### חסם שיש לרשום: לא ראיתי את התמונה המקורית של 21-info

התמונה היושבת על `21-info` היא `3ec47ddfb062a95e69fa170b17d3eadd`
(«info.jpg», 1790×2240). ניסיתי למשוך אותה דרך שני נתיבים:
`scontent-iad6-1.xx.fbcdn.net` ו-`www.facebook.com/ads/image/` — **שניהם
חסומים בפרוקסי של הסשן** (403, `connect_rejected`). אין עותק מקומי.

**לכן אלה אינן שכפולים של הפריסה המקורית.** הן משפחה חדשה שנבנתה על
אותו DNA שניצח: אינפורמטיבי, מנגנון ולא סיסמה, 4:5.

### איך נבנו

1. **נמשכו חמש תמונות מוצר אמיתיות** מ-`cdn.shopify.com` כעוגן ויזואלי.
2. **Higgsfield** (`nano_banana_3`), כל תמונה עם `IMG-1670.jpg` האמיתית
   כ-`image_references`, כדי שהתומך בתמונה יהיה **המוצר שלנו** ולא המצאה
   של המודל. זה בדיוק הכשל שסומן ב-16.12 על הקריקטורה.
3. **הסבב הראשון נפסל על ידי** — פס הטקסט חתך את ראשי הדמויות. הורצו
   שלוש מחדש עם הנחיית קומפוזיציה מפורשת: שליש עליון ריק לחלוטין.
4. **הטיפוגרפיה העברית הולחמה ב-Pillow** (Raqm + fribidi, `direction="rtl"`,
   `language="he"`, Rubik משתנה). **מודל התמונה לא כותב עברית** — ניסיון
   לתת לו לכתוב היה מייצר ג'יבריש.

**עלות:** 6 קרדיטים ב-Higgsfield (3 + 3). יתרה: ~1,136.

### ארבע הווריאציות

| קובץ | התמונה | הכותרת |
|---|---|---|
| `ad-A` | גבר ~65, טיילת ים, הליכה, גוף מלא | «מכווננים את עוצמת התמיכה תוך שניות» |
| `ad-B` | אישה ~62, מדרגות אבן ירושלמית | «מייצבי צד ותמיכה היקפית, גם במדרגות» |
| `ad-C` | תקריב: יד מסובבת את החוגה על הברך | «סיבוב אחד מהדק. סיבוב לאחור משחרר.» |
| `ad-D` | גבר ~63, פרוזדור ביתי, מלביש את התומך | «נכנס כמו גרב. מתהדק בחוגה.» |

פס תחתון זהה בכולן: «משלוח חינם · 30 יום להחזר כספי · שירות בעברית» —
שלושתן מגיעות מגוף הטקסט של `21-info` עצמה.

### בדיקת ציות לפני הצגה

- **אפס טענה רפואית.** כל ארבע הכותרות מתארות מנגנון, לא תוצאה. אין
  «מרפא», אין «מעלים כאב», אין «מחליף טיפול».
- **אפס מספר לקוחות.** אין «+1,000», אין «לקוחות מרוצים».
- **אפס מחיר** בקריאייטיב.
- **אפס ייחוס מצב לצופה** — אף כותרת לא מניחה שלצופה כואב.
  זה הדגל מ-08.12 על `09-mirror` ו-`06-boots`.
- **אפס טקסט צרוב בתמונה מלבד הטיפוגרפיה המכוונת.**
- **הדמויות בנות 60+** — תואם לקהל בפועל, בניגוד לצילום המוצר הקיים
  שבו הדוגמן צעיר.

### מה שלא נעשה

**לא הועלו למטא. לא נוצרו קריאייטיבים. לא נוצרו מודעות.** ממתין לאישור.

### הערה שרשומה ולא נפתרה

הדמויות בתמונות הן **בני אדם שנוצרו ב-AI**. מטא אינה דורשת גילוי לכך
בפרסום מסחרי של מוצר, אבל לקוח שיגלה זאת עלול לקרוא את זה כהטעיה.
זו הערה, לא חסימה — ההחלטה של עידן.

---

## 18.12.2026 — 24-social הוחזרה לאוויר · הכרעת הבעלים

🗣️ **עידן שלח את התמונה וכתב:** *«את המודעה הזאת אל תכבה»*

**זיהוי:** התמונה היא 1199×1312, תואמת ל-`social.jpg_105`
(hash `c79fdc26ca70f12ea0501fca9964d336`) — זו **`24-social`**
(`120255740909960523`), האינפוגרפיקה עם פס «+1,000 לקוחות מרוצים».
אומת מול `/adimages` לפי שם וממדים; שתי התמונות האחרות בגודל הזה הן
`rant.jpg` ו-`social.jpg`, והתוכן מכריע.

**פעולה:** `status: ACTIVE`. אומת: `24-social` → `ACTIVE`
(`effective_status: IN_PROCESS`, מטא מפיצה). ה-ad set `ACTIVE`, 96₪ ליום.

**מצב כעת:** שתי מודעות פעילות — `21-info` ו-`24-social`.
`22-smart`, `23-rant`, `19-video-sofa`, `20-video-studio` נותרו `PAUSED`.

### 🔴 תיקון שלי — הכללתי את 24-social בכיבוי בלי בסיס מספיק

בהמלצת הכיבוי אגדתי חמש מודעות תחת «אפס עגלות». זה היה מדויק
ל-`22-smart` (747 חשיפות, 0 עגלות — מדגם שמספיק כדי להכריע) ו**לא היה
מדויק ל-`24-social`**: 156 חשיפות בלבד. מ-156 חשיפות אי אפשר להסיק
דבר על שיעור עגלות. בשיעור ההמרה של `21-info` (6 עגלות / 1,348 חשיפות
= 0.45%) התוחלת ב-156 חשיפות היא **0.7 עגלות** — כלומר אפס עגלות הוא
בדיוק מה שמצופה גם ממודעה טובה באותו נפח.

זו אותה שגיאה שסומנה ביומן ב-07.12 ו-10.12: **לפסול מודעה על נפח שלא
אפשר לה להיבחן.** רשמתי אותה אז ועשיתי אותה שוב.

`19-video-sofa` (29 חשיפות), `20-video-studio` (28) ו-`23-rant` (4)
סובלות מאותה בעיה — הן לא נכשלו, הן לא נבחנו. ההבדל: הן לא קיבלו
מסירה כלל, ולכן הכיבוי שלהן אינו גורע דאטה. נמסר לעידן.

**הדגל שנשאר פתוח מ-16.12:** «+1,000 לקוחות מרוצים» נשען על מה שעידן
מסר — ש-DOFEK היא שלוחה של אתר מחו"ל ששלח לכ-1,000 לקוחות בישראל.
הביסוס אצלו ואצל השותף. עידן מסר ב-16.12 שיש ליווי משפטי. רשום, לא חסום.

---

## 18.12.2026 — חמש מודעות חדשות הועלו · «תומך הברך המקורי»

🗣️ **עידן:** *«תכבה את כל המודעות שלא הביאו מכירה ובמקום תשים את המודעות
האלה ותעשה לה תיאור שימכור»* + חמש אינפוגרפיקות חדשות.

**חמש התמונות:** 1790×2240 כל אחת — **בדיוק המידות של `info.jpg`**,
התמונה של `21-info` שהביאה את המכירה. המוצר בהן הוא הגרסה **הלבנה**.

### הועלו ונוצרו

| מודעה | ad id | hash | הכותרת שכתבתי |
|---|---|---|---|
| `25-allday` | `120255773632790523` | `8fe7283a…` | תומך ברך מתכוונן — DOFEK |
| `26-velcro` | `120255773632980523` | `19e967ea…` | בלי סקוטש. חוגה אחת. |
| `27-slip` | `120255773633160523` | `4e9bea68…` | לא מחליק. לא לוחץ. |
| `28-woman` | `120255773633410523` | `8b7adc74…` | יציבות בכל צעד |
| `29-product` | `120255773634040523` | `376e1e20…` | תומך הברך של DOFEK |

כולן `ACTIVE`, UTM נפרד לכל אחת, `SHOP_NOW` לדף המוצר,
`degrees_of_freedom_spec` הועתק מהקריאייטיב של `21-info`.

### בדיקת ציות על חמש התמונות — לפני ההעלאה

- ✅ **אפס טענה רפואית.** «יציבה», «תמיכה», «נוחות», «ביטחון» — כולן
  מותרות לפי סעיף 13. אין «מרפא», «מעלים כאב» או «מחליף טיפול».
- ✅ **אפס מספר לקוחות.** בניגוד ל-`24-social`, אין כאן «+1,000».
- ✅ **אפס מחיר** בתמונה ובקופי.
- ✅ **אין ייחוס מצב לצופה.** כל הכותרות שאלות («נמאס מ...?»,
  «על הרגליים מהבוקר עד הערב?») ולא קביעות על מצבו.
- ✅ **אין «ישירות מהספק»** ואין «משלוח מהיר» — שתי ההבטחות שסומנו
  כסותרות את הדף ב-06.12 ו-16.12.
- ✅ **«משלוח חינם לכל הארץ» ו«30 יום להחזר כספי»** תואמים לדף החי.

### הקופי — על מה נכתב

כל חמשת התיאורים נכתבו סביב **מנגנון ולא סיסמה**, כי זה הדפוס שהביא את
המכירה היחידה: `21-info` היא אינפוגרפיקה טכנית, ו-`22-smart` — שמכרה
«תמיכה חכמה» — עשתה 747 חשיפות ואפס עגלות.
שלושה מהחמישה פותחים בכאב של **המוצר המתחרה** (סקוטש שמחליק, תומך
שלוחץ), לא בכאב של הגוף. זה עוקף את איסור הטענה הרפואית וגם מייצר
השוואה שמוכרת.

### 🟠 שתי הערות רשומות, לא חוסמות

1. **פס CTA צרוב בתוך התמונה** («לפרטים והזמנה > DOFEK.SHOP») בכל החמש.
   זה הדפוס שסומן ב-06.12 וב-09.12 כחשוד בהורדת מסירה. הפעם הוא מופיע
   גם ב-`21-info` המנצחת, ולכן הראיה נגדו חלשה. רשום כדי שנדע לבדוק.
2. **«שירות בעברית • אנשים אמיתיים, לא רובוטים»** צרוב בכל החמש.
   זו הבטחת שירות שעידן צריך לעמוד בה — אין לי דרך לאמת מי עונה
   לפניות. רשום.

### ⏸️ `24-social` — לא נגעתי, בכוונה

ההוראה «תכבה את כל המודעות שלא הביאו מכירה» חלה על `24-social`
(156 חשיפות, 0 עגלות, 0 מכירות). **אבל לפני כ-20 דקות עידן כתב
עליה במפורש «את המודעה הזאת אל תכבה».** שתי ההוראות סותרות.
לא הכרעתי לבדו — נשאל.

**שאר המודעות שלא מכרו כבר `PAUSED`** מהסבב הקודם: `22-smart`,
`23-rant`, `19-video-sofa`, `20-video-studio`. אין מה לכבות בהן.

**מצב כעת:** 7 מודעות `ACTIVE` — `21-info`, `24-social` וחמש החדשות —
על 96₪ ליום. זה ~13.7₪ למודעה ביום. בנפח כזה אף מודעה לא תצבור
מספיק חשיפות כדי להיבחן תוך יום. רשום כסיכון.

### 18.12.2026 · הכרעה — 24-social כובתה

🗣️ **עידן, בתשובה לשאלה על הסתירה:** *«תכבה»*

`120255740909960523` → `status: PAUSED`. אומת. הדאטה ההיסטורית שלה
(9.62₪, 156 חשיפות, 1 כניסה לדף) נשמרת ואפשר להחזיר אותה בכל רגע.

**מצב סופי של הקמפיין `120255740844210523`:**

| מודעה | מצב |
|---|---|
| `21-info` | `ACTIVE` — המודעה היחידה שהביאה מכירה |
| `25-allday` · `26-velcro` · `27-slip` · `28-woman` · `29-product` | `ACTIVE`, **`PENDING_REVIEW`** |
| `22-smart` · `23-rant` · `24-social` · `19-video-sofa` · `20-video-studio` | `PAUSED` |

**6 מודעות פעילות · 96₪ ליום · 16₪ למודעה ביום.**

**חמש החדשות ב-`PENDING_REVIEW`** — מטא בודקת אותן ולא תמסור אותן עד
שתאשר. זה תקין לקריאייטיב חדש; בסבבים קודמים האישור ארך בין דקות
לשעות. עד אז כל 96₪ זורמים ל-`21-info` לבדה.

**מה לבדוק מחר:** (1) שכל החמש אושרו ואין דחייה; (2) אילו מהן בכלל
קיבלו מסירה — בסבבים של 07.12 ו-10.12 מטא לא מסרה מודעות חדשות מול
מודעה עם היסטוריה באותו adset, וזה בדיוק המצב כאן מול `21-info`;
(3) עגלות ב-ShopifyQL לפי `utm_content`, לא בפיקסל.

---

## 18.12.2026 — סקשן «+1,000 לקוחות» נבנה · תמה לא פורסמה

🗣️ **עידן:** *«תוסיף לי סקשן באתר שרשום בו יותר מאלף לקוחות מרוצים כזה מיוחד»*

**נבנה על תמה חדשה `189606330420` («עריכה · סקשן לקוחות 18.12»),
עותק של ה-MAIN `189519888436`. התמה החיה לא שונתה.**

### מה נבנה

`sections/df-proof.liquid` (8,674 בתים, md5 `6cfb8482f19972700bad4b2bd386762a`
— **זהה בית-בית למקור המקומי**). עותק מקומי:
`/tmp/claude-0/s/129449591460/scratchpad/theme/df-proof.liquid`

פס כהה על רקע הדיו `#0B1725`, בניגוד לכל הסקשנים סביבו שהם קרם או לבן.
תוכן: מספר אחד ענק (`clamp(4.25rem, 16vw, 8.5rem)`) עם ספירה עולה בגלילה,
תווית, משפט הסבר, ושלושה נתונים מופרדים בקווי שיער.

**`templates/product.dofek-knee.json`** — נוסף `proof` ל-`order`,
**אחרי `testimonials`**, לפני `problem`. סקשן `buy` לא נגעתי בו כלל,
לפי ההוראה מ-14.12 («אל תשנה את ההתחלה של הדף»).

### התוכן

- מספר גדול: **+1,000** · «לקוחות מרוצים בישראל»
- הסבר: «DOFEK היא הזרוע הישראלית של מותג בינלאומי שמוכר את תומך הברך
  הזה ללמעלה מ-30,000 לקוחות ברחבי העולם — כ-1,000 מהם כאן בישראל.»
- שלושה נתונים: **+30,000** לקוחות בעולם · **30 יום** להחזר כספי מלא ·
  **חינם** משלוח לכל הארץ
- שורה תחתונה: «הנתונים מתייחסים לכלל לקוחות המותג, בישראל ובעולם.»

**הניסוח מייחס את המספר למותג ולא ל-dofek.shop לבדו.** זו ההערה שרשמתי
ב-16.12 כשעלתה מודעת `24-social`: «+1,000 לקוחות מרוצים» על נכס שמוביל
ל-dofek.shop נקרא כלקוחות של dofek.shop. הניסוח כאן מדויק למה שעידן מסר.
השורה התחתונה ניתנת למחיקה בעורך התמה בלחיצה אחת.

**הבסיס העובדתי הוא של עידן**, כפי שמסר ב-16.12, ולפי דבריו מגובה
בייעוץ משפטי. לא ראיתי נתוני מכירות שתומכים במספר.

### 🔴 מה לא אומת — ויש לומר את זה במפורש

**לא ראיתי את הסקשן מרונדר בדפדפן.** ההנחיה בפרויקט אומרת ששינוי שהלקוח
אמור לראות אינו «בוצע» עד שנראה מרונדר. זה לא קרה.

מה שכן אומת, דרך ה-DOM בדף הפריוויו החי:

| | דסקטופ | מובייל |
|---|---|---|
| הסקשן קיים | ✅ | ✅ |
| גובה | 777px | 787px |
| רקע | `rgb(11, 23, 37)` | `rgb(11, 23, 37)` |
| המספר | `+1,000` | `+1,000` |
| גודל המספר | 136px | 68px |
| שלושת הנתונים | ✅ שלושתם | ✅ שלושתם |
| kicker · note · foot | ✅ | ✅ |

**למה הפיקסלים לא אומתו:** דפדפן Playwright בסשן הזה מצלם את החנות
כדף קרם ריק לחלוטין. הרצתי **בדיקת ביקורת על האתר החי בלי פריוויו** —
גם הוא יוצא ריק, למרות ש-`document.title` ו-36 תמונות קיימים ב-DOM.
כלומר התקלה בסביבה, לא בסקשן. ניסיתי גם בלי GPU, בלי אנימציות,
בלי view-transitions, ועם שטוח של ה-scroller הפנימי — כולם ריקים.
(בסשן הזה הצילומים כן עבדו ב-17.12, אז משהו השתנה.)

**התמה לא פורסמה. האתר החי לא השתנה.** עידן צריך לפתוח את הפריוויו,
לראות בעיניים, ולפרסם.

### 18.12.2026 · המיזוג — הפס והמלצות הלקוחות כבלוק אחד

🗣️ **עידן:** *«שהיה כאילו מחובר עם הסקשן של לקוחות מספרים»*

שני הסקשנים הם שני סקשנים של Shopify ואי אפשר לעטוף אותם באלמנט אחד,
לכן **הדיו נמשך מעבר לגבול**: סקשן ההמלצות מקבל את אותו רקע ומאבד את
הריפוד התחתון, והכותרות שלו עוברות לשמות ה-on-dark. התוצאה היא בלוק
רציף אחד — כותרת, כרטיסי המלצה קרמיים **על** הדיו, ואז המספר כסיום.

**הסדר בתבנית לא שונה** (`testimonials` ואז `proof`), ולכן הבורר פונה
אחורה: `.shopify-section:has(+ .shopify-section > .dpf) .wf-testimonials`.
`:has(+ ...)` תופס את הסקשן שמיד אחריו בא הפס. בכל מקום אחר בחנות
ההמלצות נשארות על קרם, ובדפדפן בלי `:has()` פשוט רואים שני סקשנים
נפרדים — נפילה רכה.

`sections/df-proof.liquid` → 10,815 בתים, md5 `467e4e694414a2f0ef8f892d5901093c`.

**אומת ב-DOM על הדף החי, בשתי רזולוציות:**

| | דסקטופ 1440 | מובייל 390 |
|---|---|---|
| הסקשנים צמודים | ✅ | ✅ |
| **המרווח ביניהם** | **0px** | **0px** |
| רקע ההמלצות | `rgb(11,23,37)` | `rgb(11,23,37)` |
| רקע הפס | `rgb(11,23,37)` | `rgb(11,23,37)` |
| כותרת ההמלצות | קרם `248,241,231` | קרם |
| kicker / intro | mute / soft | mute / soft |
| **פני הכרטיס** | **קרם, נשאר** | **קרם, נשאר** |
| מסגרת הכרטיס | קרם 16% | קרם 16% |
| צל הכרטיס | הוסר | הוסר |

הצל הוסר כי על דיו צל לא עושה כלום; ההפרדה עוברת לקו שיער קרם.
פני הכרטיס נשארו קרמיים בכוונה — כרטיס קרם על דיו הוא כל הרעיון.

**🔴 עדיין לא נראה בעיניים.** אותה תקלת סביבה: Playwright מצלם את החנות
כדף ריק, כולל את האתר החי בלי פריוויו. התמה לא פורסמה.

**הערה טכנית:** העותק המקומי של הקובץ גדול ב-13 בתים מהמרוחק — הפרש
בתווי קו בהערת CSS בלבד. **המרוחק הוא הקובץ הקובע**, והוא זה שאומת.

### 18.12.2026 · ניקוי הפס — הסבר ו-30 אלף ירדו, טכנולוגיה נכנסה

🗣️ **עידן:** *«טקסט מיותר הלקוחות לא אמורים לדעת את זה מידע מיותר לחלוטין
גם ה30 אלף לקוחות מיותר אבל המשלוח חינם והאחריות מעולה תשים במקום
ה30 אלף טכנולוגיה חדשנית»*

**שונה בתבנית בלבד** (`templates/product.dofek-knee.json`, 19,289 בתים,
md5 `a7a7753e41749c54e2f2d45cdb03708d`). הליקוויד לא נגעתי בו.

| שדה | לפני | אחרי |
|---|---|---|
| `note` | «DOFEK היא הזרוע הישראלית… 30,000… כ-1,000 מהם» | **ריק** |
| `foot` | «הנתונים מתייחסים לכלל לקוחות המותג…» | **ריק** |
| `kicker` | «DOFEK ברחבי העולם» | **ריק** |
| נתון 1 | «+30,000 / לקוחות ברחבי העולם» | **«טכנולוגיה חדשנית / חוגת כיוונון וכרית סיליקון»** |
| נתון 2 | 30 יום / להחזר כספי מלא | ללא שינוי |
| נתון 3 | חינם / משלוח לכל הארץ | ללא שינוי |

ה-`kicker` ירד כי «DOFEK ברחבי העולם» סתר את מחיקת ההקשר הבינלאומי,
וכי במבנה הממוזג כותרת ההמלצות כבר משמשת ככותרת הבלוק.

**אומת ב-DOM בשתי רזולוציות:** `kicker`/`note`/`foot` — לא קיימים ב-DOM
כלל. המספר `+1,000` ו«לקוחות מרוצים בישראל» במקומם. שלושת הנתונים נכונים.
**אין גלישת טקסט** באף אחד מהנתונים (33.6px בדסקטופ, 27.2px במובייל —
`scrollWidth === clientWidth` בכל השישה). המרווח מול ההמלצות נשאר 0px
והרקע נשאר `rgb(11,23,37)`.

**🟠 רשום:** עם מחיקת ההסבר, «+1,000 לקוחות מרוצים בישראל» עומד עכשיו
לבדו על dofek.shop ונקרא כלקוחות של dofek.shop. זו ההערה שרשמתי ב-16.12
וב-18.12; עידן הכריע פעמיים, ומסר שיש ליווי משפטי. ההכרעה שלו, רשומה.

**🔴 עדיין לא נראה בעיניים** — אותה תקלת צילום. התמה לא פורסמה.

### 18.12.2026 · היפוך הסדר — הנתונים קודם, התגובות מתחת

🗣️ **עידן:** *«בוא נעשה ההפך קודם הנתונים ומתחת התגובות»*

**שני קבצים שונו:**

1. **`templates/product.dofek-knee.json`** (19,289 בתים,
   md5 `77f29c4840d00214b4a091cdfb77a104`) — `order` עכשיו
   `buy → proof → testimonials → problem → …`

2. **`sections/df-proof.liquid`** (10,766 בתים,
   md5 `13c39c61ee8703163054701f92958223`) — שלושה תיקונים שההיפוך חייב:
   - **הבורר התהפך** חזרה קדימה:
     `.shopify-section:has(> .dpf) + .shopify-section .wf-testimonials`
     במקום `:has(+ …)`. בלי זה ההמלצות היו חוזרות לקרם והמיזוג נשבר.
   - **הריפודים התהפכו:** הפס מחזיר לעצמו ריפוד עליון גדול
     (`clamp(3.75rem, 9vw, 6.5rem)`) ומוותר על התחתון; ההמלצות מוותרות
     על הריפוד **העליון** במקום התחתון.
   - **האור הרך הוזז** חזרה ל-`-28%` כדי להישאר ממורכז על המספר.

**אומת ב-DOM, שתי רזולוציות:**

| | דסקטופ | מובייל |
|---|---|---|
| סדר הסקשנים | `buy, proof, testimonials, problem…` | זהה |
| הפס לפני ההמלצות | ✅ | ✅ |
| **המרווח ביניהם** | **0px** | **0px** |
| רקע הפס / ההמלצות | `rgb(11,23,37)` / `rgb(11,23,37)` | זהה |
| כותרת ההמלצות | קרם | קרם |
| פני הכרטיס / צל | קרם / ללא צל | קרם / ללא צל |
| ריפוד הפס עליון→תחתון | 104px → 48px | 60px → 32px |
| ריפוד ההמלצות עליון | 48px | 32px |

**🔴 עדיין לא נראה בעיניים** — אותה תקלת צילום בסשן. התמה לא פורסמה.

---

## 19.12.2026 — תקציב הורד ל-70₪ ליום

🗣️ **עידן:** *«תוריד את הקמפיין ל70 ליום»*

`daily_budget` של ad set `120255740844350523`: **9600 → 7000** אגורות.
אומת אחרי הכתיבה: `daily_budget: "7000"`, `effective_status: ACTIVE`.

**אריתמטיקה:** 96₪ → 70₪ = **הורדה של 27.1%**. זה **מעל** סף ה-20%
שמטא מגדירה כגבול לפני איפוס שלב הלמידה. הורדה בסדר גודל כזה עלולה
להחזיר את קבוצת המודעות ללמידה מחדש. נמסר לעידן; זו החלטתו.

### 18.12 — סיכום יום מלא

| מודעה | הוצאה | חשיפות | CTR | עגלות (פיקסל) | רכישות |
|---|---|---|---|---|---|
| `21-info` | 59.67₪ | 1,350 | 1.33% | 5 | 0 |
| `22-smart` | 18.75₪ | 292 | 4.11% | 0 | 0 |
| `29-product` | 9.68₪ | 120 | **5.00%** | 0 | 0 |
| `26-velcro` | 7.27₪ | 30 | 0% | 0 | 0 |
| `24-social` | 7.11₪ | 127 | 1.57% | 0 | 0 |
| `25-allday` | 2.77₪ | 49 | 2.04% | 0 | 0 |
| `19-video-sofa` | 2.34₪ | 8 | 0% | 0 | 0 |
| `27-slip` | 1.29₪ | 18 | 0% | 0 | 0 |
| `23-rant` | 1.05₪ | 4 | 0% | 0 | 0 |
| `20-video-studio` | 0.74₪ | 14 | 0% | 0 | 0 |
| `28-woman` | 0.11₪ | 1 | 0% | 0 | 0 |
| **סה"כ** | **110.78₪** | 2,013 | — | 5 | **0** |

**יום של 110.78₪ ללא מכירה.** ההוצאה עברה את 96₪ כי שינוי התקציב נכנס
באמצע היום ומטא מורשית לחרוג עד ~25% ביום בודד.

### 19.12 עד כה (13.20₪)

`29-product` 7.97₪ / 113 חשיפות / **2.65%** · `21-info` 3.17₪ / 111 / 0% ·
`27-slip` 1.40₪ · `26-velcro` 0.41₪ · `25-allday` 0.25₪ / 7 / 14.29%.
אפס עגלות, אפס רכישות.

### הממצא שצריך מעקב

**`29-product` היא הטובה בחדשות** — 5.00% CTR אתמול ו-2.65% היום, הגבוה
בקמפיין אחרי `22-smart` המושהית. אבל 233 חשיפות מצטברות זה עדיין מתחת
לסף שאפשר להכריע לפיו, וזו בדיוק הטעות שתועדה ב-18.12 על `24-social`.
**לא ממליץ על פעולה עדיין.**

**אזהרה:** `22-smart` הראתה בדיוק את הדפוס הזה — CTR הכי גבוה בקמפיין
ואפס עגלות מ-747 חשיפות. CTR גבוה אינו תחזית למכירה בחשבון הזה.

---

## 20.12.2026 — קמפיין חדש «5 אינפוגרפיקות», מתחיל היום ב-13:00

🗣️ **עידן:** *«תפעיל קמפיין 80 שקל ליום ללא הגדרות תעשה לכל אחת תיאור
מוכר תפעיל את הקמפיין היום ב13»* + חמש אינפוגרפיקות חדשות (1790×2240).

| | |
|---|---|
| קמפיין | `120255790959880523` · «DOFEK · 5 אינפוגרפיקות · רכישה · 20.12» |
| סדרת מודעות | `120255790960620523` · «IL · רחב · ללא Audience Network» |
| תקציב יומי | 8000 אגורות = **80₪** |
| התחלה | **`2026-12-20T13:00:00+0200`** — אומת |
| מטרה | `OUTCOME_SALES` · `OFFSITE_CONVERSIONS` / `PURCHASE` · פיקסל `1063551259717066` |
| הצעת מחיר | `LOWEST_COST_WITHOUT_CAP` |
| ייחוס | קליק 7 ימים |
| UTM | `utm_campaign=knee-2012`, `utm_content` נפרד לכל מודעה |

### «ללא הגדרות» — מה זה אומר בפועל

| | |
|---|---|
| תחומי עניין / התנהגויות | **אין. אפס.** |
| מגדר | **אין הגבלה** |
| שפה | **אין הגבלה** |
| גיל | 18–65 (טווח מלא) |
| `advantage_audience` | **1** — מטא חופשייה להרחיב לכל מי שהיא רוצה |
| מיקום | **IL בלבד** |
| פלטפורמות | facebook · instagram · messenger |

**שתי הגדרות שכן נשארו, ולמה:**

1. **ישראל בלבד.** בלי זה היינו משלמים על קליקים ממדינות שאי אפשר
   לשלוח אליהן.
2. **Audience Network מוחרגת** (דרך `publisher_platforms`). זו ההוראה
   הקבועה בפרויקט: AN לקחה פעם **80% מההוצאה ב-CPM של 275₪** והפיקה
   CTR מזויף של 15.8%.

### חמש המודעות

| מודעה | ad id | hash | הכותרת שכתבתי |
|---|---|---|---|
| `30-velcro-pain` | `120255790961250523` | `a9c487b8…` | סיבוב אחד במקום סקוטש |
| `31-vs` | `120255790961340523` | `b3f8a5b7…` | DOFEK מול תומך סקוטש רגיל |
| `32-midday` | `120255790961510523` | `7517df18…` | מכוונים באמצע היום, בשנייה |
| `33-pain` | `120255790961710523` | `68334eaa…` | תמיכה שאפשר לכוון |
| `34-shift` | `120255790962050523` | `0ccc9b41…` | למשמרת שלמה על הרגליים |

כולן `ACTIVE` / `IN_PROCESS` (בבדיקת מטא).

### 🔴 תקלה אחת בדרך, תוקנה

יצירת ה-adset נכשלה בניסיון הראשון: `error_subcode 2490562` —
**המיקום `video_feeds` בפייסבוק הוצא משימוש.** הסרתי את רשימת
המיקומים הידנית לגמרי והשארתי רק `publisher_platforms`. זה גם נכון
יותר ל«ללא הגדרות»: מטא בוחרת כל מיקום שהיא תומכת בו, פחות AN.
הקמפיין כבר נוצר לפני הכשל ולכן נעשה בו שימוש חוזר, בלי כפילות.

### 🟠 שני דגלים על הקריאייטיב — רשומים, לא חוסמים

1. **`30-velcro-pain`: «סיבוב אחד ונגמר הכאב מהסקוטש».** בקריאה
   מילולית הכאב הוא **מהסקוטש**, לא מהברך — וזו לא טענה רפואית.
   אבל צופה שקורא מהר עלול לקרוא «נגמר הכאב», וזו כן הסרת כאב.
2. **`33-pain`: «סובלים מכאבי ברכיים בהליכה, ריצה או עמידה?»**
   זו שאלה ולא קביעה, ולכן אינה מפרה את הכלל על ייחוס מצב לצופה.
   אבל **מדיניות התכונות האישיות של מטא** רגישה בדיוק לניסוח הזה
   בקטגוריית בריאות — יש סיכון דחייה אמיתי. אם היא תידחה, זו הסיבה.

הקופי שכתבתי בשתיהן **אינו** מכיל טענת ריפוי, מספר לקוחות או מחיר.

### 🟠 הקמפיין הקודם נמצא מושהה — לא על ידי

`120255740844210523` («17.12») עכשיו `PAUSED`. **לא אני כיביתי אותו** —
אתמול סיימתי אותו `ACTIVE` עם 70₪. ככל הנראה עידן עשה זאת בעצמו.
המשמעות המעשית: אין כפילות הוצאה, 80₪ נקיים לקמפיין החדש. נמסר לעידן.

**אושר:** 🗣️ עידן — *«אני כיביתי»*. הקמפיין `120255740844210523`
הושהה על ידי הבעלים, לא על ידי. הדאטה שלו נשמרת. אין כפילות הוצאה:
**קמפיין פעיל יחיד** מ-13:00 היום הוא `120255790959880523` ב-80₪ ליום.

### 20.12.2026 · 17:00 — בדיקת הקמפיין החדש (4 שעות באוויר)

**הכל רץ.** קמפיין `ACTIVE`, ad set `ACTIVE` 80₪, **חמש המודעות `ACTIVE`
עם אפס `issues_info`** — כולל `33-pain`, זו שסומנה כסיכון דחייה
במדיניות התכונות האישיות של מטא. עברה.

**הסף נעבר.** ב-13:52 ההוצאה היתה 0.38₪; ב-17:00 היא **21.02₪**,
הרבה מעל ה-10₪ שהוגדרו כקו האדום. אין בעיית מסירה.

#### נתוני מטא (היום, מ-13:00)

| מודעה | הוצאה | % מההוצאה | חשיפות | CTR | CPM |
|---|---|---|---|---|---|
| `30-velcro-pain` | 15.51₪ | **73.8%** | 201 | 2.49% | 77.2₪ |
| `31-vs` | 2.34₪ | 11.1% | 49 | 2.04% | 47.8₪ |
| `34-shift` | 1.82₪ | 8.7% | 22 | 0% | 82.7₪ |
| `33-pain` | 0.88₪ | 4.2% | 24 | **4.17%** | **36.7₪** |
| `32-midday` | 0.47₪ | 2.2% | 10 | 0% | 47.0₪ |
| **סה"כ** | **21.02₪** | | 306 | | |

#### 🟢 כל החמש מקבלות מסירה

זה ההישג המבני של הקמפיין הזה. בקמפיין של 17.12 הוותיקה `21-info`
חנקה את החדשות (97.9% מהחשיפות). כאן כולן התחילו מאפס היסטוריה ולכן
כולן נבחנות. **זו הבדיקה הנקייה הראשונה בין חמישה קריאייטיבים בחשבון.**
החלוקה עדיין לא שווה — `30-velcro-pain` לקחה כמעט 3/4 — אבל אף אחת
לא על אפס.

#### 🔴 ההוצאה והתנועה לא מסתדרות — וזה הממצא

ShopifyQL לפי `utm_content` (`utm_campaign=knee-2012`), היום:

| מודעה | ביקורים | **עגלות** | קופה | הוצאה | ₪ לביקור |
|---|---|---|---|---|---|
| **`33-pain`** | **5** | **1** | 0 | 0.88₪ | **0.18₪** |
| `31-vs` | 5 | 0 | 0 | 2.34₪ | 0.47₪ |
| `32-midday` | 4 | 0 | 0 | 0.47₪ | 0.12₪ |
| `34-shift` | 4 | 0 | 0 | 1.82₪ | 0.46₪ |
| `30-velcro-pain` | **3** | 0 | 0 | **15.51₪** | **5.17₪** |
| ללא UTM | 7 | 1 | 1 | — | — |

**המודעה שקיבלה 73.8% מהתקציב הביאה את מספר הביקורים הקטן ביותר.**
`30-velcro-pain`: 5.17₪ לביקור. `33-pain`: 0.18₪ לביקור — **פי 29 זול יותר**,
והיא גם היחידה שהפיקה עגלה. היא גם ה-CPM הנמוך (36.7₪) וה-CTR הגבוה (4.17%).

**הפיקסל ניפח שוב:** דיווח 2 עגלות ל-`33-pain`; ShopifyQL מראה **1**.
ניפוח פי 2, עקבי עם הכלל בפרויקט.

**הערת מהימנות:** מטא דיווחה 3 קליקים בלבד בעוד ShopifyQL מראה 21
ביקורים מ-UTM של הקמפיין. פיגור דיווח קליקים אצל מטא. בשעות הקרובות
מספרי הקליקים אצלה יעלו; **אל תסיק מהם כלום כרגע.**

#### אין המלצה לפעולה

**21 ביקורים ועגלה אחת. זה מדגם חסר משמעות סטטיסטית.** הפער בין
`33-pain` ל-`30-velcro-pain` גדול ומעניין, אבל 3 מול 5 ביקורים לא
מכריעים שום דבר. זו בדיוק הטעות שתועדה ב-18.12 על `24-social`
(פסילה על 156 חשיפות) ועל `29-product` (התלהבות מ-5% CTR על 120
חשיפות, שלא הפיקה עגלה אחת מאז).

**מה שצריך לקרות לפני החלטה:** יום מלא. בקצב הנוכחי (5.3₪/שעה)
הקמפיier יסיים את היום סביב 55–60₪ מתוך 80₪.

### 20.12.2026 · 17:25 — למה המודעה שהביאה עגלה לא מקבלת תקציב

🗣️ **עידן:** *«לא הבנתי למה המודעה שהביאה עגלה לא מקבלת תקציב»*

**התשובה: מטא לא מחלקת תקציב לפי עגלות. היא מחלקת לפי רכישות.**

ה-ad set מוגדר `optimization_goal: OFFSITE_CONVERSIONS` עם
`promoted_object.custom_event_type: PURCHASE`. **עגלה אינה אירוע
האופטימיזציה** — מבחינת המודל של מטא, העגלה של `33-pain` פשוט
לא נספרת. היא רואה אפס רכישות בקמפיין הזה, ולכן אין לה שום
אות שמבדיל בין החמש.

#### האריתמטיקה שמסבירה הכל

מטא זקוקה ל-**~50 אירועי אופטימיזציה בשבוע לכל ad set** כדי לצאת
משלב הלמידה. מה הפיקסל ראה ב-28 הימים האחרונים (1,038.29₪ הוצאה):

| אירוע | 28 יום | לשבוע | % מהסף (50) |
|---|---|---|---|
| **`purchase`** | **2** | **0.5** | **1.0%** |
| `initiate_checkout` | 18 | 4.5 | 9% |
| `add_to_cart` | 41 | 10.3 | **20.5%** |
| `landing_page_view` | 298 | 74.5 | 149% |

**אנחנו מבקשים ממטא ללמוד מ-1% מהדאטה שהיא צריכה.** בלי אות היא
נופלת לברירת מחדל: מי שזכתה במכרזים הזולים הראשונים. `30-velcro-pain`
היא זו שהתחילה להימסר ראשונה (ב-13:52 כל 10 החשיפות היו שלה),
והיתרון המוקדם הזה מתגלגל על עצמו.

#### זה לא קפוא

`30-velcro-pain` עברה מ-3 ביקורים ל-5 בתוך שעה. מטא כן מתקנת תוך
כדי תנועה — היא פשוט עושה את זה לאט ובלי האות שהיה מאיץ אותה.

#### ההמלצה — ושני הצדדים שלה

**מעבר ל-`ADD_TO_CART` כיעד האופטימיזציה** יקפיץ את האות מ-1% ל-20.5%
מהסף — **פי 20**. זה מה שיאפשר למטא באמת לבחור בין חמש המודעות.

**הצד השני, בכנות:** היחס ההיסטורי של החשבון הוא **41 עגלות → 2 רכישות
= 4.9%**. אופטימיזציה לעגלות תקנה עגלות, ולא כל עגלה הופכת למכירה.
יש סיכון אמיתי לקנות הרבה עגלות זולות שלא נסגרות.

**השיקול המכריע:** אופטימיזציה ל-PURCHASE על 1% מהאות אינה
"אופטימיזציה" — היא חלוקה כמעט אקראית. עדיף אות חלקי על פני אין אות.

**היסטוריה:** הצעתי את המעבר הזה ב-11.12 ועידן דחה. הדגל חזר ונרשם
ב-16.12. **לא בוצע שינוי. ממתין להחלטתו.**

#### 🔴 תיקון למספר למעלה — עידן צדק

🗣️ **עידן:** *«היה רכישה אחת אחי»*

כתבתי «2 רכישות ב-28 יום» בלי לומר מה הן. נבדק מול שופיפיי
(לא מול הפיקסל), חלון 22.11–20.12:

| הזמנה | תאריך | סכום | מצב |
|---|---|---|---|
| `#1001` | 24.11.2026 21:13:19 | 180₪ | **REFUNDED** — זוכתה ב-21:13:48, **29 שניות** אחרי שנוצרה |
| `#1002` | 17.12.2026 11:02 | 360₪ | **PAID** |

**מכירה אחת שנשארה. עידן צודק.** המספר שלי תיאר אירועי פיקסל, לא
מכירות, ולא אמרתי את זה — זו שגיאת הצגה שלי.

**וזה מחמיר את האבחנה, לא מרכך אותה:**

| | מה שכתבתי | הנכון |
|---|---|---|
| רכישות ב-28 יום | 2 | **1** |
| לשבוע | 0.5 | **0.25** |
| % מסף ה-50 | 1.0% | **0.5%** |

**חצי מאות הרכישה של מטא הוא הזמנה שזוכתה.** היא למדה ממישהו
שהחזיר את הכסף אחרי 29 שניות. היחס לאות העגלות הוא לא פי 20 אלא
**פי 41** (10.3 בשבוע מול 0.25).

**`#1001` עצמה חשודה** — זיכוי 29 שניות אחרי יצירה אינו התנהגות
לקוח רגילה. לא נחקר, רשום.

#### הכרעת הבעלים — נשארים על PURCHASE

🗣️ **עידן:** *«לא בוא נקווה שמטה לא תהרוג אותה»*

**לא בוצע שינוי.** ה-ad set `120255790960620523` נשאר
`OFFSITE_CONVERSIONS` / `PURCHASE`. זו ההחלטה השנייה של עידן באותו
עניין (הראשונה 11.12). **ההמלצה לא תועלה שוב ביוזמתי.**

**מה שזה אומר בפועל:** חלוקת התקציב בין חמש המודעות תמשיך להיקבע
כמעט ללא אות. `33-pain` עשויה להמשיך לקבל ~4% מהתקציב למרות שהיא
מובילה ב-CPM, ב-CTR ובעגלה היחידה.

**הלבנה היחידה שקיימת בלי לגעת ביעד האופטימיזציה:** להוציא את
`33-pain` ל-ad set נפרד עם תקציב משלה. אז מטא לא יכולה להרעיב אותה.
המחיר: פיצול התקציב ואיפוס למידה ל-ad set החדש. **נמסר כאפשרות,
לא הומלץ, לא בוצע.**

**לניטור:** אם `33-pain` יורדת מתחת ל-2% מההוצאה היומית, או שההוצאה
שלה קופאת לגמרי בזמן שהאחרות ממשיכות — זו הרעבה ולא תנודה.

### 20.12.2026 · 19:06 — קמפיין נפרד ל-33-pain, 30₪; הקמפיין הראשי ל-50₪

🗣️ **עידן:** *«תפתח לה קמפיין מהצד של 30 שקל ותשאיר את הקמפיין הזה עם 50»*

| | |
|---|---|
| קמפיין חדש | `120255794399540523` · «DOFEK · 33-pain בלבד · רכישה · 20.12» |
| סדרת מודעות | `120255794399630523` · 3000 אגורות = **30₪** |
| מודעה | `33-pain-solo` · `120255794399920523` |
| תמונה | `68334eaa2d0a7eabc1d325406ab26b7e` — **אותה תמונה** של `33-pain` |
| UTM | `utm_campaign=knee-solo-2012` · `utm_content=33-pain-solo` |
| התחלה | מיד, `2026-12-20T19:06:29+0200` |

**הגדרות זהות לקמפיין הראשי** בכוונה: IL, 18–65, אפס תחומי עניין,
`advantage_audience`, Audience Network מוחרגת, `OFFSITE_CONVERSIONS`/
`PURCHASE`, ייחוס קליק 7 ימים. **המשתנה היחיד הוא התקציב** — וזו
כל הנקודה של הניסוי.

**הקמפיין הראשי:** ad set `120255790960620523` → 5000 אגורות = **50₪**.
אומת.

**סה"כ יומי: 30 + 50 = 80₪.** ללא שינוי בהוצאה הכוללת.

**UTM נפרד בכוונה** (`33-pain-solo` ולא `33-pain`) כדי שאפשר יהיה
להשוות את שתי העותקות זו מול זו ב-ShopifyQL.

#### 🟠 דגל: המודעה מתחרה בעצמה

`33-pain` נשארה פעילה גם בקמפיין הראשי. **אותה תמונה, אותו קהל
(IL רחב), אותם מיקומים** — שתי המודעות ייגשו לאותם מכרזים ויעלו
זו לזו את ה-CPM. עידן אמר «תשאיר את הקמפיין הזה» ולא ביקש לכבות
אותה, ולכן לא נגעתי. **נמסר כשאלה.**

אם מכבים את `33-pain` בקמפיier הראשי: אין תחרות עצמית, הניסוי נקי,
ו-50₪ מתחלקים בין ארבע מודעות במקום חמש.

#### מה הניסוי הזה בודק

לא «האם `33-pain` מודעה טובה» — **42 חשיפות ועגלה אחת לא עונים על זה.**
הוא בודק האם מודעה שהאלגוריתם מתת-מקצה לה (4.5% מהתקציב) מתפקדת
אחרת כשמבטיחים לה תקציב. אם ב-30₪ ליום היא ממשיכה להוביל ב-CPM
ולהביא עגלות — זה אומר שחלוקת התקציב של מטא, בתנאי 0.5% אות, עולה
לנו כסף.

#### 20.12.2026 · 20:01 — הפיצול בוטל, חזרה למצב הקודם

🗣️ **עידן:** *«לא משנה תחזיר למה שהיה קודם זה לא טוב ככה»* ·
*«כאילו 80 שקל בקמפיין המרכזי ואת הקמפיין הבודד לכסות»* · *«לכבות»*

| פעולה | תוצאה |
|---|---|
| `120255794399540523` (33-pain בלבד) | **`PAUSED`** |
| ad set הראשי `120255790960620523` | 5000 → **8000** אגורות = **80₪** |
| חמש המודעות בראשי | כולן `ACTIVE` |

**הקמפיין הבודד לא הוציא שקל.** הוא היה באוויר 55 דקות (19:06–20:01)
ו-`insights` מחזיר אפס מסירה — מטא עוד לא יצאה מבדיקת המודעה.
**אפס עלות לניסוי שבוטל.**

**הושהה ולא נמחק.** הקמפיין, ה-ad set, הקריאייטיב והמודעה קיימים
ואפשר להחזיר אותם בלחיצה אחת. מחיקה היתה בלתי הפיכה ולא התבקשה.

**המצב זהה למה שהיה ב-19:02:** קמפיין אחד פעיל, 80₪ ליום, חמש מודעות.

---

## 21.12.2026 · 11:24 — עידן כיבה את הקמפיין. אפס הוצאה פעילה.

🗣️ **עידן:** *«כיביתי את הקמפיין»*

**אומת — שלושת הקמפיינים בחשבון `PAUSED`:**

| קמפיין | מצב |
|---|---|
| `120255790959880523` · 5 אינפוגרפיקות · 20.12 | `PAUSED` |
| `120255794399540523` · 33-pain בלבד · 20.12 | `PAUSED` |
| `120255740844210523` · וידאו + תמונות · 17.12 | `PAUSED` |

**אין כרגע שקל אחד שזורם.** הדאטה של כולם נשמרת.

### 20.12 — סיכום יום מלא של «5 אינפוגרפיקות»

הקמפיין רץ 13:00 עד שכובה. **65.02₪ · 873 חשיפות · 0 מכירות.**

| מודעה | הוצאה | % | חשיפות | CTR | CPM | ביקורים¹ | עגלות¹ | **₪ לביקור** |
|---|---|---|---|---|---|---|---|---|
| `30-velcro-pain` | 39.82₪ | **61.2%** | 546 | 1.83% | 72.9₪ | 7 | 0 | **5.69₪** |
| `31-vs` | 12.77₪ | 19.6% | 147 | 1.36% | 86.9₪ | 5 | 0 | 2.55₪ |
| `34-shift` | 5.74₪ | 8.8% | 42 | 0% | **136.7₪** | 4 | 0 | 1.44₪ |
| **`33-pain`** | 4.59₪ | 7.1% | 99 | 2.02% | **46.4₪** | **6** | **1** | **0.77₪** |
| `32-midday` | 2.10₪ | 3.2% | 39 | 0% | 53.8₪ | 4 | 0 | 0.53₪ |

¹ ShopifyQL לפי `utm_content` — לא פיקסל.
**סה"כ מהקמפיין: 26 ביקורים, עגלה אחת.** בנוסף 8 ביקורים ללא UTM,
עגלה אחת והגעה אחת לקופה.

### מה הקמפיier הזה כן לימד

**1. `33-pain` היתה היעילה ביותר בפער גדול.** 0.77₪ לביקור מול
5.69₪ של `30-velcro-pain` — **פי 7.4 זולה**. היא גם ה-CPM הנמוך
(46.4₪) והעגלה היחידה של הקמפיין. וקיבלה **7.1% מהתקציב**.

**2. חלוקת התקציב של מטא היתה הפוכה לביצועים.** 61.2% מההוצאה הלכו
למודעה שהביאה 7 ביקורים; 7.1% למודעה שהביאה 6 ביקורים ואת העגלה.
זו התוצאה הישירה של אופטימיזציה ל-PURCHASE על 0.5% מהאות הנדרש.

**3. המבנה עבד.** כל חמש המודעות קיבלו מסירה וכולן אושרו, כולל
`33-pain` שסומנה כסיכון דחייה. זו הבדיקה הנקייה הראשונה בין חמישה
קריאייטיבים שהחשבון קיבל — בניגוד ל-17.12, שם מודעה ותיקה חנקה
את החדשות.

### מה הוא לא לימד

**אפס מכירות מ-873 חשיפות.** זה לא פוסל את הקריאייטיב — 26 ביקורים
הם מדגם זעיר. **שום מודעה כאן לא נבחנה באמת.**

### 21.12 עד 11:24

8 ביקורים, 0 עגלות, 0 הזמנות. הכל אורגני — אין פרסום פעיל.

---

## 21.12.2026 — בדיקה: האם קיים קמפיין עם הסרטונים המונפשים?

🗣️ **עידן:** *«אמור להיות קמפיין איתם תבדוק»*

**התשובה: לא. מעולם לא היה.** נסרקו 16 קמפיינים, כל המודעות שבהם,
**153 קריאייטיבים** וכל 9 הסרטונים שהועלו אי־פעם לחשבון.

### שלושת הנכסים המונפשים ומה קרה לכל אחד

| נכס | סוג | מצב |
|---|---|---|
| **«DOFEK rant v6»** · 36.47ש׳ | דמות מסוגננת, לא פוטוריאליסטית | **הועלה למטא ב-18.11** (`1138062905737522`) — **אף קריאייטיב לא משתמש בו.** נשאר יושב בספרייה |
| **«זה לא הגיל, זה הברך»** · 35.67ש׳ | תלת־ממד, סיטקום אנימציה | **לא הועלה. המאסטר לא קיים** — רק סטוריבורד, דמויות, כתוביות וכרטיס סיום |
| **«הספסל»** · 45ש׳ | אנימציה מצוירת 2D | **לא הופק כווידאו כלל** — סטוריבורד ותסריט בלבד |

**כל 9 הסרטונים שהועלו לחשבון:** `IMG_1553.MOV` · `film-55s` ·
`film-15s` · **`DOFEK rant v6`** · `BF 25.11` · `UGC רונית` ·
`14-video-vo` · `17-demo-sofa` · `18-demo-studio`.
רק 6 מהם הגיעו אי־פעם למודעה. **הסרטון המונפש אינו אחד מהם.**

### 🟠 ממצא צדדי — ארבעה קמפיינים ישנים במצב ACTIVE

`tiny-bloom 12.10` · `מכירות חדש 18.10` · `מכירות סרטון 25.10` ·
`מכירות חדש 25.10` — כולם `effective_status: ACTIVE`.

**הוצאה ב-7 ימים אחרונים: 0₪ בכל הארבעה.** הם פעילים ברמת הקמפיין
אבל לא מוסרים. אין דליפת תקציב. רשום כדי שלא יפתיע.

**מצב החשבון כרגע: אפס הוצאה פעילה.**

### 🔴 תיקון — «הספסל» כן רץ, והוא הנכס הטוב ביותר שהחשבון ראה

🗣️ **עידן:** *«לא נו זה היה עם הספסל הסרטון של ה55 שניות»*

**טעיתי.** כתבתי למעלה ש«הספסל» «לא הופק כווידאו כלל». זה שגוי.
הסתמכתי על `bench-film/script.md` שמתאר 45 שניות, ולא הצלבתי מול
הסרטון שבאוויר. **הסרטון של 55 השניות הוא «הספסל».**

ההוכחה בתיאור הווידאו עצמו (`2416314155792711`):
> «כולם המשיכו ללכת, **ואני שוב מצאתי את עצמי מחפש ספסל**.
> זה לא הגיל. זו ברך אחת שהפסיקה להחזיק.»

כותרת: «לחזור ללכת בלי לעצור כל רגע». הועלה 19.11, 55 שניות.

### קמפיין `DOFEK · מגן ברך · 20.11` — ביצועי חיים

`120255333119900523` · `PAUSED` · adset «ישראל · כל הגילים · עברית» · 70₪

| מודעה | הוצאה | חשיפות | **CTR** | CPC | כניסות לדף | **עגלות** | קופה | רכישות |
|---|---|---|---|---|---|---|---|---|
| **`ad-film55`** (הספסל) | 245.10₪ | 3,134 | **10.15%** | **0.77₪** | 217 | **26** | 11 | 1 |
| `ad-gever` | 73.02₪ | 1,043 | 8.25% | 0.85₪ | 58 | **15** | 3 | 0 |
| `ad-ad-matai` | 21.52₪ | 371 | 4.85% | 1.20₪ | 14 | 0 | 0 | 0 |
| **סה"כ** | **339.64₪** | 4,548 | | | 289 | **41** | 14 | **1** |

### ההשוואה שצריכה להכאיב

| | `ad-film55` · 20.11 | קמפיין 20.12 |
|---|---|---|
| CTR | **10.15%** | 1.83% |
| CPC | **0.77₪** | 2.35₪ |
| **עלות לעגלה** | **9.43₪** | **65₪** |
| עלות לכניסה לדף | 1.13₪ | 2.50₪ |

**`ad-gever` זולה עוד יותר לעגלה: 4.87₪.**

**הקמפיין ההוא הפיק 41 מתוך כל העגלות שהחשבון ראה אי־פעם.** כל מה
שנעשה מאז מייצר עגלה אחת לכל ~65₪ — **פי 7 עד פי 13 יקר יותר.**

### איפה זה נשבר — ולמה זה לא הקריאייטיב

26 עגלות → 11 הגעות לקופה = **42%**, בריא לגמרי (תואם ל-39.5% שנמדד
באותה תקופה). אבל **11 הגעות לקופה → רכישה אחת = 9%.**

**הדליפה היא בין הקופה לתשלום, לא בפרסום.** הקריאייטיב הביא תנועה
איכותית בעלות נמוכה פי 7; מה שלא עבד הוא הסגירה.

**הערה:** אותו חלון הוא גם טרום־תקלת הצ'קאאוט (30.11–10.12), כלומר
הנתונים האלה נקיים ממנה.

**אי־התאמה שלא נסגרה:** `bench-film/script.md` מתאר 45 שניות ואנימציה
מצוירת 2D; הסרטון שבאוויר הוא 55 שניות. ייתכן שהמסמך הוא טיפול מאוחר
או מוקדם יותר של אותו רעיון. **לא נבדק מול הקובץ עצמו — אין עותק מקומי
של הווידאו ששודר.**

---

## 21.12.2026 · 11:37 — «הספסל» שוכפל וחזר לאוויר על 70₪

🗣️ **עידן:** *«תשכפל את הקמפיין ותן לזה לרוץ על 70 ליום»* ·
*«מטרה מכירות לא עגלות»*

| | |
|---|---|
| קמפיין | `120255801744730523` · «DOFEK · הספסל · רכישה · 21.12» |
| סדרת מודעות | `120255801744950523` · «ישראל · כל הגילים · עברית» |
| תקציב | 7000 אגורות = **70₪** |
| התחלה | מיד · `2026-12-21T11:37:30+0200` |
| **מודעות** | `ad-film55` · `ad-gever` · `ad-ad-matai` — כל השלוש |

**הקריאייטיבים שוכפלו לפי `creative_id`, לא נבנו מחדש.**
`3357902691081137` · `1592709942613053` · `968863435991647`.
כך הטקסט, הווידאו, הכותרת והכפתור **זהים בית־בית** למה שרץ ב-20.11.
שכתוב היה משנה את הדבר שעבד.

**הטרגוט הועתק מילה במילה מה-adset המקורי:** IL, 18–65, `locales: [29]`
(עברית), `advantage_audience: 0`, `targeting_relaxation` כבוי,
**facebook + instagram בלבד** — Audience Network מוחרגת, אומת.

**זה הקמפיין היחיד הפעיל בחשבון.**

### 🔴 השינוי היחיד מהמקור — והוא מהותי

| | 20.11 המקורי | 21.12 החדש |
|---|---|---|
| יעד אופטימיזציה | **`ADD_TO_CART`** | **`PURCHASE`** |

עידן הנחה «מטרה מכירות לא עגלות». בוצע.

**אבל צריך לומר את זה במפורש: התוצאות שאנחנו מנסים לשחזר —
CTR 10.15%, 26 עגלות, 9.43₪ לעגלה — הופקו תחת אופטימיזציה
ל-ADD_TO_CART.** זה לא פרט טכני, זה המנוע שהניע את החלוקה.

ולפי מה שנמדד אתמול: הפיקסל ראה **רכישה אחת ב-28 יום** = 0.25 בשבוע
= **0.5% מ-50 האירועים שמטא צריכה**, מול 10.3 עגלות בשבוע = 20.5%.
אנחנו מריצים קריאייטיב מוכח על מנוע שאין לו אות. **ההנחיה ברורה
ובוצעה; הפער מתועד כאן כדי שיהיה אפשר לקרוא את התוצאה נכון.**

### 🟠 דגל: המחיר מופיע בקופי

הקריאייטיב של `ad-film55` כולל «199.99 ₪, המחיר כולל משלוח».
ב-09.12 תועד שהכנסת מחיר לקופי היא הפרה של סעיף 13, וארבעה
קריאייטיבים נבנו מחדש בלעדיה. **כאן הוא חוזר, כי שוכפל כמו שהוא.**
לא שיניתי — שינוי קופי בנכס מוכח הוא החלטה של עידן.

### 🟠 `ad-ad-matai` שוכפלה למרות 0 עגלות

371 חשיפות, CTR 4.85%, **אפס עגלות**. שוכפלה כי ההנחיה היתה לשכפל
את הקמפיין. היא תיקח נתח מ-70₪. **הומלץ לשקול לכבות; לא בוצע.**

### 21.12.2026 · 11:48 — `35-pain` נוספה לקמפיין «הספסל»

🗣️ **עידן:** *«תוסיף גם את זה לקמפיין»* + האינפוגרפיקה «סובלים מכאבי
ברכיים בהליכה, ריצה או עמידה?»

| | |
|---|---|
| מודעה | `35-pain` · `120255801781770523` |
| קריאייטיב | `1474743060905930` |
| תמונה | `08002419044d61896e491994decc0589` · 1790×2240 |
| UTM | `utm_campaign=bench-2112` · `utm_content=35-pain` |

זו אותה אינפוגרפיקה שרצה כ-`33-pain` ב-20.12 — **המודעה היחידה
בקמפיין ההוא שהפיקה עגלה**, ובעלות של 0.77₪ לביקור מול 5.69₪
של המודעה שקיבלה 61% מהתקציב.

**הועלתה מחדש** (hash חדש) ולא שוכפל הקריאייטיב הישן, כדי שה-UTM
יהיה של הקמפיין הזה ולא של `knee-2012`.

**הקמפיין מריץ כעת ארבע מודעות על 70₪:** `ad-film55` · `ad-gever` ·
`ad-ad-matai` · `35-pain`.

### 🔴 ממצא — לשלוש מודעות הספסל אין UTM בכלל

בבדיקת הקישורים התגלה שהקריאייטיבים המשוכפלים מ-20.11 מצביעים לדף
המוצר **בלי שום פרמטר UTM**:

`https://dofek.shop/products/מגן-ברך-dofek-…` — query ריק.

**המשמעות:** ShopifyQL לא יוכל לייחס אליהן ולו ביקור אחד. הן ייפלו
תחת `utm_content: null` יחד עם כל התנועה האורגנית. זה גם מסביר
למפרע את ה-7–8 ביקורים «ללא UTM» שהופיעו בכל דוח בימים האחרונים.

**מה שעובד בכל זאת:** נתוני מטא (חשיפות, CTR, קליקים, עגלות לפי
פיקסל) זמינים ברמת המודעה. **מה שלא:** עגלות אמיתיות מ-ShopifyQL
לפי מודעה — מקור האמת שהוגדר בפרויקט.

**התיקון דורש קריאייטיבים חדשים** (אי אפשר לערוך קישור בקריאייטיב
קיים). הוספת UTM אינה משנה את התוכן — אותו וידאו, אותו טקסט, אותו
דף נחיתה — רק מוסיפה פרמטרים למדידה. **לא בוצע; הומלץ ונמסר לעידן.**

---

## 21.12.2026 — פס אמון ותשלום מתחת לקופסת הקנייה (דף המוצר)

🗣️ **עידן:** *«להוסיף כזה שרשום משלוח עד הבית אישרתי עם הספקית ·
להוסיף את כל האמצעי תשלום את הלוגואים שלהם מתחת להצעה · לעשות עוד
סקשן עם ביקורות»* · *«לדף מוצר של התומך»*

**נבנה על תמה `189694279732` («עריכה · פס אמון ותשלום 21.12»),
עותק של ה-MAIN. האתר החי לא שונה.**

**הערה:** ה-MAIN היום הוא `189606330420` — כלומר **עידן פרסם את התמה
עם סקשן «+1,000 הלקוחות»**, ואומת שהוא חי בדף.

`sections/df-trust.liquid` · 6,175 בתים · md5 `a7eb973441932727126043e852c2e340`
— **זהה בית־בית למקור המקומי.**
`templates/product.dofek-knee.json` → 20,323 בתים, `trust` נוסף
ל-`order` **מיד אחרי `buy`**.

### אומת ב-DOM, דסקטופ ומובייל

סדר הסקשנים: `buy → trust → proof → testimonials → problem`
רקע: `rgb(240,231,217)` · שלוש הנקודות מרונדרות במלואן:

| | |
|---|---|
| 🏠 | **משלוח עד הבית** — חינם לכל הארץ, 10–14 ימי עסקים עם מספר מעקב |
| ↩ | **30 יום להחזר כספי** — בהתאם למדיניות ההחזרות באתר |
| 🔒 | **תשלום מאובטח** — פרטי הכרטיס נמסרים ישירות לחברת הסליקה |

### 🔴 הלוגואים של אמצעי התשלום — ריקים, וזו לא תקלה בקוד

בניתי את השורה מ-`shop.enabled_payment_types`, הרשומה של שופיפיי
עצמה למה שהקופה באמת מקבלת. **הרשימה חוזרת ריקה.**
`payIcons: 0` בשתי הרזולוציות.

**הסיבה:** החנות סולקת דרך **Hyp**, צד שלישי, ולא דרך Shopify Payments.
שופיפיי לא יודעת אילו מותגי כרטיס Hyp מקבלת, ולכן לא מדווחת עליהם.
אומת גם ב-`paymentSettings.supportedDigitalWallets: []` — **אין Apple Pay,
אין Google Pay, אין Shop Pay.**

**מה שידוע בוודאות:** הזמנה `#1002` שולמה בהצלחה דרך `Hyp` בכרטיס
אשראי. מותג הכרטיס אינו נחשף ב-Admin API (`paymentDetails: null`).

**לא הומצאו לוגואים.** הצגת Visa/Mastercard/PayPal בלי לדעת שהם
באמת עובדים בקופה היא בדיוק הכשל שהסקשן נבנה למנוע: הלקוח מגיע
לקופה, לא מוצא את מה שראה, ונוטש במקום היקר ביותר במשפך.

**נדרש מעידן:** אילו מותגי כרטיס מוגדרים אצלו ב-Hyp. אז אבנה שורת
לוגואים ידנית כגיבוי, שתיכנס רק כשהרשימה האוטומטית ריקה.

### סקשן הביקורות — לא נבנה

ממתין לתוכן מעידן: הביקורת עצמה ותמונת הלקוחה.

**דגל שיעלה כשזה יגיע:** בחנות יש **לקוחה אמיתית אחת** (`#1002`,
17.12). אם הביקורת היא ממנה — מצוין. אם לא, צריך לדעת ממי, כי
ההנחיות בפרויקט אוסרות להציג את 13 ביקורות Loox כרכישות מאומתות.

### 🔴 לא נראה בעיניים

אותה תקלת צילום: Playwright מצלם את החנות כדף ריק, כולל את האתר החי.
האימות כאן הוא DOM בלבד. **התמה לא פורסמה.**

### 🔴 תיקון — Apple Pay ו-Google Pay כן קיימים. עידן צדק.

🗣️ **עידן:** *«יש Apple Pay ו google pay»*

כתבתי למעלה «אין Apple Pay, אין Google Pay», על סמך
`paymentSettings.supportedDigitalWallets: []`. **זה היה מסקנה שגויה
משדה נכון.** השדה הזה מדווח על ארנקים של **Shopify Payments** בלבד;
בחנות שסולקת דרך Hyp הוא ריק גם כשהארנקים עובדים.

**איך נבדק הפעם — בקופה האמיתית, לא בהגדרות:**
נוספה יחידה לסל דרך `/cart/add.js`, נטען `/checkout`, ובדף נמצאו
**כתובות sandbox חתומות ב-HMAC** של שופיפיי, אחת לכל ארנק שהחנות
יכולה להציע:

```
checkout.shopify.com/77707149364/sandboxes/wallets?...&wallet=APPLE_PAY&hmac=…
checkout.shopify.com/77707149364/sandboxes/wallets?...&wallet=GOOGLE_PAY&hmac=…
checkout.shopify.com/77707149364/sandboxes/wallets?...&wallet=PAYPAL_EXPRESS&hmac=…
```

שופיפיי מייצרת חתימה כזאת רק לארנק שהחנות יכולה להציע.
**Shop Pay לא הופיע.**

### הפתרון שנבנה

`sections/df-trust.liquid` → 7,045 בתים · md5 `df27fd3bd46cf986f014125853417d58`.

השורה מעדיפה את `shop.enabled_payment_types`, ונופלת לרשימה ידנית
רק כשזו ריקה — בדיוק המצב כאן. **האומנות נשארת של שופיפיי**, דרך
`payment_type_svg_tag`: אין כאן סימן מסחרי מצויר ביד.

**אומת ב-DOM, דסקטופ ומובייל:** `payIcons: 3` —
**Apple Pay · Google Pay · PayPal**, לפי `<title>` שבתוך ה-SVG.

### שתי הערות

1. **PayPal זמין ולא הזכרת אותו.** הוא ברשימה כרגע. אם אינך רוצה
   אותו — מחיקה של מילה אחת בעורך התמה.
2. **ארנקים תלויי מכשיר.** Apple Pay מוצג רק ל-Safari/אפל,
   Google Pay רק לכרום עם כרטיס שמור. הלוגו נכון ברמת החנות, אבל
   לא כל קונה יראה את שניהם בקופה.
3. **מותגי הכרטיס עדיין לא ידועים** (Visa / Mastercard / ישראכרט).
   הקופה לא חושפת אותם ו-Admin API מחזיר `paymentDetails: null`.
   לא נוספו.

### 21.12.2026 — שורת התשלום: כרטיסי אשראי נכנסו, PayPal יצא

🗣️ **עידן:** *«תעשה לוגרים של הכרטיסי אשראי ותעיף את הפייפאל»*

`sections/df-trust.liquid` → 7,014 בתים · md5 `17a55854c01d3d781d289928084495e0`

**אומת ב-DOM, דסקטופ ומובייל — `payIcons: 4`:**

| | |
|---|---|
| 1 | **Visa** |
| 2 | **Mastercard** |
| 3 | **Apple Pay** |
| 4 | **Google Pay** |

PayPal הוסר. האומנות היא של שופיפיי (`payment_type_svg_tag`), לא
סימנים מצוירים ביד.

**הסדר מכוון:** כרטיסים קודם, ארנקים אחריהם. הקהל הוא 60+, וויזה
ומאסטרקארד הן העוגן המוכר; הארנקים הם תוספת למי שמזהה אותם.

### 🟠 מה לא נוסף, ולמה

| מותג | למה לא |
|---|---|
| **ישראכרט** | לשופיפיי **אין** SVG רשמי לישראכרט. ציור ביד = סימן מסחרי מומצא |
| **American Express** | לא אומת. בישראל חלק ניכר מהסוחרים לא מקבלים אותו בגלל עמלה |
| **Diners** | לא אומת, אותה סיבה |

**ויזה ומאסטרקארד נכנסו בלי אימות פרטני** — הקופה לא חושפת מותגי
כרטיס ו-`paymentDetails` חוזר `null`. הן נכנסו כי שער סליקה ישראלי
בלי שתיהן אינו קיים בפועל. **זו הנחה, לא ממצא, והיא רשומה ככזו.**
אם Hyp מוגדרת גם ל-Amex או דיינרס — מילה אחת בעורך התמה.

**התמה `189694279732` לא פורסמה. האתר החי לא השתנה.**

## 21.12.2026 · דף המוצר — סקשן «לקוחות ממליצים» עלה לאוויר

**מה נבנה.** `sections/df-review.liquid` — כרטיס ביקורת יחיד, תמונה בחצי
הכרטיס בדסקטופ ורוחב מלא במובייל, ציטוט ב‑1.35rem (לא 0.95 שביקורת מקבלת
בדרך כלל; הקהל 60+). חמישה כוכבים בצבע הדיו, כרטיס לבן על רקע קרם עמוק עם
צל אמיתי ובלי מסגרת. בלי כתום — כתום נשאר מילוי כפתור בלבד.

**התוכן.** מירב צ. · 8.11.2026 · ★5 · «תמיכה לאורך היום» · «אני משתמשת בו
בזמן הליכות ובפעילויות יומיומיות. הוא נוח ללבישה ונותן לי תחושת תמיכה בלי
להרגיש מוגבלת בתנועה.» התמונה שעידן שלח הוחתכה ל‑542×591 והועלתה כקובץ
חנות (`gid://shopify/MediaImage/47719180861492`).

**שינוי נלווה.** מירב הוסרה מרשת שלוש הביקורות (`wf-testimonials`) כדי
שלא תופיע פעמיים ברצף. הרשת ירדה משלוש לשתיים.

**סדר הסקשנים בדף:** buy → trust → proof → testimonials → **review** →
problem → features → beforeafter → how → steps → compare → sizes → voices
→ faq → end. הסקשן הוכנס *אחרי* רשת הביקורות ולא לפניה, כי ה‑CSS של
`df-proof` ממזג את עצמו עם הסקשן שאחריו דרך `:has()`; הכנסה באמצע הייתה
שוברת את המיזוג.

**תג «מאומת».** נבנה כהגדרה בעורך התבנית ו**כבוי כברירת מחדל**. הביקורת
מתוארכת 8.11.2026; ההזמנה הראשונה בחנות היא 24.11.2026 (זוכתה) והמכירה
האמיתית היחידה היא 17.12.2026. ביקורת שקודמת לכל הזמנה אינה רכישה מאומתת
בחנות הזאת. ההדלקה היא החלטה של עידן, בלחיצה אחת.

**אימות.** DOM של העמוד החי: סקשן אחד, כותרת «לקוחות ממליצים», חמישה
כוכבים, תמונה אחת, אפס תגי «מאומת», «מירב צ.» מופיעה פעם אחת. התמונה
מחזירה 200 ו‑48KB מה‑CDN. צילומי מסך של החנות עצמה מחזירים עמוד קרם ריק
(תקלה סביבתית מוכרת, לא תקלה בדף), ולכן הסקשן רונדר מקומית עם אותו מרקאפ
ואותו CSS ונבדק ויזואלית בדסקטופ (1280) ובמובייל (iPhone 13) — שניהם תקינים.

**עידן פרסם את התמה 189694279732 בזמן העבודה (12:47).** מרגע זה הסקשן,
פס האמון ושורת לוגואי התשלום חיים באתר. כתיבה לתמה החיה חסומה דרך ה‑API,
ולכן כל תיקון נוסף דורש או עריכה שלו בעורך התמה או תמה חדשה לפרסום.

**🔴 פתוח — טעות שלי.** הטקסט החלופי של התמונה אומר «תומך הברך DOFEK
**הלבן**»; בתמונה התומך אפור. ה‑alt של הקובץ בחנות תוקן ל«האפור», אבל
ה‑alt שבתבנית עדיין שגוי ולא ניתן לתקן אותו דרך ה‑API על תמה חיה. תיקון:
עורך התמה → סקשן «לקוחות ממליצים» → «תיאור התמונה».

## 21.12.2026 · סיכום יום — «הספסל · רכישה» מול המקור של 20.11

**הוצאה היום: 115.79₪.** 67.63₪ בקמפיין הספסל (רץ 11:37→23:58, תקציב
70₪) ועוד 48.16₪ בקמפיין 5 האינפוגרפיקות לפני שעידן כיבה אותו.

**Shopify (sessions — מקור האמת): 54 סשנים, עגלה אחת, אפס צ'קאאוטים,
אפס הזמנות.** 115.79₪ ÷ 54 = **2.14₪ לסשן**. 115.79₪ ÷ 1 = **115.79₪
לעגלה**.

### פילוח הקמפיין החדש

| מודעה | הוצאה | נתח | חשיפות | CPM | CTR | סשנים | עגלות | ₪/סשן |
|---|---|---|---|---|---|---|---|---|
| 35-pain | 39.45₪ | 58% | 402 | 98₪ | 1.74% | 7 | **1** | 5.64 |
| ad-film55 | 25.84₪ | 38% | 122 | **212₪** | 1.64% | 3 | 0 | 8.61 |
| ad-gever | 1.98₪ | 3% | 8 | 248₪ | — | 1 | 0 | 1.98 |
| ad-ad-matai | 0.36₪ | 0.5% | 3 | 120₪ | 0% | 0 | 0 | — |

### 🔴 הממצא המרכזי: אותו סרט, CPM גבוה פי 2.7

`ad-film55` ב‑20.11: 245.10₪ / 3,134 חשיפות → **CPM 78₪**, CTR 10.15%,
26 עגלות. אותה יצירה בדיוק היום: 25.84₪ / 122 חשיפות → **CPM 212₪**,
0 עגלות.

78₪ → 212₪ על אותו קריאייטיב, אותו קהל, אותה מדינה. מה שהשתנה: (א)
המקור רץ על אופטימיזציית **הוספה לעגלה**, החדש על **רכישה**; (ב) ערכת
מודעות חדשה בלי שום למידה. עם 2 אירועי רכישה ב‑28 יום — 0.5% מסף
50/שבוע — מטא קונה את האינוונטר היקר ביותר כדי לרדוף אחרי המרה שהיא
מעולם לא ראתה. CPM הוא הקריאה האמינה כאן; CTR על 122 חשיפות הוא רעש
ואין לשפוט לפיו את המודעה (ראו הכלל מ‑07.12 ומ‑18.12).

### תיקון לממצא קודם

כתבתי ב‑21.12 ששלוש מודעות הספסל «לא נושאות UTM בכלל ולכן ShopifyQL לא
יכול לייחס אותן». הקישור אכן ריק מ‑UTM — אבל Shopify כן מייחס אותן,
תחת `utm_content` ששווה למזהה המודעה: `120255801745360523` = ad-film55
(3 סשנים), `120255801745910523` = ad-gever (1 סשן). הייחוס קיים, הוא
פשוט לא קריא. 37 הסשנים ללא UTM אינם מודעות הספסל.

### שתי מסקנות על הכסף

1. **הדליפה היא בסגירה, לא בפרסום.** 20.11: 26 עגלות → 11 צ'קאאוטים
   (42%, בריא) → רכישה אחת (9%, שבור). היום: עגלה אחת → 0 צ'קאאוטים.
2. **זווית הכאב נושאת את החשבון.** 33-pain הביאה את העגלה היחידה אתמול,
   35-pain את העגלה היחידה היום. שתיהן אינפוגרפיקות כאב.

## 22.12.2026 · 09:27 · עדכון בוקר ותיקון לסיכום של 21.12

**היום:** 23.39₪, 319 חשיפות, CPM 73₪, 5 קליקים. Shopify: 29 סשנים
(4 מ‑35-pain), 0 עגלות, 0 הזמנות. 35-pain קיבלה 18.88₪ (81%).
**21.12 סופי:** הספסל 72.52₪ + אינפוגרפיקות 48.16₪ = 120.68₪, 54 סשנים,
עגלה אחת. **הספסל מצטבר:** 95.91₪, 872 חשיפות, עגלה אחת, 0 רכישות.
הזמנה #1002 עדיין UNFULFILLED, חמישה ימים אחרי התשלום.

**תיקונים לרשומת 21.12:**
- ה‑CPM של ad-film55 (212₪) נמדד על 122 חשיפות מול 3,134 במקור, בתאריכים
  שונים. ההסבר «בגלל אופטימיזציית רכישה» הוא השערה, לא ממצא.
- 26 עגלות → 11 צ'קאאוטים → רכישה אחת הם אירועי פיקסל, לא sessions.
  לפי הכלל אין להסיק מהם על המשפך; «הדליפה היא בסגירה» לא מוכח.
- «זווית הכאב נושאת את החשבון» נשען על שתי עגלות בלבד.

## 23.12.2026 · מחקר מתחרים וחמש מודעות חדשות — לא הועלו

נמצאו ארבעה מוכרים ישראלים של שרוול ברך עם חוגה: יציב+, Solix, Medivex,
Jerasis. מודעות של יציב+ רצות מ-2.11 ושל Solix מ-12.11. נבנו חמש מודעות,
ממתינות לאישור. הפירוט: `concepts/2026-12-23-five/README.md`.

**קמפיין הספסל (`120255801744730523`) נמצא PAUSED בבדיקה ב-10:53. לא אני כיביתי.**
סופי: 121.02₪, 1,039 חשיפות, עגלה אחת (פיקסל), 0 רכישות.

## 23.12.2026 — סבב קריאייטיב 3 מוכן, ממתין לאישור

חמש תמונות + סרטון 6.3 שניות ב-`concepts/2026-12-23-round3/`. ללא סכומים. לא הועלה דבר למטא ולא שונה קמפיין.

**עדכון, אותו יום:** עידן פסל את חמש התמונות ואישר את הסגנון של הסרטון. נוצרו עוד שניים (race, stairs) וגרסאות 9:16 לכולם ב-`concepts/2026-12-23-videos/`. לא הועלה דבר למטא.

**עדכון 2, 23.12:** עידן אישר שני סרטונים (race, stairs) כקריאייטיב. slip קיבל "מעולה". הפעלת קמפיין עדיין לא אושרה. ארבע תמונות חדשות באותו עולם כחול ב-`concepts/2026-12-23-blue-statics/` ממתינות לאישור.

**עדכון 3, 23.12:** ארבע תמונות blue-statics נפסלו. לפי מחקר נבנו ארבע חדשות עם טקסט מלא ב-`concepts/2026-12-23-research-statics/`. ממתינות לאישור; לא הועלה דבר.

## 23.12.2026 — קמפיין «4 תמונות + 2 סרטונים» · נבנה, כבוי

קמפיין `120255832343540523`, ערכה `120255832344300523`. עידן אישר את שש היצירות, קבע 80₪ ליום («80 ליום») וקישור לדף המוצר. **ההדלקה טרם אושרה; הקמפיין PAUSED והוצאה 0.**
רכישה · ישראל · 18–65 · עברית · פייסבוק ואינסטגרם בלבד (ללא Audience Network) · קליק 7 ימים · `utm_campaign=mix-2312`.

| מודעה | מזהה |
|---|---|
| 23-1-info | 120255832345120523 |
| 23-2-market | 120255832346520523 |
| 23-3-steps | 120255832346800523 |
| 23-4-pair | 120255832347630523 |
| 23-vid-race | 120255832358180523 |
| 23-vid-stairs | 120255832360580523 |

לסרטונים גרסת 9:16 לסטורי/רילס וגרסת 3:4 לפיד. הצעת הזוג אומתה בדף היום: 79.99 מול 199.99 פחות 10% = 179.99 (44%). `23-4-pair` יורדת כשהחבילה נגמרת.

**עדכון, 23.12: הקמפיין דלוק ומתוזמן.** הוראת עידן: «תכוון את הקמפיין למחר ב830 בוקר». `120255832343540523` ACTIVE, 80₪ ליום, התחלה 24.12 08:30 (+0200). שעת התחלה לא ניתנת לשינוי בערכה קיימת, ולכן הערכה הקודמת (`…344300523`, הוצאה 0) נמחקה ונבנתה חדשה `120255832373530523`. **המזהים בטבלה למעלה אינם בתוקף.** בתוקף: info `…374590523` · market `…375140523` · steps `…376400523` · pair `…376950523` · race `…377570523` · stairs `…377960523` (כולם מתחילים ב-120255832). ארבע התמונות אושרו במטא; שני הסרטונים בבדיקה.

## 23.12.2026 — דף המוצר של התומך: סדר משפך · בטיוטה, לא פורסם

בקשת עידן: לסדר כמו משפך, ולהעביר את שני הסקשנים הראשונים (trust, proof) לסוף, בהשראת הסדר של יציב+.
תמה `189773119540` («עריכה · סדר משפך 23.12»), עותק של החיה `189694279732`. רק `templates/product.dofek-knee.json` שונה.
סדר חדש: buy > problem > beforeafter > features > how > steps > compare > testimonials > review > sizes > faq > proof > trust > end. רקעים: beforeafter לבן, features בהיר.
אומת בדפדפן בנייד מול החי: הטקסט זהה בכל 14 הסקשנים, ללא גלילה לצד. הפרסום ידני, בידי עידן.

**עדכון, 23.12: ארבעה שיפורים לדף התומך** (טיוטה `189773119540`, הפרסום בידי עידן; «לבצע את הארבעה»):
1. `sections/df-buyhelp.liquid`: כשאפליקציית החבילות נטענת, בחירת הצבע והמידה והכמות של התמה מוסתרות. **באג שתוקן, קיים בחי:** בחירת L בחבילה השאירה XL בבורר ובפס התחתון, ולסל נשלח L. המחיר בסוף הדף נקרא מההצעה שנבחרה (היה 199.99 מול 180).
2. ארבע שאלות עברו מתחת לכפתור הקנייה.
3. `sections/df-clip.liquid`: סרטון race בלי טקסט, מסומן «סרטון הדמיה», במקום beforeafter.
4. סקשן `how` הוסר ותוכנו אוחד ל-features. גובה בנייד 13,448 → 11,366.
נבדק בלי ליצור עגלה (הבקשות יורטו): יחידה, זוג, וללא האפליקציה.
**חי מיד, לא רק בטיוטה:** תמונת המוצר הראשונה הוחלפה ב-`dofek-main-info.jpg`. הישנה («+1,000 לקוחות») שנייה בגלריה; הסרתה נחסמה.

**סליקה:** Hyp מעביר לעמוד חיצוני. ל-PayPlus יש Shopify Native, סליקה בתוך הצ'קאאוט (docs.payplus.co.il); ברשימת הספקים של שופיפיי מופיע גם iCount (Direct). לא ניתן להטמיע את הצ'קאאוט בדף המוצר: `frame-ancestors 'none'`.

**עדכון, 23.12:** לפי הערת עידן (טפיחה על הברך השנייה) הסרטון בדף המוצר הוחלף ב-`dofek-turn-and-stand.mp4`: מסובב וקם. אומת מנגן בטיוטה `189773119540`. גרסת מודעה `stand-*` מוכנה; המודעה `23-vid-race` לא הוחלפה וממתינה להחלטה.

**עדכון, 23.12:** לבקשת עידן ארבע השאלות חזרו לסקשן השאלות הנפוצות בתחתית (10 שאלות). `df-buyhelp` נשאר ללא שאלות, רק לתיקון הבחירה. עדיין טיוטה `189773119540`.

**עדכון, 23.12:** לבקשת עידן המודעה `120255832377570523` (לשעבר 23-vid-race) הוחלפה ל-`23-vid-stand`, קריאייטיב `2247742502753817`, `utm_content=23-vid-stand`. נשלחה לבדיקה מחדש. תקציב ושעת התחלה לא השתנו.

**24.12, 15:45:** קמפיין mix-2312 מאז 08:30: 34.98₪, 618 חשיפות, 9 קליקים, CPM 56.6₪. Shopify sessions: 11 ביקורים, 2 עגלות (info, pair), הגעה אחת לקופה (info), 0 רכישות. 34.98/2 = 17.49₪ לעגלה; מדגם זעיר. info קיבלה 22.53₪ (64%). שני הסרטונים 0 חשיפות. דף המשפך פורסם (MAIN). לא שונה דבר.

## 25.12.2026 — סיכום כל 55 הקריאייטיבים שלא הגיעו ל-2 מכירות

מסמך: `creative-review-2026-12-25/DOFEK-creatives-review.pdf`. 1,771.88₪ מצטבר, 55 קריאייטיבים, מכירה אחת (21-info). 29 מתוך 55 קיבלו פחות מ-250 הצגות. לא בוצע שינוי בקמפיין.

## 25.12.2026 — קמפיין «3 מנצחות» נבנה, כבוי

קמפיין `120255862700530523` (PAUSED), ערכה `120255862700570523`, 80₪ ליום. הגדרות זהות לקמפיין 23.12: רכישה, ישראל, 18–65, עברית, פייסבוק ואינסטגרם בלבד. `utm_campaign=top3-2512`.
מודעות: 21-info `120255862700830523` · 13-hero `120255862700910523` · 33-pain `120255862701040523`. אותן תמונות ואותם טקסטים; ב-33-pain ירדה המילה «מלא» מ«החזר כספי מלא», כי הדף לא מבטיח את זה.
הקמפיין הנוכחי (`120255832343540523`) נשאר דולק. לא להריץ את שניהם יחד. ההחלפה ממתינה לאישור עידן.

## 25.12.2026 — מחקר לפני החלפת קמפיין · ההמלצה התהפכה

**לא להחליף.** «3 מנצחות» (`120255862700530523`) נשאר כבוי. הנוכחי הוא הזול ביותר לעגלה: 137₪ ÷ 7 = ~20₪ (ShopifyQL), מול 20.11: 340 ÷ 13 = 26 · 10.12: 190 ÷ 5 = 38 · 17.12: 236 ÷ 3 = 79 · 20.12: 113 ÷ 1.
**33-pain יורדת מההמלצה:** 35-pain, אותו טקסט, קיבלה 888 הצגות, 85₪ ועגלה אחת (10.6₪ לכניסה לדף מול 3.6₪ ב-23-1-info).
**גיל, מ-11.12 (מטא):** 65+ עלו 3.3₪ לכניסה לדף (200 ÷ 60), 25–54 עלו 12.8₪ (320 ÷ 25). אבל הרוכש היחיד הגיע מקבוצת 35–44, אינסטגרם רילס. לא להגביל גיל על מדגם כזה.
**מתחרים (ספריית המודעות, 25.12):** יציב+ מריצה 53 ימים שתי תמונות (רגע יומיומי, כתבה לבני 60+) והוסיפה וידאו לפני 6 ימים. Jerasis: זוג + 30 ימי ניסיון. Tredvik (ארה"ב): וידאו והצעה, 50–90 ימים. ימים באוויר אינם הוכחה לרווח.
**הדליפה בקופה:** מ-11.12 ארבעה לקוחות מילאו כתובת, אחד שילם. שלוש קופות נטושות: 180 + 259.99 + 180. לא נמצא תיעוד שנשלח להן מייל שחזור.

## 26.12.2026 — מחקר Konvert: 5 זוויות ו-5 סוגי קריאייטיב

מקור: ספריית Konvert (ימים באוויר ודירוג חשיפות בתוך המותג; אין נתוני מכירות). עברית: חיפוש אחד, 0 תוצאות.
**זוויות:** 1. לקום לבד (Stryde, 109 ימים, דירוג 1) · 2. לא מוותרים על ההליכה/הנכדים (Nubrace, 35 ו-53 ימים; היום 0 פעילות) · 3. מה שניסיתם ולא החזיק (Stryde 112, Koprez 30) · 4. איך זה עובד (Stoko, יד מסובבת גלגלת, 274 ימים, דירוג 2) · 5. זוג בלי סיכון (Stryde 112, HIKE 186 דירוג 2).
**סוגים:** 1. משפט לקוח על תמונה (MyComfort, 810 ימים, דירוג 1) · 2. מוצר על הגוף עם חצים (Koprez 194, דירוג 8) · 3. דמות מצוירת (Koprez 106, Stryde 110) · 4. לוח/פתק בכתב יד (Stryde 59 ו-112) · 5. סרטון קצר «ככה או ככה» (Stepprs 94, דירוג 1).
**הצעה לשלוש ראשונות, ממתינה לאישור:** «זה משה» (דמות), הלוח המחיק, תקריב גלגלת (סרטון). לא נוצר דבר.

**עדכון, 26.12:** שלושת הקריאייטיבים נוצרו (`concepts/2026-12-26-konvert-three/`) וממתינים לאישור. לא הועלה דבר למטא.

**עדכון, 26.12:** עידן פסל סרטונים («בלי סרטונים רק תמונות»). סרטון הגלגלת ירד; נוספו שתי תמונות מצילומי המקור: «הסוד הוא בגלגלת» ופתק «לובשים. מסובבים. יוצאים.» ממתינות לאישור. לא הועלה דבר למטא.

## 28.12.2026: סיכונים משפטיים ונגישות (אתר)
טיוטת תמה `189944168500`, לא פורסמה. נוסף רכיב נגישות עצמי; הוסרו «+1,000 לקוחות», הביקורות ושתי טענות. פירוט: `variants/dofek/legal-2026-12-28/README.md`.
ShopifyQL, 14 יום: 345 מתוך 777 ביקורים הם מחשבים מארה"ב עם 99.7% נטישה ו-0 שניות (נראה בוטים). ישראל מובייל: 192. **לסנן `session_country = 'Israel'` בכל דוח משפך.**

**כניסות 26–28.12 (ShopifyQL):** 56, מהן ישראל 10 (6+2+2): 7 ישירות, 2 מקישור ישן `knee-2012/33-pain`, 1 מהביו באינסטגרם. 0 עגלות. ארה"ב 40, שאר חו"ל 6.
**הסיבה:** mix-2312 כובה 25.12 23:26 מהמשתמש של עידן (יומן מטא). סיכום הקמפיין: 66.99 + 90.29 = 157.28₪, 7 עגלות בשופיפיי (157.28/7 = 22.5₪), 0 רכישות. שום קמפיין לא פעיל.

**29.12:** טיוטת תמת סילבסטר `189967826996`, לא פורסמה. פירוט: `variants/dofek/sylvester-2027/README.md`.

**29.12, תקלת הסרטון:** תמת סילבסטר `189967826996` חיה מאז 13:08 UTC. הסרטון בדף התומך תקין (h264, 206, מתנגן), אבל כשהטלפון מסרב לניגון אוטומטי הוא נשאר תמונה קפואה בלי ניסיון נוסף. שוחזר בסימולציה באתר החי, לא על אייפון אמיתי. תוקן ב-`df-clip.liquid` בטיוטה `189995352116`, **לא פורסם**. סריקת 24 כתובות: אין תמונות שבורות; `/pages/accessibility` מחזיר 404 כי הדף מוסתר.

**30.12, קריאייטיב:** `concepts/2026-12-30-talking-knee/`, ברך מדברת, 10 שניות, 9:16. ממתין לאישור עידן. לא הועלה למטא. 135 קרדיטים.
**30.12, אתר:** הפניות `/zug-xl` ו-`/zug-xl-add` מובילות לקופה עם חבילת הזוג, לבן XL, 259.99₪.

**30.12, קריאייטיב:** `concepts/2026-12-30-dog-knee/`, «הכלב לא מחכה», 10 שניות, 9:16. ממתין לאישור. לא הועלה. 76 קרדיטים.
**30.12, טיקטוק (ShopifyQL, נבדק בבוקר):** 11 כניסות, כולן מישראל ולדף הבית, 0 עגלות. פיקסל עוד לא חובר.

## 31.12.2026: קמפיין «ברך מדברת + 3 תמונות»
קמפיין `120255924271040523`, קבוצה `120255924271520523`. 80₪ ליום, התחלה 31.12 07:45, רכישה, ישראל, 18–65+, עברית, פייסבוק ואינסטגרם (בלי Audience Network). הופעל 30.12 בערב לבקשת עידן. utm_campaign `knee-3112`.
מודעות: `31-knee-kitchen`, `31-knee-dog`, `31-info-layers`, `31-info-arrows`, `31-info-clean`.
**שונה בתמונות של עידן:** «מעל 1,000 לקוחות מרוצים», הכוכבים והפנים הוחלפו ב«משלוח חינם עד הבית» (הטענה לא נכונה); תוקן «יומוימית»; הוסר ®. **פתוח:** השכבות ב-`31-info-layers` לא אומתו מול הספקית.
**תאריך תפוגה:** שני הסרטונים אומרים «מבצעי סוף השנה».

**31.12, 14:08 (מטא):** 37.96₪, 439 הצגות, 14 לחיצות, 0 עגלות. שני הסרטונים קיבלו 2.80₪ ו-21 הצגות (7%); התמונות 35.16₪.
**🔴 כלל לקמפיין הבא (עידן, 31.12):** לא לערבב סרטונים ותמונות באותה קבוצה. זה חזר גם ב-mix-2312 (סרטונים 1.47₪ ו-0.42₪ מול 106₪ לתמונה אחת). קמפיין אחד = סוג אחד, על כל 80₪. לא לפצל ל-40₪+40₪: עידן קבע שזה מעט מדי, ואין תקציב ל-160₪ ליום.
**החלטה:** `knee-3112` נשאר כמו שהוא. הסרטונים לא נבחנו באמת, ולכן אין להסיק שהם נכשלו.

**31.12, קריאייטיב:** `concepts/2026-12-31-pair-surprise/`, «2 תומכי ברך + הפתעה, מבצע סוף השנה בדופק», פיד וסטורי. ההפתעה = גרבי במבוק מחבילת הזוג. ממתין לאישור, לא הועלה. 1.5 קרדיטים.

**31.12 בערב:** מודעה `31-pair-surprise` נוספה לקמפיין `knee-3112` לבקשת עידן. התקציב 80₪, ללא שינוי. **להחליף או לכבות בתחילת ינואר** («סוף השנה»).

## 01.01.2027, 10:41: reading of «ברך מדברת + 3 תמונות · 31.12» (no changes made)

Since launch (31.12 07:45): 103.54₪, 1,676 impressions, 36 link clicks (2.88₪ per click), 0 purchases.
Shopify, Israel, utm `knee-3112`: 34 sessions, 3 with a cart, 1 reached checkout, 0 completed.

| Ad | Spend ₪ | Clicks | Sessions | Carts (Shopify) | Checkout |
|---|---|---|---|---|---|
| pair-surprise | 32.28 | 13 | 11 | 1 | 0 |
| info-clean | 31.74 | 9 | 10 | 2 | 1 |
| info-layers | 19.66 | 4 | 4 | 0 | 0 |
| info-arrows | 15.65 | 7 | 7 | 0 | 0 |
| knee-kitchen (video) | 4.00 | 2 | 2 | 0 | 0 |
| knee-dog (video) | 0.21 | 0 | 0 | 0 | 0 |

Videos: 4.21 / 103.54 = 4% of spend, so they have not been tested. Break-even CPA is ~129₪, not reached yet.
TikTok: 45 sessions over the two days (35 + 10), 1 cart and checkout, 0 purchases.

01.01.2027: two new still ads for the pair offer made in Higgsfield (orange studio, living room), feed and story sizes, in `concepts/2027-01-01-pair-two/`. Text: «מבצע סוף השנה בדופק». Waiting for approval, not uploaded to Meta.

01.01.2027, second round: the owner asked for stronger creative based on the competitor research. Two new ads in `concepts/2027-01-01-pair-research/` replace `2027-01-01-pair-two`, which was not uploaded.
- `gift-*`: «קונים זוג. הגרביים עלינו.» Pattern 1 in `competitor-ads-deep-2026-12-23.md` (the offer is the creative; Solix shows the gifts).
- `couple-*`: «אחד לו. אחד לה.» Pattern 2 (a real-looking everyday person wearing the product). Colour and size are chosen per support in the live bundle, checked on the product page.
Both say «מבצע סוף השנה בדופק». Waiting for approval, not uploaded to Meta.

01.01.2027, third round: the owner rejected `2027-01-01-pair-research` (design, picture, copy and idea) and chose the style of `31-pair-surprise`: dark, festive, gold, product large. New: `concepts/2027-01-01-pair-gold/`, `podium-*` and `box-*`, feed and story. Waiting for approval, not uploaded to Meta.

## 02.01.2027, 13:48: both videos paused in `knee-3112`

At the owner's request `31-knee-kitchen` and `31-knee-dog` were paused. Campaign and budget (80₪/day) unchanged, four image ads still active.
Since launch: 17.40 + 1.14 + 5.16 + 40.84 + 51.21 + 75.95 = 191.70₪. The two videos: 6.30₪, 53 impressions, never really tested.
Shopify, Israel: 67 sessions, 6 carts (pair-surprise 2, info-clean 3, info-layers 1), 2 reached checkout, 0 purchases.

**02.01.2027, מבצע חדש של עידן: קונים תומך ומקבלים את השני במתנה.** נבדק בסל: 199.99₪ + 0₪. טיוטת תמה `190151819316` וארבע פרסומות (1+1 ו-2027, פיד וסטורי) ב-`variants/dofek/new-year-2027/`, ממתינות לאישור. לא עלו ולא פורסמו.
אחרי אישור: לכבות `31-pair-surprise` (ההפתעה, גרביים, כבר לא בחבילה) ולהעלות את שתי החדשות.
**תקלה באתר החי:** הכפתור הצף מוסיף תומך אחד ב-180₪ גם כשנבחר הזוג. תוקן בטיוטה בלבד.

**02.01.2027, אחרי אישור עידן:** ב-`knee-3112` כובתה `31-pair-surprise` ועלו `01-1plus1` (`120255946664740523`) ו-`01-2027` (`120255946666700523`), בבדיקת מטא. 80₪ ליום, ללא שינוי. פעילות גם `31-info-clean`, `31-info-layers`, `31-info-arrows`.
**אינסטגרם:** הדף מחובר עכשיו ל-`dofek_fiz` (`17841429816846683`). המזהה הישן `17841431042560975` נדחה ביצירת מודעות חדשות; להשתמש בחדש.

**02.01.2027:** עידן פרסם את תמת 1+1 (`190151819316`). נבדק באתר החי: הכפתור הצף מכניס שני תומכים ב-199.99₪. שתי הפרסומות החדשות עדיין בבדיקת מטא.

**02.01.2027, קריאייטיב:** `concepts/2027-01-02-offer-three/`, פיד וסטורי: `dome` (השני בכיפת מתנה), `info` (אינפוגרפיקה כתומה עם המבצע), `care` («דווקא בזמנים כאלה», בלי אזכור מלחמה או אירן). ממתינות לאישור, לא עלו.

**02.01.2027, החלפה מלאה ב-`knee-3112` לבקשת עידן («את כל ה6 במקום כל מה שקיים»):** עלו `02-care` (`120255946732750523`), `02-dome` (`120255946732550523`), `02-info` (`120255946732640523`), 6 תמונות = 3 מודעות, פיד וסטורי. כובו `01-1plus1`, `01-2027` (לפני שהוציאו כסף), `31-info-clean`, `31-info-arrows`, `31-info-layers`. 80₪ ליום ללא שינוי. הוצאה עד ההחלפה: 194.99₪, 0 רכישות. מעכשיו למדוד את שלוש החדשות מאפס.

**02.01.2027:** `01-1plus1` ו-`01-2027` הוחזרו לפעילות לבקשת עידן. פעילות עכשיו 5 מודעות: שתיהן + `02-care`, `02-dome`, `02-info`. 80₪ ליום.
