---
title: Salesforce volunteer sign-up form
url: /salesforce-volunteer-signup-form.html
order: 60
description: Compare two ways to collect volunteer applications in Salesforce. Work through repeat sign-ups, shared emails and new volunteers using sample records.
metaTitle: Salesforce volunteer sign-up form and matching | TwinStack
focusKeyword: Salesforce volunteer sign-up form
parentLabel: Salesforce for nonprofits
parentUrl: /services/salesforce-nonprofit.html
stylesheet: /assets/css/solution-guide.css
---

<article class="guide volunteer">
  <div class="intro">
    <div class="wrap">
      <div>
        <p class="eyebrow"><a href="{{ page.parentUrl }}">{{ page.parentLabel }}</a> / Volunteer intake</p>
        <h1>Build a Salesforce volunteer sign-up form</h1>
        <p class="lead">A returning volunteer wants a second shift. A family shares one email address. Save each application first, then decide which person it belongs to. That keeps the shift request intact while your team checks for duplicates.</p>
        <a class="action" href="#choose">Choose a form <span aria-hidden="true">↓</span></a>
        <p><a href="#practice">Jump to the volunteer form checklist</a></p>
      </div>
      <section class="sample" aria-labelledby="example">
        <header>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 10h18m-13 5 2.5 2.5L16 13"/></svg>
          <div><p>Sample application</p><h2 id="example">Maya Chen · Saturday shift</h2></div>
        </header>
        <fieldset>
          <legend>What did the coordinator find in Salesforce?</legend>
          <div class="options">
            <label><input type="radio" name="applicant" value="one" checked> Maya volunteered last month</label>
            <label><input type="radio" name="applicant" value="two"> Two people share the email</label>
            <label><input type="radio" name="applicant" value="three"> Nobody matches the application</label>
          </div>
        </fieldset>
        <div class="results" aria-live="polite" aria-atomic="true">
          <div class="one"><strong>Keep the volunteer’s history</strong><p>Confirm Maya’s identity, link the request to her existing record and check whether she has already requested this shift.</p></div>
          <div class="two"><strong>Send the application for review</strong><p>Leave both records unchanged. Ask the coordinator to confirm who applied before linking this request to either person.</p></div>
          <div class="three"><strong>Check for a different email</strong><p>Look for a previous application under Maya’s name. If she is new, create her volunteer record and link the Saturday request.</p></div>
        </div>
      </section>
    </div>
  </div>
  <section class="wrap section" id="choose">
    <h2>Where should the form live?</h2>
    <div>
      <h3>Keep your existing Google Form</h3>
      <p>If volunteers already have the link, <a href="/products/google-form-auto-sync/">Google Form Auto Sync</a> saves each new submission as a response record in Salesforce. A coordinator can review it there. Your admin can add Flow to route it to the right programme team.</p>
      <p><a href="/products/google-form-auto-sync/blogs/google-forms-to-salesforce-nonprofits-npsp.html">See how nonprofit teams route Google Forms responses</a></p>
      <h3>Build a form in Salesforce</h3>
      <p>With <a href="/products/smart-forms-surveys/">Smart Forms &amp; Surveys</a>, choose the Salesforce fields you need and publish a public form on a Salesforce Site. For this example, configure the form to create a new application record for each submission. Keep changes to existing volunteer details with staff.</p>
      <p><a href="/products/smart-forms-surveys/blogs/secure-public-salesforce-forms.html">Review public form access before launch</a></p>
      <h3>Already using Volunteers for Salesforce?</h3>
      <p>Check your current sign-up page and its <a href="https://trailhead.salesforce.com/content/learn/modules/nonprofit_volunteer_website/nonprofit_volunteer_website_pages">built-in field options</a> first. If it already captures what you need, test repeat applications before adding another form.</p>
    </div>
  </section>
  <section class="wrap section">
    <h2>What should happen after submission?</h2>
    <div>
      <p>Here is a workflow your Salesforce admin can configure. Both TwinStack apps handle collection. Your team defines the matching and shift rules separately.</p>
      <ol class="mt-6">
        <li><strong>Save the request.</strong> Collect the applicant’s name, contact email, role and preferred shift. Keep the date and location with the shift so that two Saturdays are easy to tell apart.</li>
        <li><strong>Identify the person.</strong> Use the email to find candidates. Check the name and existing volunteer history before linking a record. Assign unclear matches to a coordinator.</li>
        <li><strong>Check the shift.</strong> Compare the confirmed person and shift with existing requests. A different shift gets its own request. For the same shift, check for a correction before reserving another place.</li>
        <li><strong>Confirm the outcome.</strong> Acknowledge receipt first. Send a placement confirmation only after the coordinator checks capacity and approves the request.</li>
      </ol>
    </div>
  </section>
  <section class="wrap section">
    <h2>How can you test it?</h2>
    <div>
      <p>In a sandbox, submit Maya’s Saturday request twice and then apply for Sunday. After review, expect one person and two distinct shift requests. Keep the repeated submission available for the coordinator to check.</p>
      <p>Then try a second person using the same email. Check that the first person’s details stay unchanged. Verify that the coordinator can review the application and that unrelated staff cannot see it. <a href="/products/who-sees-what/">Who Sees What</a> helps you trace the access a staff member has. Test the public form separately while signed out.</p>
    </div>
  </section>
  <section class="wrap section" id="practice">
    <h2>Who owns the first reply?</h2>
    <div>
      <p>For a first enquiry, create a Case for each submission. Ask for a name, a reply email address, how the volunteer wants to help and when they are available. Map those answers to the Case name and email fields, Subject and Description. Make Subject required and check that a blank answer stops submission.</p>
      <p>Route new Cases to the volunteer queue. A coordinator takes ownership before replying. If two people share an email address, keep both Cases open until the coordinator confirms who applied and which shifts they want.</p>
      <p><a href="/assets/files/TwinStack-Volunteer-Form-Checklist.pdf" download>Download the volunteer form checklist (fillable PDF)</a></p>
      <p>See how a scholarship team reviewed applications in the <a href="/case-studies/evergreen-valley-youth-alliance.html">Evergreen Valley Youth Alliance example</a>.</p>
    </div>
  </section>
  <section class="end">
    <h2>Plan your volunteer intake</h2>
    <p>Tell TwinStack which form you use, where volunteer records live and who approves a shift. We can map the process for NPSP or Nonprofit Cloud.</p>
    <a class="action" href="{{ page.parentUrl }}#contact">Talk to a nonprofit consultant <span aria-hidden="true">→</span></a>
  </section>
</article>
