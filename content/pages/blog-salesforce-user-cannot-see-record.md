---
title: "Why Can’t a Salesforce User See a Record? Check Object, Record and Field Access in Order"
author: TwinStack Team
slug: blog-salesforce-user-cannot-see-record
url: /products/who-sees-what/blogs/salesforce-user-cannot-see-record.html
order: 50
date: 2026-12-21
description: "When a user cannot see a record, the gap is at the object, the record or the field. A troubleshooting order, and how Who Sees What shows each layer."
metaTitle: "Salesforce User Cannot See a Record? Check in Order"
metaDescription: "A Salesforce user cannot see a record or a value on it? Check object access, then record access, then field-level security, starting from the user."
focusKeyword: "salesforce user cannot see a record"
ogImage: /assets/img/uploads/wsw-blog-salesforce-user-cannot-see-record-thumb.png
ogImageAlt: "Cover: Why can’t this user see the record? Check object, record, then field, Who Sees What, with three stacked layers numbered 1 Object, 2 Record, 3 Field."
image: /assets/img/uploads/wsw-blog-salesforce-user-cannot-see-record-thumb.png
tags:
  - Who Sees What
  - troubleshooting
  - record access
  - field-level security
---

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
    <a href="/blog.html" class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg>
      Back to the blog
    </a>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tags">
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Who Sees What</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">troubleshooting</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">record access</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">field-level security</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Why Can’t a Salesforce User See a Record? Check Object, Record and Field Access in Order</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
      <span>By TwinStack Team</span>
      <span aria-hidden="true" class="text-slate-500">&middot;</span>
      <time datetime="2026-12-21">{{ page.dateFormatted }}</time>
    </p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6">
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">“I can’t see it” is one of the most common messages an admin gets. When a Salesforce user cannot see a record, the cause is almost always in one of three layers: the object, the record or the field. Checking them in that order finds the gap faster than guessing.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Who Sees What is the free, native, read-only app we publish at TwinStack Solutions. You pick a user and see the apps, objects, fields and records they can reach, with the profile, permission set or sharing rule that grants each one. This post uses it to work through a missing-access report, layer by layer.</p>
    <p class="mt-5 text-lg leading-relaxed text-slate-700">If a colleague can open the same account, <a class="font-medium underline underline-offset-4" href="/salesforce-same-profile-different-record-access.html">compare two users with the same Salesforce profile</a>. Try a missing account, a hidden field and a filtered list.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-cannot-see-record-thumb.png" alt="Cover: Why can’t this user see the record? Check object, record, then field, Who Sees What, with three stacked layers numbered 1 Object, 2 Record, 3 Field." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Start from the person, not the permission set</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Access in Salesforce can come from six places: profiles, permission sets, permission set groups, the role hierarchy, sharing rules and manual shares. Setup screens start from one of those and list who it affects. The report you received starts from a person.</p>
      <p>So start there too. In Who Sees What, search for the user and select them. If the question is about one app, drill into that app; otherwise look across the whole org.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Check the layers in this order</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Object.</strong> Does the user have Read on the object? Without it, no record of that object is visible, whatever the sharing says. Who Sees What shows object-level create, read, edit and delete, and which profile or permission set grants each.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Record.</strong> If the object is readable, can the user reach this record? Record visibility comes through the role hierarchy, sharing rules and manual shares. Who Sees What shows the records the user can see and names the rule behind them.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Field.</strong> If the record opens but a value is missing, look at field-level security. A field can be hidden from a user who can read every record of the object.</p>
      </li>
    </ol>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Stop at the first layer that fails. Fixing a sharing rule will not help a user who has no Read on the object, and adding object access will not reveal a field that field-level security hides.</p>
      <p>Ask the person for one example record when they report the problem. A single record makes each check concrete, and it tells you which object to start with.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-cannot-see-record-1.png" alt="Check the layers in this order. 1, Object: does the user have Read on the object? Without it, no record of that object shows. 2, Record: is the record reachable through the role hierarchy, a sharing rule or a manual share? 3, Field: the record opens but a value is missing? Check field-level security." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Each layer only matters once the one above it passes.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">A worked example</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Our product page shows an example user: a Sales User profile, three permission sets and an EMEA role. Read on Opportunity comes from the profile and Edit from a permission set called Deal Desk. 142 opportunity records are visible through a sharing rule. The Amount field is visible; a custom Discount field is hidden.</p>
      <p>Suppose this user reports that they cannot see the discount on a deal. Object access is there, and the record is reachable through the sharing rule, so the first two layers pass. The gap is at the third: field-level security on the Discount field. The fix is a field permission, not a new sharing rule.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Fixing what you find</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Who Sees What is read-only. Nothing about a profile, permission set, role or sharing rule can be changed from inside the app, so you make the fix in Setup as usual.</p>
      <p>Because each result names the rule that grants access, you also know what the user already has. That helps you choose the narrowest change, such as adding one permission set, rather than editing a profile that many users share. Then pick the user again and confirm the gap has closed. Our post on <a href="/products/who-sees-what/blogs/which-rule-granted-salesforce-access.html" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">tracing which rule granted access</a> covers the opposite question: why someone can see too much.</p>
    </div>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> note the user, the record and the layer that failed in the ticket. The next time the same question comes in, the answer is already written down.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-cannot-see-record-2.png" alt="What Who Sees What does: starts from the user you pick, shows object, field and record access together, names the profile, permission set or sharing rule, stays read-only. What it does not do: change a profile, permission set, role or sharing rule, grant the missing access for you, send data outside Salesforce, or run scheduled reports." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">It shows you where the gap is. The fix stays in your hands.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Who Sees What is read-only. It does not change permissions or grant missing access.</li>
      <li>It explains access. It does not tell you whether a record was deleted or never created.</li>
      <li>It has no scheduled reports and no external GRC integration.</li>
      <li>The listing names Sales Cloud, Service Cloud and Nonprofit Solutions as required products.</li>
    </ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Who Sees What free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Pick a user and see every access and the rule behind it. Free, native and read-only.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=dc0aa216-dbed-49e5-86e0-542869f8dc26" target="_blank" rel="noopener" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Get it free on AppExchange
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
      <a href="/products/who-sees-what/" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        See the product page
      </a>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Related reading</h2>
    <ul class="mt-6 space-y-3">
      <li>
        <a href="/products/who-sees-what/blogs/salesforce-object-field-record-access.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Object, Field and Record Access Explained</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/who-sees-what/blogs/which-rule-granted-salesforce-access.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Which Rule Granted Salesforce Access?</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>
