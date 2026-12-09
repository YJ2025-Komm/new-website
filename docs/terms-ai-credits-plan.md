# Plan: Terms of Service update for AI credits

Status: DRAFT, not applied. Release together with the AI credits launch.
Target file: `client/src/pages/terms.tsx`
Drafted: 2026-11-11

## Approach

Keep the existing Terms of Service as is. Add AI credits content only, as new
Sections 4.6 to 4.13 after Section 4.5. Sections 4.1 to 4.5 and all other sections
stay unchanged, so the 7-day cancellation window (4.4) and the pro-rated refund
for material failure (4.5) remain in force. The credit text defers to Section 4.5
and does not contradict it.

Not carried over from the standalone Refund and Cancellation Policy draft, because
the Terms already cover them: refund request process, chargebacks, applicable law
and consumer rights, contact details, general cancellation mechanics.

## Edits to existing text (3 small ones)

1. Header: "Last Updated: March 2026" becomes "Last Updated: <launch month and year>".
   Effective Date stays March 2026 unless legal advises otherwise.
2. Section 4.1: add at the end: "AI credits are described in Sections 4.6 to 4.13."
3. Section 10.4 (Effect of Termination): add: "Treatment of unused AI credits on
   termination is described in Section 4.12."

## New text (insert after Section 4.5)

Use the same markup as the other subsections:
`<h3 className="text-base font-semibold text-slate-800 mt-4 mb-2">` plus `<p>` / `<ul>`.
Contact email is hello@georankers.co to match the rest of the Terms.

### 4.6 AI Credits

Certain AI-powered features operate on a credit system. Credits may be included with a subscription, granted during a free trial, or purchased separately. Credits have no monetary value and cannot be exchanged for cash, transferred to another account, or refunded, except as stated in Section 4.5 or required by law.

### 4.7 Subscription Credits

Each paid plan includes a monthly allocation of AI credits, as described on our pricing page. Credits are allocated at the start of each monthly credit period, including for quarterly plans, which do not receive the full three-month allocation upfront. Unused subscription credits do not roll over and expire at the end of the monthly credit period in which they were allocated.

### 4.8 Add-on Credits

Users with an active paid subscription may purchase additional credits as one-time purchases. Add-on credits cannot be purchased during a free trial or after a paid subscription has expired.

- Add-on credits are valid for 365 days from the date of purchase.
- Each purchase has its own validity period. A new purchase does not extend the validity of earlier purchases.
- Add-on credits roll over between monthly credit periods and billing cycles until used or expired.
- Expired credits cannot be reinstated, exchanged, or refunded, except where required by law.
- Add-on credits are non-transferable and may only be used in the account that purchased them.

### 4.9 Credit Consumption and Usage Order

Credits are deducted when you use eligible AI-powered features. The number of credits used may vary by feature or operation. If an action fails because of a verified platform or processing error, the credits deducted are automatically restored. If they are not, contact hello@georankers.co and we will investigate. Credits used for successfully completed actions are not refundable, except where required by law.

Where several types of credits are available, subscription credits for the current monthly period are used first. Other credits (add-on, trial, or granted credits) are then used, earliest-expiring first.

### 4.10 Free Trial Credits

A free trial may include a one-time allocation of credits, with the quantity shown at activation. Trial credits are valid only during the trial, expire when it ends, and do not roll over. Add-on credits cannot be purchased during a free trial.

### 4.11 Upgrades

If you upgrade during a monthly credit period, we may allocate additional subscription credits equal to the difference between the new and previous plan's monthly allowance. These credits are valid for the rest of that monthly period and do not roll over. Plan changes do not extend the validity of previously purchased add-on credits.

### 4.12 Credits After Cancellation, Termination or Deletion

Add-on credits keep their original 365-day validity if your subscription is cancelled or expires, and that period continues to run while the subscription is inactive. Reactivating a subscription does not extend or reset it. Features that require an active subscription, including on-demand AI operations, may be unavailable until you reactivate. Unused subscription credits expire at the end of their monthly credit period. If you delete your account, or we suspend or terminate it for breach of these Terms, remaining credits may be forfeited, subject to applicable law.

### 4.13 Changes to Credits

We may change credit allocations, consumption rates, and credit pricing. Material changes are notified under Section 13.2. Changes do not retroactively alter the quantity or stated expiration date of add-on credits already purchased.

## Before release checklist

- [ ] Section 13.2 requires at least 30 days' notice of material changes: email existing customers at least 30 days before credits launch.
- [ ] Replace the vague wording in 4.12 ("features that require an active subscription") with the actual feature names.
- [ ] Counsel review of the 365-day expiry and forfeiture on account deletion (India law, GST treatment of prepaid credits).
- [ ] Confirm monthly and quarterly plans, trial credits and upgrade behavior match the pricing page and the product.
- [ ] Set the "Last Updated" date to the launch month.
- [ ] Use American spelling, no em dashes, no contractions in all new text.
- [ ] Check the file for garbled characters (mojibake) after editing.
- [ ] Run the SEO and prerender checks from `client/` (vite build + prerender + check-seo) before merging.
- [ ] Commit only with explicit permission, push the feature branch, and do not create the PR.

## Decisions already made

- Keep the original Terms in most places; change only what relates to AI credits.
- Credits go inside the Terms (Sections 4.6 to 4.13), not in a separate page.
- Sections 4.4 and 4.5 stay unchanged.
