---
name: connect-form
description: Make the enquiry form send real enquiries: set the destination (email or webhook), turn the demo lock off, test one real send and optionally add an alert. Use when the user wants to connect, receive, turn on or test the contact or enquiry form.
trigger: on-demand
---

# Connect the enquiry form
The form on Enquire is locked in the demo: a **Demo Form Lock** at the top shows "Demo only. Sending is off in this preview." and turns the Send button off. Work in this order and report each step as Done or Needs the user.

1. **Destination:** select the form and, under **Send To**, choose **Email** (the studio's own address) or **Webhook** (for Zapier, Make, a CRM or a spreadsheet). The user must confirm the address or paste the webhook URL; never guess one. Check the destination on Desktop, Tablet and Phone.
2. **After sending:** Redirect stays on /enquire/thank-you so couples see the thank-you page.
3. **Unlock:** select **Demo Form Lock** and turn **Sending** on (or delete the layer). The "Demo only" note disappears and Send works. Never unlock before step 1 is done.
4. **Fields:** Package options match the package names (run /packages if they changed); Guest count and Budget ranges suit the studio; the consent line and Privacy name the studio and list the fields the form asks for.
5. **Optional alert:** if the user wants a ping for each enquiry, set it up in their webhook tool, or with Framer Automations if their plan includes it (a notification when a form submission arrives). Ask before turning anything on.
6. **Test:** publish to the framer.app address, open /enquire in a private window, and ask the user to send one test enquiry with their own email. Confirm it arrived (email, webhook tool or Framer's submissions list), then ask the user to delete the test entry.
7. **Footer newsletter:** if the user wants it, turn on **Signup enabled** in the Footer and give that form its own destination; otherwise leave it off.

Undo: to lock the form again (for a demo copy), turn **Sending** off and clear Send To.
Reply with the destination type (not the full address), the test result and anything the user still has to do.
