---
title: "Who Can See Google Form Responses in Salesforce? Configure and View-Only Access"
author: TwinStack Team
slug: blog-who-can-see-google-form-responses-salesforce
url: /products/google-form-auto-sync/blogs/who-can-see-google-form-responses-salesforce.html
order: 50
date: 2026-12-21
description: "Google Form Auto Sync separates the people who set up forms from the people who only read responses. How the access works and how to assign it."
metaTitle: "Who Can See Google Form Responses in Salesforce"
metaDescription: "Who can see Google Form responses in Salesforce? Decide who configures Google Form Auto Sync and who only reads responses, and how sharing fits in."
focusKeyword: "who can see google form responses"
ogImage: /assets/img/uploads/gfas-blog-who-can-see-google-form-responses-salesforce-thumb.png
ogImageAlt: "Cover: Who can see form responses? Configure or view only, Google Form Auto Sync, with two access cards: Configure, set up forms, and View only, read responses."
image: /assets/img/uploads/gfas-blog-who-can-see-google-form-responses-salesforce-thumb.png
tags:
  - Google Form Auto Sync
  - permissions
  - access
  - form responses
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">permissions</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">access</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">form responses</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Who Can See Google Form Responses in Salesforce? Configure and View-Only Access</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Once Google Form responses arrive in Salesforce, someone will ask who can see Google Form responses and who cannot. Google Form Auto Sync answers that with two kinds of access: people who configure forms, and people who only view responses.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Google Form Auto Sync is the free, native app we publish at TwinStack Solutions. A short Apps Script sends each response to an endpoint in your own org, where it becomes a Form Response record with the form name, form ID, timestamp and full response. No TwinStack servers or other middleware sit in between. This post covers who should be able to see those records, and how to set that up.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-who-can-see-google-form-responses-salesforce-thumb.png" alt="Cover: Who can see form responses? Configure or view only, Google Form Auto Sync, with two access cards: Configure, set up forms, and View only, read responses." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Two kinds of access, plus one integration user</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The package installs a custom permission and matching permission sets that separate who configures forms from who only views responses. Configuring means running the five-step setup wizard, which generates the endpoint, the credentials and a copy-ready Apps Script for each form. Viewing means reading responses on the dashboard and on each record.</p>
      <p>There is also a third identity that is not a person. Requests from Google run as one dedicated user with a dedicated permission set, not as a broad admin, and field-level security is applied on every insert. That user receives responses; it is not how your team reads them.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-who-can-see-google-form-responses-salesforce-1.png" alt="Three kinds of access. People who configure run the five-step setup wizard, get the credentials and Apps Script, and connect each form. People who view use the dashboard, the response viewer and reports. The dedicated integration user receives each response, has its own permission set and has field-level security applied on every insert." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Keep the configure group small and the view group as wide as your process needs.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What a viewer sees</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">The dashboard.</strong> Total responses captured across all forms, how many forms are connected and the time of the last sync.</li>
      <li><strong class="font-semibold text-slate-950">The response viewer.</strong> On each Form Response record, the submission is parsed into readable question-and-answer pairs, so nobody needs to read the raw payload.</li>
      <li><strong class="font-semibold text-slate-950">Your own tools.</strong> Responses are standard records, so list views, reports and the Flows you build to route them to Leads, Contacts or Cases work on them as on any other record.</li>
    </ul>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Setting up access, step by step</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Decide who configures. The listing asks for a Salesforce System Administrator to run the wizard, so this is usually one or two admins. Fewer people with configure access means fewer people who can see credentials or reconnect a form by mistake.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Assign the package’s admin permission set to those admins only. It carries the custom permission that allows configuration.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Assign the package’s standard permission set to people who read responses: an events team, a hiring manager or a programme lead. They can follow up on responses without being able to change how a form is connected.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Check record visibility. Permission sets give access to the Form Response object; which records each person sees still follows your org’s sharing settings.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Test with one viewer. Ask them to open the dashboard and one response. If you want to see exactly which permission set grants what, our free <a href="/products/who-sees-what/" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">Who Sees What</a> app shows it from the user’s side.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/gfas-blog-who-can-see-google-form-responses-salesforce-2.png" alt="A response goes from the Google Form, which keeps its own copy, through the Apps Script to an endpoint in your org, and becomes a Form Response record with the form name, form ID, timestamp and full response. From there it appears on the dashboard, in the response viewer, in reports and list views, and in your Flow routing. A viewer needs the package’s view access, and your sharing settings must allow the record." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Access in Salesforce is only half the picture: the Google side has its own.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Do not forget the Google side</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Each response also stays in Google Forms. Anyone who can see responses in the Google Form can still read them there, whatever you set in Salesforce.</p>
      <p>The form’s script also holds the connection details. The Consumer Key and Secret are stored in the form’s script properties, which anyone with edit access to the form can see. Keep the list of form editors as short as the list of people who configure the app, and add a new editor only when they need to change the questions. Our <a href="/products/google-form-auto-sync/blogs/google-forms-salesforce-integration-security.html" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">integration security checklist</a> has more on this.</p>
    </div>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> review form editors in Google and the two permission sets in Salesforce at the same time, for example when someone leaves the team.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>The app controls who can configure it and who can view responses in Salesforce. It does not manage access to the form or its responses in Google.</li>
      <li>The Consumer Key and Secret are visible to anyone with edit access to the form.</li>
      <li>There is no direct field mapping to Lead or Contact. Routing needs a Flow you build.</li>
      <li>If Salesforce is unavailable when someone submits, the response stays in Google Forms and is not sent again automatically.</li>
      <li>Google’s standard Apps Script quotas apply, and each form needs a one-time script paste.</li>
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
        <a href="/products/google-form-auto-sync/blogs/google-forms-salesforce-integration-security.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Google Forms Salesforce Integration Security Checklist</span>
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
