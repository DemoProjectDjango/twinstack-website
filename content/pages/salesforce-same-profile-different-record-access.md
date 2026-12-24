---
title: Salesforce users with the same profile see different records
url: /salesforce-same-profile-different-record-access.html
order: 63
description: Compare two Salesforce users with the same profile. Check a missing account, a hidden field or a filtered list before you change permissions.
metaTitle: Salesforce users with the same profile, different access
focusKeyword: Salesforce users with the same profile
parentLabel: Salesforce managed services
parentUrl: /services/salesforce-managed-services.html
stylesheet: /assets/css/solution-guide.css
---

<article class="guide access">
  <div class="intro">
    <div class="wrap">
      <div>
        <p class="eyebrow"><a href="{{ page.parentUrl }}">{{ page.parentLabel }}</a> / User access</p>
        <h1>Why do Salesforce users with the same profile see different records?</h1>
        <p class="lead">Two sales reps can share a profile and still have different permission sets, roles and account team memberships. Start with one account and compare what each person can open.</p>
        <a class="action" href="#compare">Compare access <span aria-hidden="true">↓</span></a>
        <p><a href="#practice">Jump to the Contact access checklist</a></p>
      </div>
      <section class="sample" aria-labelledby="example">
        <header>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2 20v-2a6 6 0 0 1 6-5h2a6 6 0 0 1 6 5v2M16 5a3.5 3.5 0 0 1 0 6m1 2a6 6 0 0 1 5 5v2"/></svg>
          <div><p>Sample account · Harbour Studio</p><h2 id="example">Ana can open the account</h2></div>
        </header>
        <fieldset>
          <legend>What happens when Sam tries the same link?</legend>
          <div class="options">
            <label><input type="radio" name="access" value="one" checked> Sam cannot open the account</label>
            <label><input type="radio" name="access" value="two"> It opens, but a field is missing</label>
            <label><input type="radio" name="access" value="three"> It opens, but is missing from a list</label>
          </div>
        </fieldset>
        <div class="results" aria-live="polite" aria-atomic="true">
          <div class="one"><strong>Check the account’s sharing</strong><p>Confirm Sam can read Accounts. Then check whether ownership, a team or a sharing rule gives Ana access to this particular account.</p></div>
          <div class="two"><strong>Compare field visibility</strong><p>Check read access to the field for both users. If both have it, compare their page layouts and any visibility conditions on the record page.</p></div>
          <div class="three"><strong>Check the list filters</strong><p>Sam can already open the record. Compare the selected list, owner filter and other criteria before changing any permissions.</p></div>
        </div>
      </section>
    </div>
  </div>
  <section class="wrap section" id="compare">
    <h2>What can differ between two users?</h2>
    <div>
      <h3>Permissions beyond the profile</h3>
      <p>Compare permission sets and permission set groups. One rep may have additional access to Account fields or a broader permission that applies to all Accounts. Start with the action in question, such as reading the account or editing its phone number.</p>
      <h3>Access to a particular account</h3>
      <p>Salesforce uses <a href="https://help.salesforce.com/s/articleView?id=platform.security_data_access.htm&amp;language=en_US&amp;type=5">roles and sharing settings</a> to determine which records people can reach. Compare ownership, the role hierarchy, team membership, group membership and manual shares. A related opportunity or case can also explain access to its parent account.</p>
      <h3>What the screen displays</h3>
      <p>A view called My Accounts can show different rows to each rep. A field can also be absent from a page even when a user has permission to read it. Check the <a href="/products/who-sees-what/blogs/salesforce-object-field-record-access.html">object, field and record layers</a> separately.</p>
    </div>
  </section>
  <section class="wrap section">
    <h2>How do you find the reason?</h2>
    <div>
      <ol>
        <li><strong>Confirm the business need.</strong> Ask the account owner which reps should have access and whether they need to read or edit. Identical profiles alone do not tell you who should see a customer.</li>
        <li><strong>Compare the same account.</strong> Use a record that each rep is authorised to test, or reproduce the issue with fictional records in a sandbox. Record the exact action and result for each user.</li>
        <li><strong>Trace the difference.</strong> For a single Account, check <a href="https://help.salesforce.com/s/articleView?id=faq_record_access.htm&amp;language=en_US&amp;type=5">Sharing Hierarchy in Salesforce</a>. With TwinStack’s <a href="/products/who-sees-what/">Who Sees What</a>, inspect each user in turn and compare the reported sources of access. The app is read-only.</li>
        <li><strong>Verify the intended change.</strong> If Sam needs access to this account only, have an admin review the relevant account team or sharing arrangement. Test that the intended account opens and an unrelated private account stays restricted.</li>
      </ol>
      <p><a href="/products/who-sees-what/blogs/reading-a-who-sees-what-result.html">How to read a Who Sees What result</a></p>
    </div>
  </section>
  <section class="wrap section">
    <h2>What if Ana has too much access?</h2>
    <div>
      <p>Suppose Ana joined the Harbour Studio account team during a temporary assignment. The assignment ended, but the team membership remained. Sam’s restricted view may be correct.</p>
      <p>Ask the owner to confirm the assignment. If an admin removes the old membership, check Ana’s access again. A second grant can still apply. Use the <a href="/products/who-sees-what/blogs/which-rule-granted-salesforce-access.html">guide to identifying the grant</a> or plan a <a href="/products/who-sees-what/blogs/how-to-run-a-salesforce-access-review.html">wider Salesforce access review</a>.</p>
    </div>
  </section>
  <section class="wrap section" id="practice">
    <h2>Can a coordinator still delete Contacts?</h2>
    <div>
      <p>After a fundraiser, Riley still needs to correct phone numbers on assigned Contacts. The admin removed a temporary permission set. Did that also remove the ability to delete Contacts?</p>
      <p>In Who Sees What, open Access by Object, choose Contact and filter Effective permissions by Can delete. If Riley still appears, open View sources. In this example, a second permission set called Legacy Imports also grants Delete. Check who else needs it before making a change.</p>
      <p>Check access to individual records separately. In a sandbox, retest the phone edit, the deletion restriction and an unrelated Contact after the approved change. Use fictional records.</p>
      <p><a href="/assets/files/TwinStack-Contact-Access-Checklist.pdf" download>Download the Contact access checklist (fillable PDF)</a></p>
      <p>See how a team reviewed overlapping permissions in the <a href="/case-studies/kestrel-analytics.html">Kestrel Analytics example</a>.</p>
    </div>
  </section>
  <section class="end">
    <h2>Review access with a Salesforce consultant</h2>
    <p>TwinStack can help your team compare roles, confirm who needs access and test changes before rollout.</p>
    <a class="action" href="{{ page.parentUrl }}#contact">Discuss an access review <span aria-hidden="true">→</span></a>
  </section>
</article>
