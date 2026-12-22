---
title: "Salesforce Import Permissions: What Your User Needs Before a CSV Import"
author: TwinStack Team
slug: blog-salesforce-import-permissions
url: /products/smart-lookup-data-loader/blogs/salesforce-import-permissions.html
order: 50
date: 2026-12-21
description: "Smart Lookup Data Loader runs every import as you. What that means for Create, Edit, field access and lookups, and how to check before you start."
metaTitle: "Salesforce Import Permissions Before a CSV Import"
metaDescription: "Which object, field and lookup permissions a user needs to import a CSV with Smart Lookup Data Loader, the messages you may see, and a quick pre-check."
focusKeyword: "salesforce import permissions"
ogImage: /assets/img/uploads/sldl-blog-salesforce-import-permissions-thumb.png
ogImageAlt: "Cover: What your user needs before a CSV import, Smart Lookup Data Loader, with four ticked chips: Create, Edit, Field access, Read lookups."
image: /assets/img/uploads/sldl-blog-salesforce-import-permissions-thumb.png
tags:
  - Smart Lookup Data Loader
  - permissions
  - data import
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Smart Lookup Data Loader</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">permissions</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">data import</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">field-level security</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Salesforce Import Permissions: What Your User Needs Before a CSV Import</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">An import can stop before a single row is written if the person running it is missing one permission. Smart Lookup Data Loader runs every import as you, so it pays to know what your user needs first.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Smart Lookup Data Loader is the free, native CSV import tool we publish at TwinStack Solutions. It resolves related records during the import, so a file can refer to names, emails or external codes instead of record IDs. Parsing, matching and inserting all happen inside Salesforce, and no external service holds the file.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-permissions-thumb.png" alt="Cover: What your user needs before a CSV import, Smart Lookup Data Loader, with four ticked chips: Create, Edit, Field access, Read lookups." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why the import runs as you</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Imports run under the identity of the user who starts them, so your existing object and field permissions apply exactly as they normally would. An import cannot do anything your user could not do by editing records by hand.</p>
      <p>That is useful when you let someone outside the admin team load data. You control what they can import with the same profiles and permission sets you already use, rather than with a separate set of rules inside the tool.</p>
      <p>It also means two people can run the same file and get different results. A user who cannot see some of the related records, or cannot write one of the fields, will see more failed rows than an admin would. When someone says an import worked for you but not for them, permissions are the first thing to compare.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What you need for each part of an import</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">Inserting new records:</strong> Create permission on the target object.</li>
      <li><strong class="font-semibold text-slate-950">Upserting:</strong> Create for rows that are new, and Edit for rows that match an existing record on the fields you chose as the match rule.</li>
      <li><strong class="font-semibold text-slate-950">Each mapped column:</strong> permission to write that field. The mapping offers the fields of the object that you can write to, so a field hidden from you by field-level security is not there to map.</li>
      <li><strong class="font-semibold text-slate-950">Lookups by name, email or code:</strong> read access to the related records. The search for a match runs as you, so a record you cannot see is not found, even if it exists.</li>
    </ul>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-permissions-1.png" alt="What each part of an import asks of your user: inserting new records needs Create on the target object; upserting matched rows needs Edit on the target object; each mapped column needs permission to write that field; a lookup by name, email or code needs read access to the related records." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Four questions to answer before the first row is read.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Messages you may see</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>If the object permission is missing, the import stops before records are written and says so in plain words, for example:</p>
    </div>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>“You don’t have Create permission on Contact.”</li>
      <li>“You don’t have Edit permission on Contact.”</li>
      <li>“You don’t have permission to write field: …” followed by the field name.</li>
    </ul>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Each message names what is missing. Ask your admin for a permission set that adds that access, then run the import again. When the object permissions are in place, any rows that still fail are listed with row-level errors, per row and field, so you fix only those rows.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">A two-minute pre-check</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Pick the target object and download the <strong class="font-semibold text-slate-950">sample CSV</strong> for it, so your column headers start out matching the object’s fields.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Upload your file and look at the mapping screen. Headers are auto-mapped to matching fields; a column with nowhere to go may be a field you cannot write.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">For each lookup, open one related record by the name, email or code in your file. If you cannot open it, the import will not find it either.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Use <strong class="font-semibold text-slate-950">preview before write</strong> to confirm the mapping and the match rule before anything is committed.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Run the import and read the results: every row is reported as inserted, upserted or failed.</p>
      </li>
    </ol>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> run a five-row test file under the same user who will run the full import. Permission gaps show up in the first five rows just as they would in five thousand.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sldl-blog-salesforce-import-permissions-2.png" alt="Running as you, what it does: applies your object and field permissions, finds lookup matches among records you can see, keeps the file inside Salesforce, reports each row as inserted, upserted or failed. What it does not do: grant or change permissions, write fields your user cannot write, delete records, or run on a schedule or from a command line." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">The tool works within your permissions, never around them.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Smart Lookup Data Loader does not grant, change or bypass permissions. Missing access is fixed in Salesforce by an admin.</li>
      <li>TwinStack Solutions describes it as a data loader, not an ETL platform: no delete operations, no scheduled loads and no command-line use.</li>
      <li>TwinStack Solutions does not publish file-size or row limits.</li>
      <li>Lookups only match records the running user can see, so results can differ between users with different access.</li>
      <li>The listing names Sales Cloud as the required product.</li>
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
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-import-error-reporting.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>How to Read a Failed Salesforce Import</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/smart-lookup-data-loader/blogs/salesforce-import-csv-template.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Salesforce Import CSV Template: Start From the Sample File</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>
