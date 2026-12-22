---
title: "Checking a User's Salesforce Access One App at a Time"
author: TwinStack Team
slug: blog-salesforce-user-access-by-app
url: /products/who-sees-what/blogs/salesforce-user-access-by-app.html
order: 50
date: 2026-12-08
description: "Scope an access check to the Salesforce app a user actually works in. How Who Sees What drills from a user to an app, its objects, fields and records, and the rule behind each."
metaTitle: "Check Salesforce User Access by App | Who Sees What"
metaDescription: "Answer an access question in the app the user works in: drill from one user to an app, its objects, fields and records, and the rule behind each access."
focusKeyword: "salesforce user access by app"
ogImage: /assets/img/uploads/wsw-blog-salesforce-user-access-by-app-thumb.png
ogImageAlt: "Cover: Check a user's access one app at a time, Who Sees What, with a row of app tiles and one picked out by a magnifier."
image: /assets/img/uploads/wsw-blog-salesforce-user-access-by-app-thumb.png
tags:
  - Who Sees What
  - user access
  - Lightning apps
  - troubleshooting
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">user access</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Lightning apps</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">troubleshooting</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Checking a User&rsquo;s Salesforce Access One App at a Time</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
      <span>By TwinStack Team</span>
      <span aria-hidden="true" class="text-slate-500">&middot;</span>
      <time datetime="2026-12-08">{{ page.dateFormatted }}</time>
    </p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6">
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Users rarely describe an access problem by object. They say &ldquo;something is missing in the sales app&rdquo; or &ldquo;I can&rsquo;t edit this in the service console&rdquo;. Starting your check from the app they work in gets you to the answer faster.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Who Sees What, the free app we publish at TwinStack Solutions, starts with a user rather than a permission set. You can then drill into one app or look across the whole org. This post shows when to scope a check to one app, how the drill-down works, and what the app does not do.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-access-by-app-thumb.png" alt="Cover: Check a user's access one app at a time, Who Sees What, with a row of app tiles and one picked out by a magnifier." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why start from an app</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>A Salesforce user&rsquo;s access is spread across their profile, permission sets, role and sharing rules. Looking at all of it at once answers every question and none in particular.</p>
      <p>Most day-to-day questions are narrower. They come from one place in Salesforce: the app the person was using when something looked wrong. Scoping the check to that app keeps the list of objects short and relevant to the complaint.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Three questions to ask the user first</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">Which app were you in?</strong> That sets the scope of the check.</li>
      <li><strong class="font-semibold text-slate-950">Which record or field?</strong> An object, a single field and a single record are three different layers of access, granted in different ways.</li>
      <li><strong class="font-semibold text-slate-950">What did you expect to do?</strong> Seeing, editing, creating and deleting are separate permissions, so &ldquo;I can&rsquo;t use it&rdquo; needs to become one of them.</li>
    </ul>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>With those three answers, the check in Who Sees What usually takes one pass through the drill-down below.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">How the drill-down works</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Pick the user. Who Sees What starts from the person, not from a permission set.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Pick the app they work in, or choose the whole org.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Review object access: create, read, edit and delete for each object.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Review field access: which fields on that object are visible and which are hidden.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Review record access, including the role hierarchy, sharing rules and manual shares.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">6</span>
        <p class="text-lg leading-relaxed text-slate-800">Read the granting rule: the profile, permission set or sharing rule behind each access.</p>
      </li>
    </ol>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The app is read-only. It shows access and the rule that grants it; it never changes a permission.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-access-by-app-1.png" alt="Six steps: pick a user, pick an app or the whole org, objects with create, read, edit and delete, fields visible or hidden, records through role hierarchy, sharing rules and manual shares, and the rule: profile, permission set or sharing rule." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">From one user to the rule behind each access. Read-only throughout.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">A worked example</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The Who Sees What product page shows an example result for a Sales User with three permission sets and an EMEA role. Read with an app scope in mind, it answers a typical complaint in four lines:</p>
    </div>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Opportunity: Read through the profile, Edit through the &ldquo;Deal Desk&rdquo; permission set.</li>
      <li>Opportunity.Amount: visible.</li>
      <li>Opportunity.Discount__c: hidden.</li>
      <li>142 Opportunity records visible through a sharing rule.</li>
    </ul>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>If that user says they cannot see the discount on a deal, the answer is on the field line: the field is hidden for them. If they ask why they can edit deals at all, the object line names the permission set. Both answers come with the rule, so the follow-up is a decision about that rule rather than another search through Setup.</p>
      <p>These figures are the product page&rsquo;s example output, not a real customer&rsquo;s org.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">When to switch to the whole org</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>An app scope suits troubleshooting: one user, one complaint, one place. Some jobs need the full picture instead:</p>
    </div>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Offboarding or a role change, where you want to confirm everything the person can reach.</li>
      <li>A pre-audit check of a user with broad access.</li>
      <li>Permission set clean-up, where access granted outside the app the person normally uses still counts.</li>
    </ul>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/wsw-blog-salesforce-user-access-by-app-2.png" alt="Two panels. It does: show one user's apps, objects, fields and records; name the rule that grants each access; cover Person Accounts on both sides; stay read-only. It does not: change permissions, run scheduled reports, connect to external GRC tools." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">What Who Sees What does, and what it leaves to other tools, as published on the product page.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Read-only: it does not make permission changes. Fixing access is still done in Setup.</li>
      <li>No scheduled reports and no integration with external GRC tools.</li>
      <li>TwinStack does not state which permissions a user needs to run it.</li>
      <li>The AppExchange listing names Sales Cloud, Service Cloud and Nonprofit Solutions as required products, while the product page says it works with nearly every edition. Check the listing for your org.</li>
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
        <a href="/products/who-sees-what/blogs/which-rule-granted-salesforce-access.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Which Rule Granted Salesforce Access?</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/who-sees-what/blogs/reading-a-who-sees-what-result.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Reading a Who Sees What Result: A Worked Example</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>
