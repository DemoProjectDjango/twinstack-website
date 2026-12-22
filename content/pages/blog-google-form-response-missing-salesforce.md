---
title: "Google Form Response Missing in Salesforce? How to Spot and Fill the Gap"
author: TwinStack Team
slug: blog-google-form-response-missing-salesforce
url: /products/google-form-auto-sync/blogs/google-form-response-missing-salesforce.html
order: 50
date: 2026-12-14
description: "If Salesforce is unavailable when someone submits, Google Form Auto Sync does not resend the response. How to spot a missing response with the dashboard and fill the gap."
metaTitle: "Google Form Response Missing in Salesforce | TwinStack"
metaDescription: "A Google Form response missing in Salesforce? See how responses travel, when one can be missed, how to spot gaps on the dashboard and how to fill them."
focusKeyword: "google form response missing in salesforce"
ogImage: /assets/img/uploads/gfas-blog-google-form-response-missing-salesforce-thumb.png
ogImageAlt: "Cover: Response missing in Salesforce? Spot and fill the gap. Google Form Auto Sync, with a clock and a broken arrow."
image: /assets/img/uploads/gfas-blog-google-form-response-missing-salesforce-thumb.png
tags:
  - Google Form Auto Sync
  - Google Forms
  - troubleshooting
  - dashboard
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Google Form Auto Sync</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Google Forms</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">troubleshooting</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">dashboard</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Google Form Response Missing in Salesforce? How to Spot and Fill the Gap</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
      <span>By TwinStack Team</span>
      <span aria-hidden="true" class="text-slate-500">&middot;</span>
      <time datetime="2026-12-14">{{ page.dateFormatted }}</time>
    </p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6">
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Most of the time a response reaches Salesforce within seconds. When a Google Form response is missing in Salesforce, the answer is still in Google Forms. The job is to notice the gap and close it.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Google Form Auto Sync is the free, native Salesforce app we publish at TwinStack Solutions. It sends each Google Form response into your org as a Form Response record, with no Zapier, no Google Sheets and no middleware in between. This post covers the one situation it does not recover from on its own, and a short routine that catches it.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-google-form-response-missing-salesforce-thumb.png" alt="Cover: Response missing in Salesforce? Spot and fill the gap. Google Form Auto Sync, with a clock and a broken arrow." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">How a response normally travels</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Someone submits your Google Form.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">The Apps Script in the form fires and sends the response straight to a REST endpoint in your Salesforce org. It authenticates with OAuth 2.0 Client Credentials against an External Client App, so no password sits in the script.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Salesforce creates a Form Response record with the form name, form ID, timestamp and the full response. Field-level security is enforced on the insert.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">The response appears on the built-in dashboard and on the record, where the viewer shows it as readable question-and-answer pairs.</p>
      </li>
    </ol>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>There is one direct call from Google to your org. No TwinStack server sits in between, and so no server holds the response to try again later.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-google-form-response-missing-salesforce-1.png" alt="Flow: a response is submitted and the Apps Script sends it. If Salesforce is available, a Form Response record is created. If Salesforce is unavailable, the response stays in Google Forms and is not sent again automatically." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">The response is never lost: if Salesforce is unavailable, it stays in Google Forms.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">The one case it does not recover from</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>If Salesforce is unavailable when someone submits, the response is still saved in Google Forms, but it is not sent again automatically. Nothing is lost, because Google Forms keeps every response. Salesforce simply will not have that one until you add it.</p>
      <p>This is a deliberate trade-off of having no middleware. A middle layer could queue and retry, but it would also hold your form data on another vendor’s server. Google Form Auto Sync keeps the path to two parties, Google and your org, and asks you to watch for gaps instead.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Spot the gap with the dashboard</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The dashboard in the app shows three things at a glance: total responses captured across all forms, how many forms are connected, and the time of the most recent sync. Those are enough for a quick check.</p>
    </div>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">Read the last-sync time.</strong> If a form usually gets responses every day and the last sync is several days old, look closer.</li>
      <li><strong class="font-semibold text-slate-950">Count responses per form in Salesforce.</strong> Form Response records are searchable and reportable like any Salesforce record. A report grouped by form name gives you a count for each form.</li>
      <li><strong class="font-semibold text-slate-950">Compare with Google Forms.</strong> The form’s responses in Google Forms show how many were submitted. If Google has more than Salesforce for the same period, you have found a gap.</li>
    </ul>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-google-form-response-missing-salesforce-2.png" alt="A four-step weekly gap check: read the last-sync time on the dashboard, count Form Response records per form, compare with the response count in Google Forms, and add any missing response from Google Forms." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">A weekly gap check, form by form.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Fill the gap</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Find the missing response in Google Forms. Its timestamp will usually sit after the last sync you can see in Salesforce.</li>
      <li>Create what your process needs in Salesforce by hand, such as the Lead or Case your Flow would normally create, and note that it came from the form.</li>
      <li>If you cannot work out which response is missing, ask the person to submit again. Their new response will arrive in the usual way.</li>
      <li>After any period when Salesforce was unavailable, check every connected form, not only the one that prompted the question.</li>
    </ul>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> send one test response after you change the script or the connection’s credentials. A record that appears within seconds confirms the path is working again.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>A response submitted while Salesforce is unavailable stays in Google Forms and is not resent automatically.</li>
      <li>Each response is stored as a Form Response record. There is no direct field mapping to Leads or Contacts; routing to them needs a record-triggered Flow or assignment rules you build.</li>
      <li>Google’s standard Apps Script quotas apply, and each form needs a one-time script paste.</li>
      <li>The connection’s Consumer Key and Secret are stored in the form’s script properties, so anyone with edit access to the form can see them. Keep edit access limited.</li>
      <li>TwinStack Solutions does not publish data retention periods or submission size limits.</li>
    </ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Google Form Auto Sync free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Google Form responses in Salesforce in real time. Free, native, no middleware.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=b493b297-f6c4-41ad-b1b3-6ca48a2585bb" target="_blank" rel="noopener" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Get it free on AppExchange
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
      <a href="/products/google-form-auto-sync/" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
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
        <a href="/products/google-form-auto-sync/blogs/google-forms-to-salesforce-setup-checklist.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Google Forms to Salesforce: A Pre-Flight Checklist Before Your First Response</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/google-form-auto-sync/blogs/multiple-google-forms-one-salesforce-org.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Several Google Forms, One Salesforce Org: Keeping Responses Apart</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>