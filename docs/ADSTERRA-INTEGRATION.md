# Adsterra integration

The following Adsterra placements are configured for Typerekha. They are loaded only after a visitor explicitly accepts optional advertising using the cookie notice. A visitor can reject optional ads and continue using the site; the choice can be reopened from **Cookie settings** in the footer.

## Placement map

| Format | Page | Placement |
|---|---|---|
| 300×250 banner | `/about` | After the page content |
| 160×600 banner | `/contact` | After the page content |
| Native Banner | `/how-it-works` | After the page content |
| 468×60 banner | `/keyboard-guide` | After the page content |
| 160×300 banner | `/typing-speed-guide` | After the page content |
| 728×90 banner | `/typing-practice-plan` | After the page content |
| 320×50 banner | `/accessibility` | After the page content |
| Social Bar | Site-wide, after consent | Script appended at the end of the document body |
| Popunder | Site-wide, after consent | Script appended at the end of the document head |
| Smartlink | Selected informational pages | Clearly labelled sponsored link |

The six banner formats and Native Banner are kept off the typing test, untimed practice, lesson, game, progress and exam-practice routes. The Smartlink appears only alongside the selected informational-page ad placements.

## Consent and privacy

- No Adsterra script is requested before the visitor accepts optional advertising.
- Rejecting optional advertising leaves the site tools usable and does not load Adsterra scripts.
- The footer's **Cookie settings** control reopens the choice. Revoking a previously accepted choice reloads the page to stop already-running third-party code.
- Privacy, cookie and terms pages disclose Adsterra's potential use of cookies or similar identifiers and the types of technical and ad-interaction information it may process.
- Typerekha does not intentionally place typed passages, exam answers or locally stored progress in ad URLs or ad payloads.
- Third-party ad delivery may depend on additional domains controlled by Adsterra and its demand partners. The Content Security Policy allows the supplied loader hosts and HTTPS creative resources; browser testing is needed to identify any additional hosts blocked by the policy.

## Publisher dashboard checks before production

1. Confirm the website category and inventory settings are appropriate for an educational site used by school-age learners.
2. Keep adult or otherwise unsuitable creatives disabled in the Adsterra publisher dashboard.
3. Confirm the current Adsterra consent, cookie and publisher requirements for the countries where the site is available.
4. Test each placement with consent accepted and rejected, including mobile layouts and route changes.
5. Confirm the ad network's actual rendering and reporting in the publisher dashboard; the presence of a script tag alone does not prove a counted impression.

## Configured identifiers

- 160×300: `47e5c0914fd56c573d39fbee5980f071`
- 728×90: `c5f67c1d6fe78abb4e1b2fb819eab8b9`
- 300×250: `4de9c1f28e07c2a5033fe66d00b7bd06`
- 320×50: `cc965dd8b87ce6e87a3de05349b24ebd`
- 468×60: `1cfb46c562632139a72c87d8b7411588`
- 160×600: `05442c28bea15bf0c5a34eea09a6f9aa`
- Native Banner: `e3aac26b84601f723895e66b16447f0f`
- Social Bar: `185b0096fe596669f43ee3e899bd34d8`
- Popunder: `f1020deb69739ae9f2b8d2fafe69b60f`
- Smartlink: `862847a365e4a63ebe29fbba1b4a1897`
