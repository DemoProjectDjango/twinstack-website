---
slug: case-studies-brightwater-outfitters-data-migration
url: /case-studies/brightwater-outfitters-data-migration.html
ogImage: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1789991884/SLDL_CS_1.1_ebip9m.png"
order: 50
title: Brightwater Outfitters Data Migration
description: A retail group migrated 94,000 customer records into Salesforce without a single VLOOKUP pass, using external codes to resolve lookups at import time.
metaTitle: Retail Data Migration Without VLOOKUP | TwinStack
metaDescription: "An illustrative retail data migration case study: 94,000 customer records into Salesforce in 9 days, lookups resolved by legacy code instead of VLOOKUP."
focusKeyword: retail data migration
stylesheet: /assets/css/imported/case-studies-brightwater-outfitters-data-migration.css
hideCta: true
scriptRemoved: "#navbar #mobile-menu #mobile-menu-btn #close-menu-btn"
scripts:
  - src: "/assets/js/imported/case-studies-brightwater-outfitters-data-migration/inline-1.js"
    head: true
    module: false
    nomodule: false
    defer: false
    async: false
  - src: "/assets/js/imported/case-studies-brightwater-outfitters-data-migration/ts-analytics.js"
    head: true
    module: false
    nomodule: false
    defer: true
    async: false
  - src: "/assets/js/imported/case-studies-brightwater-outfitters-data-migration/inline-2.js"
    head: false
    module: false
    nomodule: false
    defer: false
    async: false
scriptHtmlClass: scroll-smooth
scriptBodyClass: font-sans antialiased text-slate-800
---

<div class="imported-page imp-scroll-smooth imp-font-sans imp-antialiased imp-text-slate-800">
<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"><symbol id="i-arrow-left" viewBox="0 0 512 512"><path d="M232 96L72 256l160 160 45-45-83-83h254v-64H194l83-83z" /></symbol><symbol id="i-arrow-right" viewBox="0 0 512 512"><path d="M280 96l160 160-160 160-45-45 83-83H64v-64h254l-83-83z" /></symbol><symbol id="i-times" viewBox="0 0 512 512"><path d="M312 256l142 142-56 56-142-142-142 142-56-56 142-142L58 114l56-56 142 142L398 58l56 56z" /></symbol><symbol id="i-bars" viewBox="0 0 512 512"><path d="M48 96h416v56H48zm0 132h416v56H48zm0 132h416v56H48z" /></symbol><symbol id="i-calendar" viewBox="0 0 512 512"><path d="M144 40h48v56h128V40h48v56h64a24 24 0 0124 24v328a24 24 0 01-24 24H80a24 24 0 01-24-24V120a24 24 0 0124-24h64zM104 208v216h304V208z" /></symbol><symbol id="i-user" viewBox="0 0 512 512"><path d="M256 64a96 96 0 110 192 96 96 0 010-192zm0 240c88 0 160 48 160 108v36H96v-36c0-60 72-108 160-108z" /></symbol><symbol id="i-youtube" viewBox="0 0 512 512"><path d="M488 176c-6-34-26-54-60-58C376 112 256 112 256 112s-120 0-172 6c-34 4-54 24-60 58-6 40-6 80-6 80s0 40 6 80c6 34 26 54 60 58 52 6 172 6 172 6s120 0 172-6c34-4 54-24 60-58 6-40 6-80 6-80s0-40-6-80zM208 336V176l144 80z" /></symbol><symbol id="i-linkedin-in" viewBox="0 0 512 512"><path d="M56 168v312h94V168zm47-136a54 54 0 100 108 54 54 0 000-108zm139 136v312h94V318c0-48 24-72 60-72s54 24 54 72v162h94V300c0-90-48-138-118-138-54 0-78 30-92 51v-45z" /></symbol></svg>

    <header class="imp-pt-40 imp-pb-16 imp-bg-slate-900 imp-relative imp-overflow-hidden">
            <div class="imp-absolute imp-inset-0 imp-opacity-20">
                <div class="imp-absolute imp--top-24 imp--left-24 imp-w-96 imp-h-96 imp-bg-brand-500 imp-rounded-full imp-blur-3xl"></div>
                <div class="imp-absolute imp-bottom-0 imp-right-0 imp-w-80 imp-h-80 imp-bg-purple-500 imp-rounded-full imp-blur-3xl"></div>
            </div>
            <div class="imp-max-w-4xl imp-mx-auto imp-px-4 imp-sm:px-6 imp-lg:px-8 imp-relative imp-z-10 imp-text-center">
                <div class="imp-inline-flex imp-items-center imp-gap-2 imp-px-3 imp-py-1 imp-rounded-full imp-bg-brand-900/50 imp-border imp-border-brand-500/30 imp-text-brand-200 imp-text-sm imp-font-semibold imp-mb-6">
                    <span class="imp-w-2 imp-h-2 imp-rounded-full imp-bg-brand-400"></span> Case Study</div>
                <h1 class="imp-text-3xl imp-md:text-5xl imp-font-extrabold imp-text-white imp-mb-6 imp-leading-tight">Brightwater Outfitters: Retail Data Migration Without the VLOOKUP Pass</h1>
                <div class="imp-flex imp-items-center imp-justify-center imp-gap-6 imp-text-slate-400 imp-text-sm">
                    <div><svg class="imp-svgi imp-mr-2" aria-hidden="true"><use href="#i-calendar" /></svg>October 2, 2026</div>
                    <div><svg class="imp-svgi imp-mr-2" aria-hidden="true"><use href="#i-user" /></svg>TwinStack Team</div>
                    <div>4 min read</div>
                </div>
            </div>
        </header>
    <section class="imp-py-20 imp-bg-white imp-relative">
        <div class="imp-max-w-3xl imp-mx-auto imp-px-6">
            <a href="/case-studies.html" class="imp-inline-flex imp-items-center imp-gap-2 imp-text-brand-600 imp-font-semibold imp-mb-8 imp-hover:underline">
                <svg class="imp-svgi" aria-hidden="true"><use href="#i-arrow-left" /></svg> Back to Case Studies
            </a>
            <img src="https://res.cloudinary.com/du42kbmmn/image/upload/w_1200,f_auto,q_auto/v1789991884/SLDL_CS_1.1_ebip9m.png" alt="Brightwater Outfitters: Retail Data Migration Without the VLOOKUP Pass" width="1200" height="675" fetchpriority="high" class="imp-w-full imp-h-64 imp-md:h-96 imp-object-cover imp-rounded-xl imp-shadow-lg imp-mb-10">
            <article>
                <div class="imp-cs-disclaimer"><p><strong>Illustrative example.</strong> Brightwater Outfitters is a composite organisation built from patterns we see repeatedly in retail data migration work. It is not a named customer, and the figures shown are representative of the category rather than measured at one client.</p></div>
                <h2 id="at-a-glance">At a glance</h2>
<div class="imp-article-table-wrap imp-cs-glance"><table>
<tbody>
<tr>
<td>Organisation</td>
<td>Brightwater Outfitters, outdoor equipment retail</td>
</tr>
<tr>
<td>Salesforce footprint</td>
<td>Sales Cloud, 60 users, 4 custom objects</td>
</tr>
<tr>
<td>Volume</td>
<td>94,000 customer records, 210,000 order lines, 3 related objects</td>
</tr>
<tr>
<td>The problem</td>
<td>Every migration pass required exporting parent records to fetch IDs</td>
</tr>
<tr>
<td>Approach</td>
<td>Resolve lookups at import time against legacy customer codes</td>
</tr>
<tr>
<td>Elapsed time</td>
<td>9 working days, down from an estimated 4 weeks</td>
</tr>
<tr>
<td>Outcome</td>
<td>Zero orphaned records, 340 rows flagged for manual review</td>
</tr>
</tbody>
</table></div>
<h2 id="the-situation">The situation</h2>
<p>Brightwater Outfitters had run their customer and order data in a legacy retail platform for eleven years. A move to Salesforce meant bringing across customer records, order history, store locations and a custom loyalty object, with relationships intact across all four.</p>
<p>The data had one useful property. Every customer, order and store carried a code from the legacy system, and those codes had been applied consistently since the platform was installed. What the data did not have, anywhere, was a Salesforce record ID, because nothing in it had ever touched Salesforce.</p>
<h2 id="what-they-tried-first">What they tried first</h2>
<p>The first plan was the conventional one. Load accounts, export them with their new IDs, VLOOKUP those IDs into the contact file, load contacts, export again, and repeat for orders and loyalty records.</p>
<p>Two problems appeared in the first week.</p>
<p>The export and lookup cycle took longer than the loading. Each pass meant a full export of the object just loaded, a merge in a spreadsheet, and a verification step to confirm the merge had not dropped rows. On a file of 94,000 records that verification was itself a half-day job.</p>
<p>More seriously, the passes did not stay in sync. Test loads were being re-run as mapping issues were found, which invalidated the exported ID files from the previous pass. The team found orders attached to accounts that had been deleted and reloaded between the export and the import.</p>
<blockquote>
<p>“We were spending more time proving the spreadsheet was still correct than actually loading anything. Every re-run meant redoing the lookup files from scratch.”</p>
<p>Data migration lead, retail group</p>
</blockquote>
<figure><img alt="Brightwater Outfitters at a glance: scope, approach and results" decoding="async" height="562" loading="lazy" src="https://res.cloudinary.com/du42kbmmn/image/upload/w_1000,f_auto,q_auto/v1789991893/SLDL_cs_1.2_psvy4q.png" width="1000" /><figcaption>Brightwater Outfitters at a glance: scope, approach and results.</figcaption></figure>
<h2 id="the-approach">The approach</h2>
<p>The team changed the model rather than the tooling around it. Instead of converting legacy codes to Salesforce IDs before each load, they configured the import to resolve the relationship at load time against the legacy code.</p>
<p>Three changes made this work:</p>
<p><strong>A dedicated External ID field on every object.</strong> Each object got a custom field holding the legacy system’s code, marked as External ID and unique. This became the single identifier the entire migration ran on.</p>
<p><strong>Multi-field match rules where codes were not unique.</strong> Store locations shared codes across two acquired brands. Matching on code plus region resolved that without manual intervention.</p>
<p><strong>Row-level validation on a sample before each full pass.</strong> Every object was loaded with 200 rows first and reconciled against the source before the full file ran.</p>
<h2 id="what-changed">What changed</h2>
<p>The export and VLOOKUP step disappeared entirely. Because relationships resolved against live data at load time rather than against an export, re-running a test load no longer invalidated anything downstream. The team could reload accounts, then reload contacts, and the relationships were correct both times.</p>
<p>That removed the constraint that had been shaping the whole project plan. Instead of sequencing carefully to avoid re-runs, the team re-ran freely.</p>
<h2 id="results">Results</h2>
<p><strong>Nine working days end to end,</strong> against an original estimate of four weeks. Most of the saving came from removing the reconciliation work between passes rather than from the loads themselves running faster.</p>
<p><strong>Zero orphaned records.</strong> Every order attached to a customer, and every loyalty record attached to an order.</p>
<p><strong>340 rows flagged rather than failed.</strong> These were legitimately ambiguous, mostly customers appearing under two codes after a brand acquisition. They were routed to a manual review queue instead of being silently attached to whichever record matched first.</p>
<p><strong>The legacy codes stayed.</strong> Because the External ID fields were populated during migration rather than discarded after it, the retail team can still trace any Salesforce record back to its origin in the old platform.</p>
<h2 id="what-they-would-do-differently">What they would do differently</h2>
<p>The team ran their first sample from the top of each file. Those rows turned out to be the cleanest part of the data, so the sample passed and the full load then surfaced formatting problems that a middle-of-file sample would have caught on day one.</p>
<p>They also underestimated reconciliation. Loading took less time than expected and verifying took more.</p>
                <div class="imp-bg-brand-50 imp-border imp-border-brand-200 imp-rounded-xl imp-p-6 imp-mt-12">
                    <div class="imp-flex imp-items-center imp-gap-3 imp-mb-4">
                        <img src="https://res.cloudinary.com/du42kbmmn/image/upload/w_128,f_auto,q_auto/v1788420787/Untitled_design_20_daquoh.png" alt="Smart Lookup Data Loader app logo" width="48" height="48" loading="lazy" class="imp-h-12 imp-w-12 imp-rounded-lg imp-object-cover">
                        <p class="imp-font-bold imp-text-brand-900 imp-mb-0">Import by name, email or code. Skip the VLOOKUP.</p>
                    </div>
                    <p class="imp-text-brand-800 imp-mb-4">Smart Lookup Data Loader is a free, 100% native Salesforce app by TwinStack. Lookups resolve as records land, upserts match on several fields, and every failed row tells you why.</p>
                    <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=f020d7cb-6467-4dcc-adda-c1ce6c620257" target="_blank" rel="noopener" class="imp-inline-block imp-px-6 imp-py-3 imp-bg-brand-600 imp-text-white imp-font-semibold imp-rounded-lg imp-hover:bg-brand-700 imp-transition">Get It Now, Free</a>
                </div>
                <div class="imp-ts-keep"><h2>Keep reading</h2><ul><li><a href="/import-contacts-existing-salesforce-accounts.html#practice">Match contacts to accounts with the Contact import checklist</a></li><li><a href="/services/salesforce-data-migration.html">Salesforce data migration</a></li><li><a href="/products/smart-lookup-data-loader/">Smart Lookup Data Loader: features and how it works</a></li><li><a href="/products/smart-lookup-data-loader/blogs/what-is-smart-lookup-data-loader.html">What Is Smart Lookup Data Loader?</a></li><li><a href="/case-studies.html">More case studies</a></li></ul></div>
            </article>
            <div class="imp-mt-16 imp-pt-8 imp-border-t imp-border-slate-200">
                <a href="/case-studies.html" class="imp-inline-flex imp-items-center imp-gap-2 imp-text-brand-600 imp-font-bold imp-hover:underline">
                    <svg class="imp-svgi" aria-hidden="true"><use href="#i-arrow-left" /></svg> Return to All Case Studies
                </a>
            </div>
        </div>
    </section>

</div>

<script type="application/ld+json" id="ts-schema">{"@context":"https://schema.org","@graph":[{"@type":"Article","headline":"Brightwater Outfitters: Retail Data Migration Without the VLOOKUP Pass","description":"A retail group migrated 94,000 customer records into Salesforce without a single VLOOKUP pass, using external codes to resolve lookups at import time.","image":"https://res.cloudinary.com/du42kbmmn/image/upload/w_1200,f_auto,q_auto/v1789991884/SLDL_CS_1.1_ebip9m.png","datePublished":"2026-10-02","dateModified":"2026-10-02","wordCount":736,"keywords":"salesforce data migration case study, csv import salesforce retail, salesforce customer data migration, external id import salesforce","author":{"@type":"Organization","@id":"https://twinstack.net/#organization","name":"TwinStack Solutions"},"publisher":{"@id":"https://twinstack.net/#organization"},"mainEntityOfPage":{"@type":"WebPage","@id":"https://twinstack.net/case-studies/brightwater-outfitters-data-migration"},"about":{"@type":"SoftwareApplication","name":"Smart Lookup Data Loader","applicationCategory":"BusinessApplication","operatingSystem":"Salesforce","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"url":"https://appexchange.salesforce.com/appxListingDetail?listingId=f020d7cb-6467-4dcc-adda-c1ce6c620257"},"inLanguage":"en"},{"@type":"SoftwareApplication","name":"Smart Lookup Data Loader","applicationCategory":"BusinessApplication","operatingSystem":"Salesforce","url":"https://appexchange.salesforce.com/appxListingDetail?listingId=f020d7cb-6467-4dcc-adda-c1ce6c620257","offers":{"@type":"Offer","price":"0","priceCurrency":"USD"},"author":{"@type":"Organization","@id":"https://twinstack.net/#organization","name":"TwinStack Solutions"}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://twinstack.net/"},{"@type":"ListItem","position":2,"name":"Case Studies","item":"https://twinstack.net/case-studies"},{"@type":"ListItem","position":3,"name":"Brightwater Outfitters: Retail Data Migration, No VLOOKUP","item":"https://twinstack.net/case-studies/brightwater-outfitters-data-migration"}]}]}</script>
