---
title: "Salesforce Import CSV Template: Start From the Sample File"
author: TwinStack Team
slug: blog-salesforce-import-csv-template
url: /products/smart-lookup-data-loader/blogs/salesforce-import-csv-template.html
order: 50
date: 2026-12-14
description: "Smart Lookup Data Loader downloads a sample CSV for the object you are loading. How to use it as your Salesforce import CSV template so columns map first time."
metaTitle: "Salesforce Import CSV Template From a Sample File"
metaDescription: "Use a Salesforce import CSV template built from the object itself: download the sample file, fill it, and let the headers map automatically."
focusKeyword: "salesforce import csv template"
ogImage: /assets/img/uploads/sldl-blog-salesforce-import-csv-template-thumb.png
ogImageAlt: "Cover: A Salesforce import CSV template, start from the sample file, Smart Lookup Data Loader, with a header row and a download arrow."
image: /assets/img/uploads/sldl-blog-salesforce-import-csv-template-thumb.png
tags:
  - Smart Lookup Data Loader
  - CSV
  - data import
  - field mapping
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Smart Lookup Data Loader</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">CSV</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">data import</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">field mapping</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Salesforce Import CSV Template: Start From the Sample File</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Many failed imports go wrong before the import starts: a column named slightly differently from the field, or a required field nobody included. A Salesforce import CSV template built from the object itself removes most of that.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Smart Lookup Data Loader is the free, native CSV import tool we publish at TwinStack Solutions. It resolves lookups by name, email or code during the load, maps headers automatically and reports errors row by row. It can also download a sample CSV for the object you are loading. This post shows how to use that file as your template.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-csv-template-thumb.png" alt="Cover: A Salesforce import CSV template, start from the sample file, Smart Lookup Data Loader, with a header row and a download arrow." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What the sample file contains</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>After you choose the target object, the <strong class="font-semibold text-slate-950">Sample CSV</strong> button downloads a file named after that object. It holds a header row and nothing else: an Id column, followed by the fields of the object that can be imported, each written as its API name.</p>
      <p>Because those headers already match the fields, they map automatically when you upload the file. Auto-mapping only maps a header that exactly matches a field’s API name or label, ignoring capitals, so a header from the sample file never lands on the wrong field.</p>
      <p>Lookup fields appear in the sample under their own names, like any other field. That column is where you put the name, email or code you already have, instead of a record ID.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-csv-template-1.png" alt="Flow: choose the object, download the sample CSV with a header row only, delete the columns you do not need and fill in rows, then upload it so the headers map automatically." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">The sample file is a header row built from the object. You add the rows.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Build your file from the template</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Open the app and choose the target object, standard or custom.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Download the <strong class="font-semibold text-slate-950">Sample CSV</strong>.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Delete the columns you are not loading. Remove the Id column too unless your file really has record IDs: a match rule can find existing records from fields you do have, such as an email or an external code.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">For each lookup column, put the value you actually have, such as an account name, an email or a code. You will tell the app how to resolve it in the mapping step.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Paste or type your rows under the headers and save the file as CSV.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">6</span>
        <p class="text-lg leading-relaxed text-slate-800">Upload it, check how many columns are mapped, set which columns resolve as lookups and choose the match rule. Preview, then run.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why starting from the template saves time</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">Mapping is done before you start.</strong> With headers that match the fields, the mapping screen opens filled in, and you only adjust the exceptions.</li>
      <li><strong class="font-semibold text-slate-950">You can see what each column expects.</strong> The app shows field details, including API names, data types and relationships, so you know which columns are text, dates, picklists or lookups before you fill them.</li>
      <li><strong class="font-semibold text-slate-950">Missing required fields show up early.</strong> If a field the object requires is not mapped, the app lists it before you run the import, not after.</li>
      <li><strong class="font-semibold text-slate-950">Errors stay readable.</strong> If a row still fails, the result points at the row and the field, so you correct one line in your file rather than a whole batch.</li>
    </ul>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-csv-template-2.png" alt="Two panels. What it does: a sample CSV per object, headers mapped automatically, lookups by name, email or code, multi-field upsert, row-level errors. What it does not do: delete records, scheduled loads, command-line use, ETL pipelines." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">What Smart Lookup Data Loader does, and what it leaves to other tools.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Tips for clean columns</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>If your source system exports its own headers, you can rename them to match the template or map them by hand. Manual mapping is available for any column.</li>
      <li>Keep one row per record and leave the header row as the first line of the file.</li>
      <li>Dates, numbers and picklist values still need to be in a form Salesforce accepts. Our <a href="/products/smart-lookup-data-loader/blogs/salesforce-csv-import-file-preparation.html" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">CSV preparation checklist</a> goes through each one.</li>
      <li>Load a small sample first, check the result, then run the full file.</li>
    </ul>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> keep the sample file for each object you load often. Next time, start from the saved template instead of last month’s export with its extra columns.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>The sample file contains headers only, with no example data.</li>
      <li>Lookups need to be set up in the mapping step. A column of names does not resolve until you tell the app which field to match on.</li>
      <li>Smart Lookup Data Loader does not delete records, run scheduled loads or work from the command line. TwinStack Solutions describes it as an import tool, not an ETL platform.</li>
      <li>TwinStack Solutions does not publish file-size or row limits.</li>
    </ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Smart Lookup Data Loader free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Import CSV files into Salesforce and resolve lookups by name, email or code. Free and native.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=f020d7cb-6467-4dcc-adda-c1ce6c620257" target="_blank" rel="noopener" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Get it free on AppExchange
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
      <a href="/products/smart-lookup-data-loader/" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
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
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-csv-import-file-preparation.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>How to Prepare a CSV for Salesforce Import</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-csv-import-with-lookups-walkthrough.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Importing a CSV With Lookups in Salesforce: A Six-Step Run-Through</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>