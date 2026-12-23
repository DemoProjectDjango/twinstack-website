---
title: "Google Forms to Salesforce setup checklist"
author: TwinStack Team
slug: blog-google-forms-to-salesforce-setup-checklist
url: /products/google-form-auto-sync/blogs/google-forms-to-salesforce-setup-checklist.html
order: 50
updated: 2026-12-23
date: 2026-12-01
description: "What to have ready before you connect a Google Form to Salesforce with Google Form Auto Sync, how to confirm the first test response, and the limits worth knowing."
metaTitle: "Google Forms to Salesforce Setup Checklist | TwinStack"
metaDescription: "Use this Google Forms to Salesforce setup checklist to confirm access, connect the form and find your first test response in Google Form Auto Sync."
focusKeyword: "google forms to salesforce setup"
ogImage: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1788951468/how_to_gfas_fvphil.png"
ogImageAlt: "Google Form Auto Sync overview"
image: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1788951468/how_to_gfas_fvphil.png"
tags:
  - Google Form Auto Sync
  - setup
  - Google Forms
  - Salesforce
---

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
    <a href="/blog.html" class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg> Back to the blog</a>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tags"><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Google Form Auto Sync</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">setup</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Google Forms</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Salesforce</li></ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Google Forms to Salesforce setup checklist</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300"><span>By TwinStack Team</span><span aria-hidden="true" class="text-slate-500">&middot;</span><time datetime="2026-12-01">{{ page.dateFormatted }}</time></p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6"><p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Start your Google Forms to Salesforce setup with one form and a test response you can recognise. Confirm that you can edit the form and that a Salesforce admin is available to check the connection.</p></div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">This checklist covers what <a href="/products/google-form-auto-sync/" class="font-medium underline underline-offset-4">Google Form Auto Sync</a> needs from you, what to look for after the first test response, and the limits TwinStack publishes for the app.</p>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Before you start: what you need</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The AppExchange listing names three requirements. Check each one before you install.</p></div><ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700"><li>Edit access to the Google Form you want to connect.</li><li>A Salesforce System Administrator to run the setup wizard.</li><li>API access enabled in the org.</li></ul><div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The listing also shows Sales Cloud as the required product, and Enterprise, Unlimited and Developer as the supported editions.</p></div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">How long it takes</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>TwinStack&rsquo;s published figures are about 15 minutes for the first form and about 5 minutes for each extra form. No developer is needed. Routing responses with a Flow takes extra time on top of that.</p></div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Setup and the first test response</h2>
    <ol class="mt-8 space-y-4"><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span><p class="text-lg leading-relaxed text-slate-800">Install the package. It creates the object, the permission sets and a setup tab.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span><p class="text-lg leading-relaxed text-slate-800">Run the guided wizard. It generates the endpoint, the credentials and a copy-ready Apps Script.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span><p class="text-lg leading-relaxed text-slate-800">In the Google Form, open <strong class="font-semibold text-slate-950">Extensions</strong>, then <strong class="font-semibold text-slate-950">Apps Script</strong>, paste the script and save.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span><p class="text-lg leading-relaxed text-slate-800">Submit a test response.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span><p class="text-lg leading-relaxed text-slate-800">Look for it in Salesforce. It should appear within seconds as a <strong class="font-semibold text-slate-950">Form_Response__c</strong> record holding the form name, the form ID, a timestamp and the full response.</p></li></ol>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">After the first response: check and route</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The app has a dashboard showing total responses, connected forms and the last sync time. A response viewer shows each response as readable question-and-answer pairs.</p><p>If Google Forms shows a submission but the dashboard count stays the same, <a href="/products/google-form-auto-sync/blogs/google-form-response-missing-salesforce.html" class="font-medium underline underline-offset-4">trace the missing response</a> before changing your Flow.</p><p>Once you can see the response in Salesforce, choose what happens next. These <a href="/products/google-form-auto-sync/blogs/google-form-workflows-salesforce-admin.html" class="font-medium underline underline-offset-4">nine Google Form workflows</a> cover lead capture, event registrations and volunteer applications.</p></div><div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6"><p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Worth knowing:</strong> there is no direct field mapping to Lead or Contact. Routing into those objects needs a Flow you build yourself.</p></div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits to know before you rely on it</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>These are the limits TwinStack publishes for the app.</p></div><ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700"><li>If Salesforce is down when a form is submitted, the response stays in Google Forms and is not resent automatically. Check the last sync time on the dashboard.</li><li>The Consumer Key and Secret are stored in the form&rsquo;s script properties, which anyone with edit access to the form can see. Keep edit access to people who should have it.</li><li>Google&rsquo;s standard Apps Script quotas still apply.</li><li>Each form needs a one-time script paste.</li></ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Google Form Auto Sync free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Google Forms to Salesforce in real time. Free, native, no middleware.</p>
    <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=b493b297-f6c4-41ad-b1b3-6ca48a2585bb" target="_blank" rel="noopener" class="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get it free on AppExchange <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Related reading</h2>
    <ul class="mt-6 space-y-3">
      <li><a href="/products/google-form-auto-sync/blogs/how-to-sync-google-forms-to-salesforce.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>Sync Google Forms to Salesforce</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/google-form-auto-sync/blogs/google-forms-salesforce-integration-security.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>Google Forms Salesforce Integration Security Checklist</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/google-form-auto-sync/blogs/what-is-google-form-auto-sync.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>What Is Google Form Auto Sync?</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
    </ul>
  </div>
</section>
