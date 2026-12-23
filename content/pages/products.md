---
slug: products
url: /products.html
ogImage: "https://res.cloudinary.com/du42kbmmn/image/upload/c_pad,w_1200,h_630,b_auto,f_jpg,q_auto/v1788419416/Who_Sees_What_vy8udv.png"
layout: page
order: 50
title: Free Salesforce Apps on AppExchange
description: Free, 100% native Salesforce apps from TwinStack: Smart Forms & Surveys, Google Form Auto Sync, Smart Lookup Data Loader and Who Sees What.
metaTitle: Free Salesforce Apps on the AppExchange | TwinStack
metaDescription: Explore four free TwinStack apps for Salesforce forms, Google Forms sync, CSV imports and access reviews. Try a sample scenario before installing.
focusKeyword: free Salesforce apps
stylesheet: /assets/css/imported/products.css
hideCta: true
scriptRemoved: "#navbar #mobile-menu #mobile-menu-btn #close-menu-btn"
scripts:
  - src: "/assets/js/imported/products/inline-1.js"
    head: true
    module: false
    nomodule: false
    defer: false
    async: false
  - src: "/assets/js/imported/products/ts-analytics.js"
    head: true
    module: false
    nomodule: false
    defer: true
    async: false
  - src: "/assets/js/imported/products/inline-2.js"
    head: false
    module: false
    nomodule: false
    defer: false
    async: false
scriptHtmlClass: scroll-smooth
scriptBodyClass: font-sans antialiased text-slate-800
---

<style>
#main .imp-ts-grid4 .imp-ts-kicker { color:#54657b; }
#main .imp-ts-grid4 .app-example { display:block; margin-top:1rem; line-height:1.5; color:#005dbb; text-decoration:underline; text-underline-offset:.19em; font-weight:550; }
#main .imp-ts-grid4 .app-example:hover { color:#003c7b; }
#main .imp-ts-grid4 a:focus-visible { outline:2px solid #005dbb; outline-offset:3px; }
#main .imp-ts-grid4>article>.imp-p-6>h3 { white-space:normal; }
#main .imp-ts-grid4>article { border-radius:1.4rem; }
</style>
<div class="imported-page imp-scroll-smooth imp-font-sans imp-antialiased imp-text-slate-800">
<svg xmlns="http://www.w3.org/2000/svg" style="display:none" aria-hidden="true"><symbol id="i-arrow-right" viewBox="0 0 512 512"><path d="M280 96l160 160-160 160-45-45 83-83H64v-64h254l-83-83z" /></symbol><symbol id="i-times" viewBox="0 0 512 512"><path d="M312 256l142 142-56 56-142-142-142 142-56-56 142-142L58 114l56-56 142 142L398 58l56 56z" /></symbol><symbol id="i-bars" viewBox="0 0 512 512"><path d="M48 96h416v56H48zm0 132h416v56H48zm0 132h416v56H48z" /></symbol><symbol id="i-youtube" viewBox="0 0 512 512"><path d="M488 176c-6-34-26-54-60-58C376 112 256 112 256 112s-120 0-172 6c-34 4-54 24-60 58-6 40-6 80-6 80s0 40 6 80c6 34 26 54 60 58 52 6 172 6 172 6s120 0 172-6c34-4 54-24 60-58 6-40 6-80 6-80s0-40-6-80zM208 336V176l144 80z" /></symbol><symbol id="i-linkedin-in" viewBox="0 0 512 512"><path d="M56 168v312h94V168zm47-136a54 54 0 100 108 54 54 0 000-108zm139 136v312h94V318c0-48 24-72 60-72s54 24 54 72v162h94V300c0-90-48-138-118-138-54 0-78 30-92 51v-45z" /></symbol></svg>

    <main>
        <header class="imp-pt-40 imp-pb-20 imp-bg-slate-900 imp-relative imp-overflow-hidden">
            <div class="imp-absolute imp-inset-0 imp-opacity-20">
                <div class="imp-absolute imp--top-24 imp--left-24 imp-w-96 imp-h-96 imp-bg-brand-500 imp-rounded-full imp-blur-3xl imp-animate-pulse"></div>
                <div class="imp-absolute imp-bottom-0 imp-right-0 imp-w-80 imp-h-80 imp-bg-purple-500 imp-rounded-full imp-blur-3xl"></div>
            </div>
            <div class="imp-max-w-7xl imp-mx-auto imp-px-4 imp-sm:px-6 imp-lg:px-8 imp-relative imp-z-10 imp-text-center">
                <span class="imp-inline-block imp-px-4 imp-py-1.5 imp-rounded-full imp-bg-brand-900/50 imp-border imp-border-brand-500/30 imp-text-brand-100 imp-text-sm imp-font-semibold imp-mb-6">TwinStack Products</span>
                <h1 class="imp-text-4xl imp-md:text-6xl imp-font-extrabold imp-text-white imp-mb-6">Free Salesforce apps on AppExchange</h1>
                <p class="imp-text-lg imp-text-slate-300 imp-max-w-2xl imp-mx-auto imp-leading-relaxed">Collect responses, import related records and check user access. Explore four apps from TwinStack Solutions and try an example for each.</p>
            </div>
        </header>
        <section class="imp-py-24 imp-bg-slate-50 imp-relative">
            <div class="imp-max-w-7xl imp-mx-auto imp-px-4 imp-sm:px-6 imp-lg:px-8">
                <div class="imp-ts-sec-head" id="products">
                    <span class="imp-ts-kicker">AppExchange Products</span>
                    <h2>Which app fits your task?</h2>
                    <p>Each example uses fictional records. You can try it here without connecting your Salesforce org.</p>
                </div>
                <div class="imp-grid imp-grid-cols-1 imp-md:grid-cols-2 imp-gap-8 imp-ts-grid4">
                    {{# each data.company.showcase.apps }}
                    <article class="imp-blog-card imp-bg-white imp-rounded-xl imp-border imp-border-slate-100 imp-overflow-hidden imp-flex imp-flex-col">
                        <div class="imp-h-56 imp-overflow-hidden imp-relative imp-ts-logo-thumb">
                            <img src="{{ logo }}" alt="" width="128" height="128" loading="lazy">
                        </div>
                        <div class="imp-p-6">
                            <span class="imp-ts-kicker">{{ category }}</span>
                            <h3 class="imp-font-bold imp-text-slate-900 imp-leading-tight"><a href="{{ url }}">{{ name }}</a></h3>
                            <p class="imp-text-sm imp-leading-relaxed" style="color:#42536a">{{ summary }}
                                <a class="app-example" href="{{ example }}">{{ exampleLabel }}&nbsp;<span aria-hidden="true">→</span></a>
                            </p>
                            <div class="imp-ts-card-actions">
                                <a href="{{ url }}" class="imp-text-brand-600 imp-font-semibold imp-text-sm" aria-label="Explore {{ name }}">Explore app</a>
                                <a href="{{ listing }}" target="_blank" rel="noopener" class="imp-ts-mini-app" aria-label="Get {{ name }} on AppExchange">Get app</a>
                            </div>
                        </div>
                    </article>
                    {{/ each }}
                </div>
            </div>
        </section>
        <section class="imp-ts-cta">
            <h2>Need more than an app?</h2>
            <p>Our apps solve one job each. For implementations, migrations and custom builds, see our <a href="/services.html" style="color:inherit;text-decoration:underline;font-weight:700">Salesforce services</a> or talk to us.</p>
            <a href="/contact.html" class="imp-ts-cta-btn">Talk to Us <svg class="imp-svgi imp-text-xs" aria-hidden="true"><use href="#i-arrow-right" /></svg></a>
        </section>
    </main>

</div>

<script type="application/ld+json" id="ts-schema">{"@context":"https://schema.org","@graph":[{"@type":"CollectionPage","@id":"https://twinstack.net/products","name":"Free Salesforce apps on AppExchange","url":"https://twinstack.net/products","description":"Free, 100% native Salesforce apps from TwinStack: Smart Forms & Surveys, Google Form Auto Sync, Smart Lookup Data Loader and Who Sees What.","isPartOf":{"@id":"https://twinstack.net/#website"},"publisher":{"@id":"https://twinstack.net/#organization"},"mainEntity":{"@type":"ItemList","itemListElement":[{"@type":"ListItem","position":1,"url":"https://twinstack.net/products/smart-forms-surveys/","name":"Smart Forms & Surveys"},{"@type":"ListItem","position":2,"url":"https://twinstack.net/products/google-form-auto-sync/","name":"Google Form Auto Sync"},{"@type":"ListItem","position":3,"url":"https://twinstack.net/products/smart-lookup-data-loader/","name":"Smart Lookup Data Loader"},{"@type":"ListItem","position":4,"url":"https://twinstack.net/products/who-sees-what/","name":"Who Sees What"}]}},{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Home","item":"https://twinstack.net/"},{"@type":"ListItem","position":2,"name":"Products","item":"https://twinstack.net/products"}]}]}</script>
