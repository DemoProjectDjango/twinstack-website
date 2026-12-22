---
title: "Reading a Who Sees What Result: A Worked Example"
author: TwinStack Team
slug: blog-reading-a-who-sees-what-result
url: /products/who-sees-what/blogs/reading-a-who-sees-what-result.html
order: 50
date: 2026-12-01
description: "A worked example of a Who Sees What result for one Salesforce user: object, field and record access, and the rule that granted each."
metaTitle: "Reading a Who Sees What Result: Worked Example | TwinStack"
metaDescription: "See how Who Sees What answers why a Salesforce user can see or edit something, using a worked example of object, field and record access."
focusKeyword: "who sees what result"
ogImage: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1789469068/wsw1.1_gvwui4.png"
ogImageAlt: "Who Sees What resolving one Salesforce user effective access into a single screen"
image: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1789469068/wsw1.1_gvwui4.png"
tags:
  - Who Sees What
  - access review
  - permission sets
  - Salesforce security
---

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 md:py-24">
    <a href="/blog.html" class="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-300 transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"><svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5"/><path d="m12 19-7-7 7-7"/></svg> Back to the blog</a>
    <ul class="mt-6 flex flex-wrap gap-2" aria-label="Tags"><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Who Sees What</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">access review</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">permission sets</li><li class="rounded-full bg-white/10 px-3 py-1 text-sm font-medium text-slate-100 ring-1 ring-white/20">Salesforce security</li></ul>
    <h1 class="mt-6 max-w-3xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl md:text-5xl">Reading a Who Sees What Result: A Worked Example</h1>
    <p class="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-300"><span>By TwinStack Team</span><span aria-hidden="true" class="text-slate-500">&middot;</span><time datetime="2026-12-01">{{ page.dateFormatted }}</time></p>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <div class="border-l-4 border-brand pl-5 sm:pl-6"><p class="text-xl leading-relaxed text-slate-800 sm:text-2xl sm:leading-relaxed"><a href="/products/who-sees-what/" class="font-medium underline underline-offset-4">Who Sees What</a> starts with a user, not a permission set. You pick a person, and the result tells you what they can reach and which rule gave it to them.</p></div>
    <p class="mt-8 text-lg leading-relaxed text-slate-700">The example below follows the one on the Who Sees What product page. It is an example, not a real person or org.</p>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">The user in the example</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The user is a Sales User with three permission sets and an EMEA role. Someone has asked why this person can edit opportunities, and why they cannot see the discount.</p></div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What the result shows</h2>
    <div class="mt-8 overflow-x-auto rounded-2xl bg-white ring-1 ring-slate-200"><table class="w-full min-w-[28rem] text-left text-base"><thead class="bg-slate-100 text-sm font-semibold text-slate-700"><tr><th scope="col" class="px-4 py-3 sm:px-5">Question</th><th scope="col" class="px-4 py-3 sm:px-5">Answer in the example</th></tr></thead><tbody class="divide-y divide-slate-200 text-slate-800"><tr><td class="px-4 py-3 sm:px-5">Can they read Opportunities?</td><td class="px-4 py-3 sm:px-5">Yes, through their Profile</td></tr><tr><td class="px-4 py-3 sm:px-5">Can they edit Opportunities?</td><td class="px-4 py-3 sm:px-5">Yes, through the permission set &ldquo;Deal Desk&rdquo;</td></tr><tr><td class="px-4 py-3 sm:px-5">Can they see Opportunity.Amount?</td><td class="px-4 py-3 sm:px-5">Yes, the field is visible</td></tr><tr><td class="px-4 py-3 sm:px-5">Can they see Opportunity.Discount__c?</td><td class="px-4 py-3 sm:px-5">No, the field is hidden</td></tr><tr><td class="px-4 py-3 sm:px-5">Which Opportunity records can they see?</td><td class="px-4 py-3 sm:px-5">142 records, through a sharing rule</td></tr></tbody></table></div><div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>Each answer names the profile, permission set or sharing rule that grants it, so there is no separate cross-referencing step.</p></div>
  </div>
</section>

<section class="border-t border-slate-200 bg-slate-50">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">What you can conclude</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>The edit access comes from Deal Desk, not from the profile, so that is where to look if the access should not exist. The discount field is hidden from this user at field level, and the 142 visible records come through a sharing rule.</p><p>Who Sees What is read-only. It tells you where each grant comes from; any change is made in Setup.</p></div>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">The same question without it</h2>
    <div class="mt-6 space-y-5 text-lg leading-relaxed text-slate-700"><p>TwinStack&rsquo;s own comparison puts the Setup route at 30 minutes or more per user, and Who Sees What at seconds. Those are the company&rsquo;s figures, so test them against your own org. The comparison is in <a class="font-medium text-brand underline underline-offset-4" href="/products/who-sees-what/blogs/salesforce-access-tools-compared.html">Who Sees What vs Setup Screens vs a Spreadsheet Audit</a>.</p></div>
  </div>
</section>

<section class="relative overflow-hidden bg-slate-950">
  <div class="pointer-events-none absolute inset-0 bg-linear-to-br from-brand/25 via-slate-950 to-slate-950"></div>
  <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-brand/20 blur-3xl"></div>
  <div class="relative mx-auto max-w-4xl px-5 py-16 text-center sm:px-8 md:py-24">
    <h2 class="text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">Get Who Sees What free on AppExchange.</h2>
    <p class="mx-auto mt-4 max-w-xl text-lg leading-relaxed text-slate-300">Why can this user see that? Free, native and read-only.</p>
    <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=dc0aa216-dbed-49e5-86e0-542869f8dc26" target="_blank" rel="noopener" class="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 text-base font-semibold text-white shadow-lg shadow-brand/30 transition hover:-translate-y-0.5 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white">Get it free on AppExchange <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a>
  </div>
</section>

<section class="bg-white">
  <div class="mx-auto max-w-3xl px-5 py-14 sm:px-8 md:py-20">
    <h2 class="text-2xl font-semibold tracking-tight text-balance text-slate-950 sm:text-3xl">Related reading</h2>
    <ul class="mt-6 space-y-3">
      <li><a href="/products/who-sees-what/blogs/which-rule-granted-salesforce-access.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>Which Rule Granted Salesforce Access?</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/who-sees-what/blogs/salesforce-object-field-record-access.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>Object, Field and Record Access Explained</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
      <li><a href="/products/who-sees-what/blogs/what-is-who-sees-what.html" class="group flex min-h-11 items-center justify-between gap-4 rounded-2xl p-4 text-lg font-medium text-slate-900 ring-1 ring-slate-200 transition hover:-translate-y-0.5 hover:text-brand hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand sm:p-5"><span>What Is Who Sees What?</span><svg class="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg></a></li>
    </ul>
  </div>
</section>
