---
title: Google Forms to Salesforce campaign members
url: /google-forms-salesforce-campaign-members.html
order: 62
description: Connect Google Forms to a Salesforce campaign with Flow. Match an event registration to a person, handle repeat submissions and preserve attendance.
metaTitle: Google Forms to Salesforce campaign members | TwinStack
focusKeyword: Google Forms to Salesforce campaign members
parentLabel: Salesforce integrations
parentUrl: /services/salesforce-integrations.html
stylesheet: /assets/css/solution-guide.css
---

<article class="guide registration">
  <div class="intro">
    <div class="wrap">
      <div>
        <p class="eyebrow"><a href="{{ page.parentUrl }}">{{ page.parentLabel }}</a> / Event registration</p>
        <h1>From Google Forms to Salesforce campaign members</h1>
        <p class="lead">Keep your event registration form. Google Form Auto Sync saves each response in Salesforce. Your admin can then use Flow to match the person, find the event and update the right campaign member.</p>
        <a class="action" href="#setup">Plan the Flow <span aria-hidden="true">↓</span></a>
        <p><a href="#practice">Jump to the workshop registration checklist</a></p>
      </div>
      <section class="sample" aria-labelledby="example">
        <header>
          <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M3 5h18v5a2 2 0 1 0 0 4v5H3v-5a2 2 0 1 0 0-4zM15 5v2m0 4v2m0 4v2M6 12l2 2 4-4"/></svg>
          <div><p>Sample registration · Lin Patel</p><h2 id="example">Thursday’s online workshop</h2></div>
        </header>
        <fieldset>
          <legend>What does the campaign show for Lin?</legend>
          <div class="options">
            <label><input type="radio" name="member" value="one" checked> Invited, but no reply yet</label>
            <label><input type="radio" name="member" value="two"> Already registered</label>
            <label><input type="radio" name="member" value="three"> Marked as attended</label>
          </div>
        </fieldset>
        <div class="results" aria-live="polite" aria-atomic="true">
          <div class="one"><strong>Update the existing member</strong><p>Move Lin from Invited to Registered. Send a confirmation once, when the registration becomes active.</p></div>
          <div class="two"><strong>Keep one registration</strong><p>Save the new response and check for changes to Lin’s answers. Leave the member status alone and skip the second confirmation.</p></div>
          <div class="three"><strong>Preserve attendance</strong><p>A late submission should leave Lin marked as Attended. Check whether the form link was meant for a different workshop.</p></div>
        </div>
      </section>
    </div>
  </div>
  <section class="wrap section" id="setup">
    <h2>What do you need to configure?</h2>
    <div>
      <h3>Connect the form</h3>
      <p>Use <a href="/products/google-form-auto-sync/">Google Form Auto Sync</a> to bring each submission into Salesforce as a Form Response. Follow the <a href="/products/google-form-auto-sync/blogs/how-to-sync-google-forms-to-salesforce.html">connection guide</a> and submit a test registration before building the automation.</p>
      <h3>Identify the event</h3>
      <p>For a single event, map the Google form ID to the campaign in your configuration. If you reuse a form, include a session choice and map each combination of form and session to one campaign. Hold unknown sessions for review.</p>
      <h3>Agree on the statuses</h3>
      <p>Our example uses Invited, Registered and Attended. Check the <a href="https://help.salesforce.com/s/articleView?id=campaigns_customize_member_status_parent.htm&amp;language=en_US&amp;type=5">member statuses available on the campaign</a> and agree which ones count as a response for reporting. Use a check-in or attendance list to confirm who turned up.</p>
    </div>
  </section>
  <section class="wrap section">
    <h2>How should Flow handle a repeat sign-up?</h2>
    <div>
      <p>The following rules are an example for your admin to build in a record-triggered Flow. The app handles response capture.</p>
      <ol class="mt-6">
        <li><strong>Find the person.</strong> Look for an existing Contact or Lead using your team’s matching rules. If an email belongs to two people, send the response to an organiser. For a new prospect, follow your <a href="/products/google-form-auto-sync/blogs/google-form-response-to-salesforce-lead-flow.html">lead creation rules</a>.</li>
        <li><strong>Find the membership.</strong> Look for the selected campaign ID together with the confirmed Contact ID or Lead ID. A registration for a different workshop is a separate membership.</li>
        <li><strong>Create or update once.</strong> If there is no membership, create one as Registered. If one exists, check the current status before updating. Route cancellations and unexpected statuses to the organiser.</li>
        <li><strong>Handle retries.</strong> If a save fails, keep the response available for review. Recheck the membership before trying again. Send the confirmation only after the registration succeeds.</li>
      </ol>
    </div>
  </section>
  <section class="wrap section">
    <h2>What should the event report show?</h2>
    <div>
      <p>Try this in a sandbox with one existing Contact. Register Lin twice for Thursday and once for Friday. Expect three form responses, two campaign memberships and one confirmation per workshop.</p>
      <p>Mark Thursday as Attended and submit the Thursday form again. The response count should rise to four. Thursday should still show Attended and Friday should still show Registered.</p>
      <p>Missing a submission? <a href="/products/google-form-auto-sync/blogs/google-form-response-missing-salesforce.html">Check whether the response arrived</a> before investigating the Flow.</p>
    </div>
  </section>
  <section class="wrap section" id="practice">
    <h2>Four responses, two seats</h2>
    <div>
      <p>Sam signs up for Résumé Writing and Interview Practice, then repeats the first form. Jo signs up using Sam’s participant number. Google Form Auto Sync saves four responses. Each workshop has its own Campaign.</p>
      <p>Have an admin configure a separate Salesforce Flow to check identity and membership. Give Sam one membership per workshop. Keep the original status on a repeat, even if it is already Attended. Ask the coordinator to check Jo’s details before adding anyone else to the roster.</p>
      <p><a href="/assets/files/TwinStack-Google-Form-Auto-Sync-Checklist.pdf" download>Download the workshop registration checklist (fillable PDF)</a></p>
      <p>See how a team moved form responses into Salesforce in the <a href="/case-studies/riverside-community-trust.html">Riverside Community Trust example</a>.</p>
    </div>
  </section>
  <section class="end">
    <h2>Connect your registration process</h2>
    <p>Tell TwinStack how you collect registrations and track attendance. We can configure the campaign mapping, matching rules and follow-up automation.</p>
    <a class="action" href="{{ page.parentUrl }}#contact">Discuss an integration <span aria-hidden="true">→</span></a>
  </section>
</article>
