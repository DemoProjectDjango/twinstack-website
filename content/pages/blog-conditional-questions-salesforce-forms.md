---
title: "Conditional Questions in Salesforce Forms: Show Fields Only When They Matter"
author: TwinStack Team
slug: blog-conditional-questions-salesforce-forms
url: /products/smart-forms-surveys/blogs/conditional-questions-salesforce-forms.html
order: 50
date: 2026-12-01
description: "Show follow-up questions only to the visitors they apply to, and keep irrelevant answers out of Salesforce. A step-by-step guide to conditional questions in Smart Forms & Surveys."
metaTitle: "Conditional Questions in Salesforce Forms | Smart Forms"
metaDescription: "Show follow-up questions only to the visitors they apply to and keep stray answers out of Salesforce. Set up conditional questions step by step."
focusKeyword: "conditional questions salesforce forms"
ogImage: /assets/img/uploads/sfs-blog-conditional-questions.jpg
ogImageAlt: "A Form Builder rule showing Partner Name only when Lead Source is Partner Referral, next to the visitor's form. Sample data."
image: /assets/img/uploads/sfs-blog-conditional-questions.jpg
tags:
  - conditional questions
  - form design
  - Salesforce forms
  - Form Builder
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
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">conditional questions</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">form design</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Salesforce forms</li>
      <li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Form Builder</li>
    </ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Conditional Questions in Salesforce Forms: Show Fields Only When They Matter</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300">
      <span>By TwinStack Team</span>
      <span aria-hidden="true" class="text-slate-500">&middot;</span>
      <time datetime="2026-12-01">{{ page.dateFormatted }}</time>
    </p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6">
      <p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed">If a question only applies to some visitors, such as &ldquo;Which partner referred you?&rdquo;, it should only appear for them. Everyone else gets a shorter form, and your records stay free of answers nobody meant to give.</p>
    </div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700"><a href="/products/smart-forms-surveys/" class="font-medium underline underline-offset-4">Smart Forms &amp; Surveys</a> does this with conditional questions, set up in the Form Builder without code. The follow-up question stays hidden until a visitor gives the answer that makes it relevant.</p>
  </div>
</section>

<section class="bg-slate-50">
  <div class="mx-auto max-w-4xl px-5 py-12 sm:px-8 md:py-16">
    <figure>
      <img src="/assets/img/uploads/sfs-blog-conditional-questions.jpg" alt="On the left, the Form Builder rule: show Partner Name when the Lead Source answer is Partner Referral. On the right, the visitor's Website Enquiry form with the Partner Name field showing." width="1400" height="635" loading="lazy" class="h-auto w-full max-w-full rounded-2xl bg-white shadow-lg shadow-slate-900/5 ring-1 ring-slate-200">
      <figcaption class="mt-4 text-sm leading-relaxed text-slate-600">The rule in the Form Builder (left) and the form a visitor sees (right). Product screens are recreations with sample data; no real people or records are shown.</figcaption>
    </figure>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Why show fields only when they matter</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Every extra question is one more thing for a visitor to read and fill in, so a shorter form is easier to finish. If a question applies to only some people, ask it only when it applies.</p>
      <p>The same rule protects your data. Hidden questions don&rsquo;t leave stray answers behind, so the records your form creates stay cleaner.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">How a conditional question works</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>A conditional question depends on a <strong class="font-semibold text-slate-950">controlling question</strong>: a picklist or checkbox that is also on the form. You choose which answers make the dependent question appear.</p>
      <p>If the visitor picks a different answer, the question stays hidden and its answer is cleared.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Set it up in five steps</h2>
    <ol class="mt-8 space-y-4">
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">1</span>
        <p class="text-lg leading-relaxed text-slate-800">Make sure the controlling question, a picklist or a checkbox, is on the form.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">2</span>
        <p class="text-lg leading-relaxed text-slate-800">In the Form Builder, click the pencil on the question you want to hide.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">3</span>
        <p class="text-lg leading-relaxed text-slate-800">Turn on <strong class="font-semibold text-slate-950">Only show this field for certain answers</strong>.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">4</span>
        <p class="text-lg leading-relaxed text-slate-800">Step 1: choose the controlling question. Step 2: tap the answers that should show it.</p>
      </li>
      <li class="flex items-start gap-4 rounded-2xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:p-5">
        <span class="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-base font-semibold text-blue-800" aria-hidden="true">5</span>
        <p class="text-lg leading-relaxed text-slate-800">Check the summary and use <strong class="font-semibold text-slate-950">Try it</strong> to test an answer, then click <strong class="font-semibold text-slate-950">Save changes</strong> and <strong class="font-semibold text-slate-950">Save &amp; generate form</strong>.</p>
      </li>
    </ol>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">On the form canvas, the question is tagged with its rule, for example <em>Shown when Lead Source is Partner Referral</em>, so you can see at a glance which questions are conditional.</p>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Four rules worth setting up</h2>
    <div class="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200">
      <table class="w-full min-w-[28rem] text-left text-base">
        <thead class="bg-slate-100 text-sm font-semibold text-slate-700">
          <tr>
            <th scope="col" class="px-4 py-3 sm:px-5">When this answer is chosen</th>
            <th scope="col" class="px-4 py-3 sm:px-5">Show this question</th>
          </tr>
        </thead>
        <tbody class="divide-y divide-slate-200 text-slate-800">
          <tr>
            <td class="px-4 py-3 sm:px-5">Lead Source = Partner Referral</td>
            <td class="px-4 py-3 sm:px-5">Partner name</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">Enquiry type = Support</td>
            <td class="px-4 py-3 sm:px-5">Product or order number</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">Attending in person = checked</td>
            <td class="px-4 py-3 sm:px-5">Dietary or access needs</td>
          </tr>
          <tr>
            <td class="px-4 py-3 sm:px-5">Rating = Poor</td>
            <td class="px-4 py-3 sm:px-5">What could we do better?</td>
          </tr>
        </tbody>
      </table>
    </div>
    <div class="mt-8 rounded-2xl border border-teal-200 bg-teal-50 p-5 sm:p-6">
      <p class="text-lg leading-relaxed text-slate-800"><strong class="font-semibold text-slate-950">Tip:</strong> combine conditional questions with <strong class="font-semibold text-slate-950">Make this field required</strong>. The follow-up is required only for the people who see it, so you always get the detail you need.</p>
    </div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Test it before you share the form</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700">
      <p>Switch to <strong class="font-semibold text-slate-950">Visitor view</strong> in the Form Builder. Required fields are checked, and dependent questions appear when their controlling answer is chosen, exactly as visitors will see them.</p>
      <p>Pick each answer that should reveal a question, then pick one that should not. If the follow-up appears and disappears as expected, the rule is ready to publish.</p>
    </div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Good to know</h2>
    <ul class="mt-6 list-disc space-y-3 pl-6 text-lg leading-relaxed text-slate-700">
      <li>The controlling question has to be a picklist or a checkbox, and it has to be on the same form.</li>
      <li>A hidden question&rsquo;s answer is cleared, so a visitor who changes their mind doesn&rsquo;t leave an old answer behind.</li>
    </ul>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Smart Forms &amp; Surveys free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Public web forms that create Salesforce records. Free, 100% native, no code.</p>
    <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=852a8a41-e28c-4dac-a90a-9c8a16a1054d" target="_blank" rel="noopener" class="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">
      Get it free on AppExchange
      <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
    </a>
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
