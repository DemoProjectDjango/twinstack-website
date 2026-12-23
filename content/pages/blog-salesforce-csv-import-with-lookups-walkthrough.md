---
title: "Importing a CSV With Lookups in Salesforce: A Six-Step Run-Through"
author: TwinStack Team
slug: blog-salesforce-csv-import-with-lookups-walkthrough
url: /products/smart-lookup-data-loader/blogs/salesforce-csv-import-with-lookups-walkthrough.html
order: 50
date: 2026-12-01
description: "A six-step run-through of a CSV import with Smart Lookup Data Loader, where related records are matched by name, email or code, plus what it leaves to other tools."
metaTitle: "Salesforce CSV Import With Lookups, Step by Step | TwinStack"
metaDescription: "Walk through a Salesforce CSV import where lookups resolve by name, email or code instead of record IDs, and see what the app leaves to other tools."
focusKeyword: "salesforce csv import lookups"
ogImage: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1789991896/SLDL_1.1_uws78x.png"
ogImageAlt: "Smart Lookup Data Loader overview"
image: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1789991896/SLDL_1.1_uws78x.png"
tags:
  - Smart Lookup Data Loader
  - data import
  - CSV
  - Salesforce lookups
---

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
    <a href="/blog.html" class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg> Back to the blog</a>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tags"><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Smart Lookup Data Loader</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">data import</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">CSV</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Salesforce lookups</li></ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Importing a CSV With Lookups in Salesforce: A Six-Step Run-Through</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300"><span>By TwinStack Team</span><span aria-hidden="true" class="text-slate-500">&middot;</span><time datetime="2026-12-01">{{ page.dateFormatted }}</time></p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6"><p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">A bulk import usually stalls on one column: the file has an account name or an email address, and Salesforce wants a record ID.</p></div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700"><a href="/products/smart-lookup-data-loader/" class="font-medium underline underline-offset-4">Smart Lookup Data Loader</a> resolves related records during the import, so the file can reference names, emails or external codes. Here is how a run goes from start to finish.</p>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">The run, in six steps</h2>
    <ol class="mt-8 space-y-4"><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span><p class="text-lg leading-relaxed text-slate-800">Install the package.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span><p class="text-lg leading-relaxed text-slate-800">Choose the target object. Standard and custom objects are supported.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span><p class="text-lg leading-relaxed text-slate-800">Upload your CSV. The headers are mapped automatically.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span><p class="text-lg leading-relaxed text-slate-800">Review the mapping and set which fields should resolve as lookups, so a related record can be matched by name, email or external code.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span><p class="text-lg leading-relaxed text-slate-800">Set the match rule: the field or fields that identify an existing record. The same file then updates records that exist and creates the ones that do not.</p></li><li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5"><span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">6</span><p class="text-lg leading-relaxed text-slate-800">Preview the import, run it, then review the results row by row.</p></li></ol>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why the preview matters</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The preview shows what will be written before anything is. The results afterwards report each row as inserted, upserted or failed, with the error at row and field level, so you can see which cell to fix.</p><p>If a company name appears twice, <a class="font-medium underline underline-offset-4" href="/import-contacts-existing-salesforce-accounts.html">try matching a contact to two accounts with the same name</a> before you run the load.</p></div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Where the file is processed</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>Parsing, matching and inserting all happen inside Salesforce, and no external service holds the file. Imports run under the identity of the person running them, so their object and field permissions apply.</p></div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What it leaves to other tools</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>TwinStack lists these as things the app does not do.</p></div><ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700"><li>Delete operations.</li><li>Scheduled loads.</li><li>Command-line use.</li></ul><div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The company also says it is not an ETL platform. The published pages do not state a file-size or row limit, so try a representative file before a large load.</p></div><div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6"><p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Good to know:</strong> the AppExchange listing shows Sales Cloud as the required product, and Sales Cloud, Health Cloud and Nonprofit Solutions as compatible products.</p></div>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Smart Lookup Data Loader free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">A free, native CSV import tool that resolves lookups for you.</p>
    <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=f020d7cb-6467-4dcc-adda-c1ce6c620257" target="_blank" rel="noopener" class="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get it free on AppExchange <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Related reading</h2>
    <ul class="mt-6 space-y-3">
      <li><a href="/products/smart-lookup-data-loader/blogs/salesforce-import-vlookup-record-ids.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>Why Bulk Imports Start With a VLOOKUP</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/smart-lookup-data-loader/blogs/salesforce-import-error-reporting.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>How to Read a Failed Salesforce Import</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/smart-lookup-data-loader/blogs/what-is-smart-lookup-data-loader.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>What Is Smart Lookup Data Loader?</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
    </ul>
  </div>
</section>
