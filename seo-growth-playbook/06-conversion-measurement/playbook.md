# Conversion and measurement

Traffic without a request path is wasted. Build this before driving traffic.

---

## 1. Define the actionable lead (business-goals §3)

A request counts only when it has enough to quote. Gulf Orbit's five fields:

1. **What:** named service/item(s)
2. **Where:** project location
3. **How many:** quantity
4. **When:** start date and duration
5. **Who:** company, contact person, business email, phone/WhatsApp

Funnel: `Targeted visit → Actionable request → Quote → Won contract → Attributable revenue`.
Sessions and impressions are diagnostics only.

## 2. The request form

- Multi-step (e.g. 3 steps: project → requirement → contact) so it doesn't look long.
- Captures the 5 fields plus what pricing needs (skill level, certifications, shift pattern, accommodation/transport, file upload).
- **Multi-line requirements** if buyers usually ask for several items at once (one line per item: item, quantity, level, start, duration).
- A downloadable request template (Excel) listing the whole catalogue, with no prices, that buyers can fill in and upload.
- One shared component mounted on a dedicated request page (above the fold, no preamble) **and** inline on money pages with context pre-filled (`?item=`).
- Backend: honeypot, CAPTCHA verified server-side, rate limiting, upload validation, attribution (UTM, gclid, referrer, landing page) in the internal email.
- Send the buyer an honest confirmation using the approved response-time fact.
- **Persist** submissions (a table + a small protected admin view with status new/quoted/won/lost and value). Leads that exist only in an inbox can't be measured or followed up.

## 3. CTA matrix by page type

| Page type | Primary | Secondary | Tertiary |
|---|---|---|---|
| Home | Request a quotation | WhatsApp | Browse the catalogue |
| Request page | The form, above the fold | WhatsApp, call | — |
| Service | Request {{service}}: inline form | WhatsApp with service pre-filled | Related items |
| Product / trade | "Request {{item}}" with item pre-filled | WhatsApp with item pre-filled | Works-with items |
| Location | Request for your {{city}} site | WhatsApp | Call (local intent skews to phone) |
| Industry | Request for your {{industry}} project | Download prequalification pack | Item links |
| Trust / prequalification | Download the pack | Request a quotation | — |
| Article | Inline request at foot, category pre-selected + link to full request page | Related service page | Resource download |
| Resource | Ungated download, then request | WhatsApp | — |

Keep resources **ungated**: a linkable asset behind a form is not linkable.

## 4. WhatsApp and mobile

- Prefilled context: "{{Offer}} enquiry: {{item}}, {{city}}, from {{page URL}}".
- Equal visual weight with the form; never buried in the footer. In markets where buyers use WhatsApp it will likely beat the form on mobile.
- Persistent mobile bottom bar: **Call · WhatsApp · Request quote**, each tracked with `placement: "mobile-bar"`.
- RTL: check phone numbers render left-to-right inside RTL text.

## 5. Events

`phone_click`, `whatsapp_click`, `email_click`, `rfq_start`, `rfq_submit`, each with `placement` and
page context. Mark them as key events in GA4. Test a real submission end to end before trusting
any numbers.

## 6. The lead log (the piece that makes the plan self-correcting)

GA4 can say a form was submitted; it can't say the lead was worth having. Keep one row per lead
(spreadsheet is fine, database better):

| Date | Channel (form/WhatsApp/phone/email) | Landing page | Source/UTM | Item(s) | Location | Qty | Qualified? | Quoted? | Won? | Value |
|---|---|---|---|---|---|---|---|---|---|---|

After 90 days it answers what nothing else can: **which pages produce leads that close**, which
items and places deserve more pages, and which content attracts requests you can't serve.
Re-prioritise content against this, not search volume. Ask "how did you find us?" on every call.

## 7. Monthly one-page report

Template: [`../templates/monthly-report.template.md`](../templates/monthly-report.template.md). The two most valuable rows:
**top pages by impressions with zero leads** (CTA or intent problem) and **pages at positions 11–20**
(cheapest wins).

## 8. Search Console filters

- Exclude job-seeker / wrong-audience terms with a regex (see [`../templates/negative-keywords.template.md`](../templates/negative-keywords.template.md)).
- Brand vs non-brand: classify by hand. Tool "branded" flags often key on the domain, not the brand spelling.
- Query rows are privacy-filtered: don't sum them as totals or treat tiny rows as demand.
- Page-dimension totals can exceed property totals; don't add languages together.

## 9. What success looks like

| Horizon | Target |
|---|---|
| 90 days | Request page live and receiving organic entries; inline request on every money page; lead log with 90 days of data; GBP fixed and collecting reviews |
| 6 months | Measurable organic + off-site leads attributable to pages; commercial queries moving onto page 1; profiles verified and active |
| 12 months | Organic is a primary, measured lead channel with known cost per qualified lead; page decisions driven by the lead log |
