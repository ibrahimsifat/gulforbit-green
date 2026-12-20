# Negative keyword register

**Purpose:** separate non-buyer queries (for Gulf Orbit: job seekers) from buyer queries in Search
Console reporting and paid campaigns. Don't report a "share of job seekers" unless you've actually
calculated it.

## Wrong-audience terms

### {{L1}}
```
job
jobs
vacancy
career
careers
salary
apply
cv
resume
hiring
visa
fresher
{{item}} job
free
diy
how to become
course
training near me
```

### {{L2}}
```
{{translate and research natively: e.g. وظائف, وظيفة, توظيف, رواتب, راتب, تقديم, سيرة ذاتية, فيزا}}
```

## Search Console filter

Performance → Search results → Queries → **Custom (regex) → Doesn't match**:

```regex
jobs?|vacanc|career|salary|apply|cv|resume|hiring|visa|{{L2 terms joined by |}}
```

## Also exclude from "non-brand"

- Brand spellings: `{{brand}}|{{brand variant}}|{{brand in L2}}`
- Namesakes (not us): `{{namesake 1}}|{{namesake 2}}`
- Competitor names (never targeted)

## On the site

One plain line where these visitors land (item pages, contact): "{{Brand}} does not accept CVs or job applications." No careers page if the owner decided so. Keep the page for buyers; don't retarget it.
