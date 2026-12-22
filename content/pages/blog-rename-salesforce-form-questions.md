---
title: "Rename Salesforce Form Questions and Set Required Fields Per Form"
author: TwinStack Team
slug: blog-rename-salesforce-form-questions
url: /products/smart-forms-surveys/blogs/rename-salesforce-form-questions.html
order: 50
date: 2026-12-14
description: "Smart Forms & Surveys lets you change a question’s wording, add placeholder text and make a field required on one form only, while the field on your Salesforce object stays unchanged."
metaTitle: "Rename Salesforce Form Questions Per Form | Smart Forms"
metaDescription: "Rename Salesforce form questions, add placeholder text and make a field required on one form only, while the field on your object stays unchanged."
focusKeyword: "rename salesforce form questions"
ogImage: /assets/img/uploads/sfs-blog-rename-salesforce-form-questions-thumb.png
ogImageAlt: "Cover: Rename form questions, one form at a time, Smart Forms & Surveys, with one field feeding two forms that word it differently."
image: /assets/img/uploads/sfs-blog-rename-salesforce-form-questions-thumb.png
tags:
  - Smart Forms & Surveys
  - form builder
  - question wording
  - required fields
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Smart Forms &amp; Surveys</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">form builder</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">question wording</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">required fields</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Rename Salesforce Form Questions and Set Required Fields Per Form</h1>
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
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">A field label that makes sense inside Salesforce is not always the question a visitor should read. With Smart Forms &amp; Surveys you can rename Salesforce form questions on the form itself and leave the field alone.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">Smart Forms &amp; Surveys is the free, native form builder we publish at TwinStack Solutions. Each form is built from the fields of one Salesforce object, and each response creates a record on that object. This post shows how to change a question’s wording, add placeholder text and make a field required on one form only, and when each is worth doing.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-rename-salesforce-form-questions-thumb.png" alt="Cover: Rename form questions, one form at a time, Smart Forms &amp; Surveys, with one field feeding two forms that word it differently." width="1200" height="630" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why the field label is rarely the right question</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Field labels are written for the people who work in Salesforce every day. <em>Phone</em>, <em>Lead Source</em> or a custom field called <em>Programme Interest</em> are clear on a record page. On a public form, a visitor needs a question they can answer without knowing your data model.</p>
      <p>The same object also tends to serve more than one form. Contacts can come from a volunteer sign-up and from an event registration. Cases can come from a support request and a feedback form. Each form needs its own words, and sometimes its own idea of what is required.</p>
      <p>Changing the label in Setup would change it for every user, page layout and report. Per-form wording avoids that: you change the question on one form, and the field on your object stays unchanged.</p>
    </div>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-rename-salesforce-form-questions-1.png" alt="One Phone field on the object feeds two forms: on the volunteer form it reads Best number to reach you and is required; on the event form it reads Phone, optional. The field on the object stays unchanged." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">One field, two forms: each form has its own wording and its own required setting.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What you can change on one form</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li><strong class="font-semibold text-slate-950">Question wording.</strong> Replace the field label with the question you want visitors to read.</li>
      <li><strong class="font-semibold text-slate-950">Placeholder text.</strong> Add a short hint inside the box, such as an example of the format you expect.</li>
      <li><strong class="font-semibold text-slate-950">Required on this form only.</strong> Make an optional field required for one form, without changing the field for anyone else.</li>
      <li><strong class="font-semibold text-slate-950">When a question shows.</strong> A question can appear only for certain answers to another question. Our post on <a href="/products/smart-forms-surveys/blogs/conditional-questions-salesforce-forms.html" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">conditional questions</a> covers that in detail.</li>
    </ul>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Fields that Salesforce needs to save the record are added to the form for you and marked with a red asterisk. One question maps to one field of the form’s object, and a field can be used once on a form. If two groups of visitors need different questions, give each question its own field, for example on a custom object.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">How to change a question, step by step</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Open the <strong class="font-semibold text-slate-950">Form Builder</strong>. For an existing form, choose <em>Edit a saved form</em>, pick the form, then <em>Edit in Form Builder</em>.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">Tick the field if it is not on the form yet. Fields come straight from the object you chose.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Select the pencil next to the question to open its drawer.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Change the label, add placeholder text and switch <em>Required</em> on or off. Choose <strong class="font-semibold text-slate-950">Apply changes</strong>. This confirms the edit in the builder only.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Switch to <strong class="font-semibold text-slate-950">Visitor view</strong> and try the form. Required fields are checked and dependent questions appear live, as a visitor would see them.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">6</span>
        <p class="text-lg leading-relaxed text-slate-800">Choose <strong class="font-semibold text-slate-950">Save &amp; generate form</strong>. Saving publishes the form and raises its version by one. Visitors see the new wording only after you save.</p>
      </li>
    </ol>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-rename-salesforce-form-questions-2.png" alt="Four steps in the Form Builder: open the question with the pencil, change the label, placeholder and required setting, try it in Visitor view, then Save &amp; generate form, which publishes a new version." width="1200" height="675" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">Nothing reaches visitors until you save, and every save creates a new version of the form.</figcaption>
    </figure>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Wording habits that keep data clean</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Write the question the visitor is answering, not the name of the field. <em>What is the best number to reach you on?</em> gets better answers than <em>Phone</em>.</li>
      <li>Use placeholder text for examples of format, such as a date or a reference number. Keep anything the visitor must read in the question itself.</li>
      <li>Make a field required only when you will use the answer. Every extra required question is one more reason to leave the form.</li>
      <li>After you change a required setting, send one test submission and check the submissions log. Our post on <a href="/products/smart-forms-surveys/blogs/why-salesforce-form-submission-failed.html" class="font-medium text-brand underline underline-offset-4 hover:text-slate-950">reading the submissions log</a> explains what each result means.</li>
    </ul>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> keep a short note of the wording you use on each form for shared fields. When someone asks why two forms ask for the same thing in different words, the answer is already written down.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Limits</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>Wording, placeholder text and the required setting apply to one form. They do not change the field on your object.</li>
      <li>Making a question optional on a form does not switch off validation rules on the object. If a submission breaks one, no record is created and the submissions log shows the reason.</li>
      <li>Each field can be used once on a form.</li>
      <li>Each response creates a record on the form’s object. TwinStack Solutions does not publish limits on the number of forms, fields, submissions or conditional rules.</li>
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
        <a href="/products/smart-forms-surveys/blogs/conditional-questions-salesforce-forms.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>Conditional Questions in Salesforce Forms: Show Fields Only When They Matter</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
      <li>
        <a href="/products/smart-forms-surveys/blogs/build-public-salesforce-form.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5">
          <span>How to Build a Public Salesforce Form in Five Steps (No Code)</span>
          <svg class="h-5 w-5 shrink-0 transition group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
        </a>
      </li>
    </ul>
  </div>
</section>