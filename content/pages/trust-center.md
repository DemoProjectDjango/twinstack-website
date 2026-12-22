---
title: Trust Center
slug: trust-center
url: /trust-center.html
order: 50
description: "How TwinStack's native Salesforce apps protect your data: security review, in-org processing, no TwinStack servers in the path and how to report an issue."
metaTitle: "Trust Center: Salesforce App Data Security | TwinStack"
metaDescription: Learn how TwinStack's native Salesforce apps handle your data, including Salesforce app security review, in-org processing and how to report issues.
focusKeyword: Salesforce app security
stylesheet: /assets/css/imported/trust-center.css
hideCta: true
scriptRemoved: "#navbar #mobile-menu #mobile-menu-btn #close-menu-btn"
scripts:
  - src: "/assets/js/imported/trust-center/inline-1.js"
    head: true
    module: false
    nomodule: false
    defer: false
    async: false
  - src: "/assets/js/imported/trust-center/ts-analytics.js"
    head: true
    module: false
    nomodule: false
    defer: true
    async: false
  - src: "/assets/js/imported/trust-center/inline-2.js"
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
            <div class="imp-inline-flex imp-items-center imp-gap-2 imp-px-3 imp-py-1 imp-rounded-full imp-bg-brand-900/50 imp-border imp-border-brand-500/30 imp-text-brand-200 imp-text-sm imp-font-semibold imp-mb-6"><span class="imp-w-2 imp-h-2 imp-rounded-full imp-bg-brand-400"></span> Trust Center</div>
            <h1 class="imp-text-3xl imp-md:text-5xl imp-font-extrabold imp-text-white imp-mb-6 imp-leading-tight">Trust Center</h1>
            <p class="imp-text-lg imp-text-slate-300 imp-max-w-2xl imp-mx-auto imp-leading-relaxed">How our apps handle your data, the security practices we follow, and how to reach us about security.</p>
            <p class="imp-lg-meta" style="margin-top:1rem">Last updated: 12 October 2026</p><br><a class="imp-lg-lang" href="/trust-center-jp.html" hreflang="ja" lang="ja">日本語</a>
        </div>
    </header>
    <section class="imp-bg-white imp-relative"><div class="imp-lg-wrap"><article>
<p class="imp-text-xl imp-text-slate-600 imp-font-medium imp-mb-8">TwinStack Solutions builds AppExchange apps that run inside your own Salesforce org. This page explains how our apps handle your data, the security practices we follow, and how to reach us about security.</p>
<nav class="imp-lg-toc" aria-label="On this page"><b>On this page</b><ol><li><a href="#commitments">Our commitments</a></li><li><a href="#apps">How each app handles data</a></li><li><a href="#practices">Security practices</a></li><li><a href="#shared">Shared responsibility</a></li><li><a href="#receive">What we do receive</a></li><li><a href="#website">Our website</a></li><li><a href="#report">Reporting a security issue</a></li><li><a href="#documents">Related documents</a></li><li><a href="#contact">Contact</a></li></ol></nav>
<h2 id="commitments">Our commitments</h2>
<div class="imp-lg-grid"><div class="imp-lg-card"><b>Reviewed by Salesforce.</b><span>Every app we publish on AppExchange has passed Salesforce's security review.</span></div><div class="imp-lg-card"><b>Runs in your org.</b><span>Our apps are native, built with Apex and Lightning Web Components, and run inside your Salesforce org.</span></div><div class="imp-lg-card"><b>No TwinStack servers in the path.</b><span>Your data is never routed through or stored on TwinStack systems.</span></div><div class="imp-lg-card"><b>We don't access your data.</b><span>We can't see your Salesforce records, form responses or credentials.</span></div></div>
<h2 id="apps">How each app handles data</h2>
<div class="imp-article-table-wrap"><table><thead><tr><th>App</th><th>Where it runs</th><th>External connections</th><th>Data TwinStack receives</th></tr></thead><tbody><tr><td><a href="/products/google-form-auto-sync/">Google Form Auto Sync</a></td><td>Your Salesforce org, plus a script inside your own Google Form</td><td>Your Google Form sends responses directly to your org</td><td>None</td></tr><tr><td><a href="/products/who-sees-what/">Who Sees What</a></td><td>Your Salesforce org (read-only)</td><td>None</td><td>None</td></tr><tr><td><a href="/products/smart-forms-surveys/">Smart Forms &amp; Surveys</a></td><td>Your Salesforce org, plus a public Salesforce Site you control</td><td>None. Visitors submit through your own Salesforce Site</td><td>None</td></tr></tbody></table></div><p><a href="/products/smart-lookup-data-loader/">Smart Lookup Data Loader</a> also runs inside your Salesforce org, and TwinStack receives none of its data.</p><p>"Data TwinStack receives" refers to your Salesforce records and app data. Salesforce shares standard installation information with all AppExchange partners. See <a href="#receive">What we do receive</a> below.</p>
<h2 id="practices">Security practices</h2>
<ul><li><strong>Salesforce security review:</strong> each app passes Salesforce's review before it is listed on AppExchange. You can see the status on each listing's Security tab.</li><li><strong>Salesforce permissions respected:</strong> our apps enforce field-level security and object permissions, so users only see and change what Salesforce allows them to.</li><li><strong>Least privilege:</strong> apps ship with permission sets that grant only what's needed. Your admins decide who gets them.</li><li><strong>Secure authentication:</strong> Google Form Auto Sync uses Salesforce's OAuth 2.0 Client Credentials flow through an External Client App, with a dedicated user you choose. No passwords are stored.</li><li><strong>Managed packages:</strong> apps are delivered as Salesforce managed packages, so updates and security fixes reach you through Salesforce's standard upgrade process.</li></ul>
<h2 id="shared">Shared responsibility</h2>
<p>Because our apps run in your org, some controls are yours:</p><ul><li>Decide which users get each app's permission sets.</li><li>For Google Form Auto Sync, limit edit access to connected Google Forms. The connection's Consumer Key and Secret are stored in the form's script properties, so form editors can see them.</li><li>Choose and manage the integration user that creates records.</li><li>Keep your org's sharing rules and field-level security set the way you need them.</li></ul>
<h2 id="receive">What we do receive</h2>
<p>When you install one of our apps, Salesforce shares standard installation information with us: your org ID, Salesforce edition, package version, and the installing user's name, email and company. We use it to provide support and send important updates. Read our <a href="/privacy-policy.html">Privacy Policy</a> for details.</p>
<h2 id="website">Our website</h2>
<p>Our website is served over HTTPS through Cloudflare. Enquiries from our contact forms and the <a href="/cost-estimator.html">Salesforce Cost Estimator</a> are stored in our own Salesforce org. The website assistant chat sends your messages through our Cloudflare Worker to Anthropic's API to generate a reply, and we do not store chat conversations. Images are delivered by Cloudinary. We measure website visits with Cloudflare Web Analytics and Google Analytics, and Google Analytics cookies are only set if you accept them in our cookie banner. Our apps do not send your data to any of these providers.</p>
<h2 id="report">Reporting a security issue</h2>
<p>If you think you've found a security vulnerability in one of our apps, email <a href="mailto:info@twinstack.net?subject=Security">info@twinstack.net</a> with the subject line "Security". Please include the app name, version and steps to reproduce. We acknowledge reports within 2 business days and keep you updated until the issue is resolved. Please don't share details publicly until we've fixed it.</p>
<h2 id="documents">Related documents</h2>
<ul><li><a href="/privacy-policy.html">Privacy Policy</a></li><li>Terms &amp; Conditions: on each AppExchange listing's Support tab</li><li>Security review status: on each AppExchange listing's Security tab, for example <a href="https://appexchange.salesforce.com/appxListingDetail?listingId=b493b297-f6c4-41ad-b1b3-6ca48a2585bb&amp;tab=y" target="_blank" rel="noopener">Google Form Auto Sync</a></li><li><a href="/trust-center-jp.html" hreflang="ja" lang="ja">トラストセンター（日本語）</a></li></ul>
<div class="imp-lg-cta"><h2 id="contact">Contact</h2><p>Questions about security or privacy? Email info@twinstack.net. We respond within 2 business days.</p><a class="imp-b imp-b1" href="mailto:info@twinstack.net">Email info@twinstack.net</a><a class="imp-b imp-b2" href="/privacy-policy.html">Read the Privacy Policy</a></div>
</article></div></section>

</div>

<script type="application/ld+json" id="ts-schema">{"@context":"https://schema.org","@graph":[{"@type":"WebPage","@id":"https://twinstack.net/trust-center","url":"https://twinstack.net/trust-center","name":"Trust Center","description":"How TwinStack's native Salesforce apps protect your data: security review, in-org processing, no TwinStack servers in the path and how to report an issue.","inLanguage":"en","isPartOf":{"@id":"https://twinstack.net/#website"},"about":{"@id":"https://twinstack.net/#organization"},"publisher":{"@id":"https://twinstack.net/#organization"},"dateModified":"2026-10-12"},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://twinstack.net/"},{"@type":"ListItem","position":2,"name":"Trust Center","item":"https://twinstack.net/trust-center"}]}]}</script>
