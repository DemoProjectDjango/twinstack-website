---
title: Import contacts into existing Salesforce accounts
url: /import-contacts-existing-salesforce-accounts.html
order: 61
description: Match CSV contacts to existing Salesforce accounts by ID, name or customer code. Try a duplicate name and see which rows to hold for review.
metaTitle: Import contacts into existing Salesforce accounts | TwinStack
focusKeyword: import contacts into existing Salesforce accounts
parentLabel: Salesforce data migration
parentUrl: /services/salesforce-data-migration.html
stylesheet: /assets/css/solution-guide.css
---

<article class="guide">
  <div class="intro">
    <div class="wrap">
      <div>
        <p class="eyebrow"><a href="{{ page.parentUrl }}">{{ page.parentLabel }}</a> / CSV imports</p>
        <h1>Import contacts into existing Salesforce accounts</h1>
        <p class="lead">Match each CSV row to one business account before you import it. If two accounts share a name, use a verified account ID or a unique customer code. Then check whether the contact already exists.</p>
        <a class="action" href="#match">Choose a matching field <span aria-hidden="true">↓</span></a>
        <p><a href="#practice">Jump to the Contact import checklist</a></p>
      </div>
      <section class="sample" aria-labelledby="example">
        <header>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="3"/><path d="M3 9h18M3 15h18M10 9v12"/></svg>
          <div><p>Sample CSV row · Alex Morgan</p><h2 id="example">Two accounts named Northwind</h2></div>
        </header>
        <fieldset>
          <legend>Which value will you use to find the account?</legend>
          <div class="options">
            <label><input type="radio" name="lookup" value="one" checked> Company name · Northwind</label>
            <label><input type="radio" name="lookup" value="two"> Verified customer code · NW-204</label>
            <label><input type="radio" name="lookup" value="three"> Old customer code · NW-019</label>
          </div>
        </fieldset>
        <div class="results" aria-live="polite" aria-atomic="true">
          <div class="one"><strong>Two matches · Hold this row</strong><p>Both Leeds and Bristol use the name Northwind. Picking the first result could put Alex on the wrong sales team’s account.</p></div>
          <div class="two"><strong>One match · Northwind Bristol</strong><p>Only Bristol has code NW-204 in this example. Check whether Alex already has a Contact there before inserting a new one.</p></div>
          <div class="three"><strong>No match · Check the source</strong><p>Neither account has code NW-019. Ask the data owner for the current code before creating a new account or linking Alex.</p></div>
        </div>
      </section>
    </div>
  </div>
  <section class="wrap section" id="match">
    <h2>Which account field should you use?</h2>
    <div>
      <h3>You have Salesforce account IDs</h3>
      <p>Map the account ID column to the Contact’s account lookup, <code>AccountId</code>. Confirm that the IDs belong to the destination org. The Contact’s own <code>Id</code> identifies the person and serves a different purpose.</p>
      <h3>You have a customer code in both systems</h3>
      <p>Check that the code is populated and unique on the Account records. Keep leading zeroes when exporting. In <a href="/products/smart-lookup-data-loader/">Smart Lookup Data Loader</a>, map the CSV code to the Account lookup and select the customer code field on Account for matching.</p>
      <h3>You only have company names</h3>
      <p>Compare the file with an Account export first. Use a second detail, such as the billing town, to resolve repeated names with the account owner. Add the confirmed ID to your file. A unique name in the spreadsheet can still match several records in Salesforce.</p>
      <p>For a one-off job, check whether the <a href="https://help.salesforce.com/s/articleView?id=for_accounts_and_contacts.htm&amp;language=en_US&amp;type=5">Salesforce Data Import Wizard’s matching options</a> fit your file. If you need to keep the existing account count fixed, check what happens to unmatched rows before you run the import.</p>
    </div>
  </section>
  <section class="wrap section">
    <h2>What if the contact already exists?</h2>
    <div>
      <p>Finding Northwind Bristol answers where Alex belongs. It does not tell you whether Salesforce already has a Contact for Alex. Make these two decisions separately.</p>
      <ol class="mt-6">
        <li><strong>Identify the person.</strong> Use a reliable Contact ID or a verified identifier from the source. If the only clue is a shared mailbox, hold the row for review.</li>
        <li><strong>Check the relationship.</strong> If Alex is already linked to Leeds, confirm whether this is a transfer, an additional relationship or a mistake. Leave the existing link in place until the owner confirms.</li>
        <li><strong>Choose the operation.</strong> Insert confirmed new people. Update confirmed existing contacts. Use upsert only when the field you match on reliably identifies each person.</li>
      </ol>
      <p><a href="/products/smart-lookup-data-loader/blogs/salesforce-duplicate-records-match-fields.html">How to choose matching fields for duplicate records</a></p>
    </div>
  </section>
  <section class="wrap section">
    <h2>How do you verify the import?</h2>
    <div>
      <p>Try a three-row test in a sandbox. Use one new contact with a verified account code, one existing contact with a confirmed phone change and one unresolved account name. Set the third row aside. If you use Smart Lookup Data Loader, leave automatic creation of missing accounts off for this job.</p>
      <p><strong>Expected result</strong> — one new Contact, one updated Contact, no new Accounts and one row awaiting review. Open both saved contacts to check their account links. A successful write alone cannot tell you whether you picked the right company.</p>
      <p>Follow the <a href="/products/smart-lookup-data-loader/blogs/salesforce-csv-import-with-lookups-walkthrough.html">CSV import walkthrough</a> for the mapping steps. If a row fails, <a href="/products/smart-lookup-data-loader/blogs/salesforce-import-error-reporting.html">review the error report</a> and retry only the unresolved rows.</p>
    </div>
  </section>
  <section class="wrap section" id="practice">
    <h2>Try the Harbor Club import twice</h2>
    <div>
      <p>In a sandbox, set up two Accounts named Harbor Club and two existing Contacts using the fictional files below. Match the branch by Account Number and the person by a separate Contact key. Turn off automatic Account creation.</p>
      <p>Of the six rows, insert Ava and Ben and update Casey’s title. Hold Dana’s missing code, Eli’s unknown code and Jordan’s proposed move from HC01 to HC02. Ask the partner to confirm the move. Run the same three approved rows again as an upsert. Expect two Accounts, four Contacts and no new Contacts on the second run. Check that Jordan is still at HC01.</p>
      <p><a href="/assets/files/TwinStack-Contact-Import-Checklist.pdf" download>Download the Contact import checklist (fillable PDF)</a></p>
      <p><a href="/assets/files/TwinStack-Harbor-Club-Practice-Kit.zip" download>Download the Harbor Club practice kit (ZIP with six CSV files and instructions)</a></p>
      <p>See how a team checked its migration in the <a href="/case-studies/brightwater-outfitters-data-migration.html">Brightwater Outfitters example</a>.</p>
    </div>
  </section>
  <section class="end">
    <h2>Need help reconciling two systems?</h2>
    <p>Tell TwinStack which fields identify companies and contacts in each system. We can plan a test import and review the exceptions with your team.</p>
    <a class="action" href="{{ page.parentUrl }}#contact">Discuss a Salesforce migration <span aria-hidden="true">→</span></a>
  </section>
</article>
