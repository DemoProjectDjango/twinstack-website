---
title: "Importing Into a Salesforce Custom Object Without Record IDs"
author: TwinStack Team
slug: blog-import-csv-salesforce-custom-object
url: /products/smart-lookup-data-loader/blogs/import-csv-salesforce-custom-object.html
order: 50
date: 2026-12-08
description: "Load a CSV into a Salesforce custom object and fill its lookup fields from names, emails or codes, with Smart Lookup Data Loader. Steps, an example and the limits."
metaTitle: "Salesforce Custom Object Import Without IDs | TwinStack"
metaDescription: "Import a CSV into a Salesforce custom object and resolve its lookups by name, email or code instead of record IDs. Steps, an example and the limits."
focusKeyword: "salesforce custom object import"
ogImage: /assets/img/uploads/sldl-blog-import-csv-salesforce-custom-object-thumb.png
ogImageAlt: "Cover: Custom object imports without record IDs, Smart Lookup Data Loader, with a spreadsheet linked to a record."
image: /assets/img/uploads/sldl-blog-import-csv-salesforce-custom-object-thumb.png
tags:
  - Smart Lookup Data Loader
  - custom objects
  - data import
  - CSV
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">custom objects</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">data import</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">CSV</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Importing Into a Salesforce Custom Object Without Record IDs</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">Custom objects are where an org&rsquo;s own processes live: equipment loans, site visits, applications, bookings. Almost all of them point at other records, and that is where imports get slow, because a lookup field normally wants a record ID.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Smart Lookup Data Loader, the free import app we publish at TwinStack Solutions, works with standard and custom objects and resolves related records during the import. Your file can say who or what a row belongs to by name, email or an external code. This post walks through a custom object import from start to finish.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-import-csv-salesforce-custom-object-thumb.png" alt="Cover: Custom object imports without record IDs, Smart Lookup Data Loader, with a spreadsheet linked to a record." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Start from the object&rsquo;s own fields</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Before you build the file, look at the object. The app shows field metadata for the object you choose: API names, data types and relationships. That tells you which columns are lookups, which are dates or numbers, and what each lookup points at.</p>
      <p>You can also download a sample CSV for the object. Starting from it gives you headers the app can map automatically, which removes most header problems before they start.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Let lookups resolve by name, email or code</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Take a custom object called Equipment Loan, with a lookup to the Contact who borrowed the item and a lookup to a custom Equipment object. With a record-ID-based loader, you would first export Contacts and Equipment, then match IDs into your file with a VLOOKUP.</p>
      <p>With Smart Lookup Data Loader, the file keeps the values people actually know: the borrower&rsquo;s email and the asset code on the item. During the import you mark those columns as lookups, and the app finds the matching records.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-import-csv-salesforce-custom-object-1.png" alt="Sample data for an Equipment Loan custom object. The CSV has Borrower email, Asset code and Loan date columns. The import matches the email to the Contact with that email, the asset code to the Equipment record with that code, and writes the loan date as a date field." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Sample data only. The file uses emails and codes; the import finds the related records.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Three checks before you build the file</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">The parent records exist.</strong> A lookup can only point at a record that is already in Salesforce. If the Equipment records are new too, load them first.</li>
      <li><strong class="font-semibold text-slate-950">The value you match on is unique.</strong> If two Contacts share an email, an email lookup cannot tell them apart. Clean up the duplicates, or match on a different column.</li>
      <li><strong class="font-semibold text-slate-950">The data types agree.</strong> Use the field metadata to check that dates, numbers and picklist values in the file suit the fields they go into.</li>
    </ul>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Match on more than one field when you re-run</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Custom object data is often loaded more than once: a monthly file from another system, or corrections after a first pass. The app supports upsert with multi-field matching, so you can tell it which combination of fields identifies an existing row.</p>
      <p>For the loan example, the borrower and the asset together might identify a loan. Matching on both means a second run updates the existing row instead of creating a duplicate that a single field would not have caught.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">The run, step by step</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Choose the custom object as the target.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Upload the CSV. Headers are mapped automatically; check the mapping.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Mark the columns that should resolve as lookups, such as Borrower email and Asset code.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Set the match rule: one field or several.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Preview the result before anything is written.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">6</span>
        <p class="text-lg leading-relaxed text-slate-800">Run the import and review the row-level results.</p>
      </li>
    </ol>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Every row is reported as inserted, upserted or failed, with the row and field that caused a failure. Fix only the rows that failed and run them again.</p>
      <p>The import runs under your own identity, so your object and field permissions apply. If you cannot edit a field on the custom object, the import cannot either. Parsing, matching and inserting all happen inside Salesforce; no external service holds the file.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-import-csv-salesforce-custom-object-2.png" alt="Six steps: choose object, upload CSV with headers mapped automatically, set lookups, set the match rule with one or more fields, preview before anything is written, run and read row-level results." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">From file to records in six steps. The import runs as you, so your permissions apply.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>No delete operations, no scheduled loads and no command-line use. TwinStack describes it as an import tool, not an ETL platform.</li>
      <li>File-size and row limits are not published.</li>
      <li>The AppExchange listing names Sales Cloud as the required product.</li>
      <li>Lookups resolve to records that already exist. Load the parent records first if they are not in Salesforce yet.</li>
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
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-csv-import-with-lookups-walkthrough.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Importing a CSV With Lookups in Salesforce: A Six-Step Run-Through</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-duplicate-records-match-fields.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Why Single-Field Matching Creates Salesforce Duplicates</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>
