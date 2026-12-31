---
name: packages
description: Change package names, prices, rows or add-ons and keep every place that repeats them in sync: Package Cards, the comparison table, add-on cards, Package Calculator, FAQ, How it works and the Enquire form. Use when the user wants to edit, add, remove or rename a package, price, add-on or deposit.
trigger: on-demand
---

# Packages
Package promises appear in several places. Change them together so a couple never reads two different answers. Ask the user for real prices and wording; never invent them.

Where each thing lives:
- **Package Cards** component (Home and Packages): one Package Card per package with name, "from €" price, intro, 8 rows and a button. Each row has an "Item N state": Included, Optional add-on or Where venue allows. Use exactly those words in the state setting and the table. The row text on the cards is shorter so it stays on one line: "optional" and "if the venue allows", after a comma ("Second photographer, optional"). "Most booked" is small text on one card only.
- **Show card prices** (switch on the Package Cards instance on Home and Packages): off shows "Prices on request". Keep Home and Packages the same.
- **Compare** section on Packages: the same facts, the same three states and the same package names as the cards (the Weekend album says "Two included"). Every row needs a match on the cards or a price in Add-ons, so never add a row that is only in the table.
- **Add-ons** section on Packages: one card per add-on with price and a short line. Say which packages already include it.
- **Package Calculator** ("Your estimate" section on Packages): its controls hold the packages ("From €" and "Includes": add-on names already in that package, comma separated), the add-ons (price, "Per hour") and **Deposit %**. Names must match the add-on cards. Turn **Show prices** off whenever Show card prices is off. The link "Calculate your estimate" under the cards scrolls to this section (Scroll Target "estimate"): if you remove the calculator, remove the link too.
- **FAQ** (Packages, and the short FAQ on Home): the payments answer says the same deposit % as the calculator, the balance date and any instalments. No question repeated between Home and Packages; at most 6 on Packages.
- **How it works** (Home and Packages): photographer count, delivery weeks and sneak peek timing match the cards.
- **Deposit outside Packages:** the Enquire page ("What happens next", step 03, which is there twice: beside the form on desktop, and in "After the form" for tablet and phone), the Enquiry sent thank-you page and the Terms page (booking and cancellation) all repeat the deposit %. Change them with the calculator's Deposit %.
- **Enquire form**: the Package select has one option per package name plus "Not sure yet". Card buttons link to /enquire#package-<name in lowercase with hyphens>, so a new or renamed package needs a matching option, or the prefill quietly does nothing. The link needs a layer on Enquire with that id: turn on Scroll Target on a layer inside the form, name it package-<name> and give it a top scroll margin of 4000px, so the page still opens at the top (see Inquiry Form, Row and Package). The Guest count and Budget ranges must not overlap ("€2,500 to €3,999", "€4,000 to €5,999") and should still make sense for the new prices.

Steps:
1. List the change back to the user in one short table (package or add-on, old, new) and confirm.
2. Edit Package Cards first, then Compare, Add-ons, Package Calculator, FAQ, How it works, the form options, and (for deposit changes) Enquire, the thank-you page and Terms.
3. If prices are hidden: Show card prices off, calculator Show prices off, and no prices left in the Packages intro, table or add-on cards.
4. Check Home and Packages at desktop and phone, light and dark: cards stay equal height, buttons sit at the bottom, no label wraps badly. Click one card button and "Enquire with this" and check the form picks the right package. Search the whole project for the old price and the old deposit % (for example "3,600" and "30%"): nothing should be left.
5. Reply with a short list of every place you changed.
