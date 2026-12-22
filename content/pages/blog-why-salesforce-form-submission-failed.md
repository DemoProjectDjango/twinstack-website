---
title: "Why Did a Salesforce Form Submission Fail? Reading the Submissions Log"
author: TwinStack Team
slug: blog-why-salesforce-form-submission-failed
url: /products/smart-forms-surveys/blogs/why-salesforce-form-submission-failed.html
order: 50
date: 2026-12-08
description: "When a public form submission does not turn into a Salesforce record, the submissions log in Smart Forms & Surveys shows what the visitor sent and why it failed. Here is how to read it."
metaTitle: "Why a Salesforce Form Submission Failed | Smart Forms"
metaDescription: "Find out why a public form submission did not create a Salesforce record. Read the submissions log, match the reason and fix the form or the rule."
focusKeyword: "salesforce form submission failed"
ogImage: /assets/img/uploads/sfs-blog-why-salesforce-form-submission-failed-thumb.png
ogImageAlt: "Cover: Why did a form submission fail? Reading the submissions log, Smart Forms & Surveys, with a list of saved and failed submissions."
image: /assets/img/uploads/sfs-blog-why-salesforce-form-submission-failed-thumb.png
tags:
  - submissions log
  - troubleshooting
  - Salesforce forms
  - form builder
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">submissions log</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">troubleshooting</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Salesforce forms</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">form builder</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Why Did a Salesforce Form Submission Fail? Reading the Submissions Log</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">A visitor fills in your form, presses submit and sees a thank-you message. Later, someone asks where the record is. Before you rebuild the form, open the submissions log: it usually tells you exactly what went wrong.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Smart Forms &amp; Surveys, the free form builder we publish at TwinStack Solutions, keeps a log of every submission. For each one it shows what the visitor sent, the record the submission created, and a plain-language reason when it failed. This post explains how to read that log and what to change for the most common reasons.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-why-salesforce-form-submission-failed-thumb.png" alt="Cover: Why did a form submission fail? Reading the submissions log, Smart Forms & Surveys, with a list of saved and failed submissions." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What the visitor&rsquo;s message does and does not tell you</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The message a visitor sees after pressing submit, &ldquo;Success! Submission saved.&rdquo;, means the submission itself was stored. It does not prove that the Salesforce record was created.</p>
      <p>The app stores the submission first and then creates the record in your org. If Salesforce refuses the record, for example because a validation rule rejects it, the submission is still in the log, but no record exists. A submission with an error creates no record.</p>
      <p>So the habit to build is simple: when a record seems to be missing, check the log before anything else.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-why-salesforce-form-submission-failed-1.png" alt="Four steps: the visitor submits, the submission is stored, then either the record is saved and linked, or the submission has an error, no record is created and the log shows a plain-language reason." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Every submission is stored first. The log then shows the record it created, or the reason it failed.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Find the failed submission</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Open the <strong class="font-semibold text-slate-950">Submissions</strong> view in the Smart Forms &amp; Surveys app.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Filter by status: <strong class="font-semibold text-slate-950">Record saved</strong> or <strong class="font-semibold text-slate-950">Has error</strong>. Choose <em>Has error</em>.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Narrow it to the form you are checking, or search for the submission.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Open the submission and read three things: what the visitor sent, the record it created (if any) and the error message.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">For a saved submission, click the record to open it in Salesforce and check the fields look right.</p>
      </li>
    </ol>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The visitor&rsquo;s answers stay in the log either way, so a failed submission is not lost information. You can see what the person tried to send while you fix the cause.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Common reasons, and what to change</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>The reason in the log is written in plain language, and where Salesforce itself refused the record, its own message is stored. These are the ones admins meet most often:</p>
    </div>
    <div class="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200">
      <table class="w-full min-w-[28rem] text-left text-base">
        <thead class="bg-slate-100 text-sm font-semibold text-slate-700">
          <tr>
            <th scope="col" class="px-4 py-3 sm:px-5">Reason in the log</th>
            <th scope="col" class="px-4 py-3 sm:px-5">What to change</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 text-slate-800">
          <tr>
            <td class="px-4 py-3 sm:px-5">Required fields are missing</td>
            <td class="px-4 py-3 sm:px-5">The object needs a field the form does not ask for, or the visitor left it empty. Add the field to the form, then save and generate the form again.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">Invalid selection for a field</td>
            <td class="px-4 py-3 sm:px-5">The answer is no longer one of the picklist values saved with the form, usually because the picklist changed. Open the form in the Form Builder and save it again.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">A validation rule, duplicate rule or flow rejected it</td>
            <td class="px-4 py-3 sm:px-5">Salesforce&rsquo;s message is shown. Change the rule or the flow, or the form&rsquo;s fields, so they agree.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">Updating existing records is not allowed from public forms</td>
            <td class="px-4 py-3 sm:px-5">The request carried a record Id. Public forms only create records, so this is expected for a tampered request and needs no fix on a normal form.</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">The record was saved, but a file could not be attached</td>
            <td class="px-4 py-3 sm:px-5">The record exists. Open it, and ask the visitor to send the file again if you need it.</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> most of these reasons come from a change made outside the form: a new required field, an edited picklist or a new validation rule. When you change the object a form writes to, send one test submission and check the log the same day.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-why-salesforce-form-submission-failed-2.png" alt="A table of common reasons in the log and what to change: required fields are missing, invalid selection for a field, a validation rule rejected it, and updating existing records is not allowed." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Four common reasons in the submissions log and the change each one needs.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">A short routine that keeps forms healthy</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>After you publish a new form, submit it once yourself in a private browser window and check that the log shows <em>Record saved</em> with a linked record.</li>
      <li>After anyone changes the target object (fields, picklists, validation rules, flows), repeat that test for each form that writes to it.</li>
      <li>Once a week, filter the log by <em>Has error</em>. An empty list is the result you want; anything else has a reason next to it.</li>
      <li>Keep the guest user&rsquo;s permissions tight. Public forms are open to anyone with the link, so fix a failure by changing the form or the rule, not by giving the guest user more access.</li>
    </ul>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Public forms create records. They do not update existing records, and a submission that carries a record Id is rejected.</li>
      <li>The log explains why Salesforce refused a record. Changing the rule, the field or the form is still your decision and your change.</li>
      <li>TwinStack Solutions does not publish limits on the number of forms, fields, submissions or conditional rules.</li>
      <li>Smart Forms &amp; Surveys is not a payments, e-signature or HIPAA forms platform.</li>
    </ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Smart Forms &amp; Surveys free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Public web forms and surveys that create Salesforce records. Free, native, no code.</p>
    <div class="mt-8 flex flex-wrap items-center justify-center gap-4">
      <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=852a8a41-e28c-4dac-a90a-9c8a16a1054d" target="_blank" rel="noopener" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
        Get it free on AppExchange
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
      </a>
      <a href="/products/smart-forms-surveys/" class="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl px-6 py-3 text-base font-semibold text-white ring-1 ring-white/30 transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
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
        <a href="/products/smart-forms-surveys/blogs/build-public-salesforce-form.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>How to Build a Public Salesforce Form in Five Steps (No Code)</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/smart-forms-surveys/blogs/secure-public-salesforce-forms.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Public Salesforce Forms Without the Anxiety: Spam, Uploads and Guest Access</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>
