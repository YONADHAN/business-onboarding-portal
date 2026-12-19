# UI redesign and error handling report

## Design decisions
- **Palette:** navy (`navy-900 #0B1F3A`, `800`, `700`, `50`) with neutral surfaces (`page #F5F7FA`, `surface #FFFFFF`, `border #D9DEE7`, `divider #E6E9EF`) and three text levels (`ink`, `ink-secondary`, `ink-muted`). Four status pairs (success, warning, danger, info), each a text colour plus a background. Tailwind's default palette is switched off (`--color-*: initial` in `src/index.css`), so components can only use project tokens. No hex values appear in components. Navy and grey read as institutional (bank or government) and keep status colours meaningful.
- **Typography:** system font stack, 14px base, line-height 1.5, headings weight 600. Labels 13px/500, helper and error text 12px. Page titles 20px, card titles 16px. No web fonts, so nothing has to load.
- **Spacing and shape:** 4px scale. Cards have 24px padding and sections are split by a 1px divider plus a 24px gap. Radius is 6px for controls and 8px for cards. The only shadow is `0 1px 2px rgba(16,24,40,0.05)`. Forms are 960px wide and the reviewer pages 1200px; the header and footer match the page width.
- **Controls:** inputs are 40px high with a navy focus border and a 3px ring; errors show a danger border and a message under the field. Required fields have a muted red asterisk. Buttons are 40px high and come in primary, secondary, danger and ghost variants. While loading they show a spinner and a verb ("Saving…", "Submitting…"). Buttons are right-aligned and auto-width, except on auth pages on mobile.
- **Status badges:** 12px pills with labels from one util (`src/utils/label.utils.ts`). Raw enum values are never shown.

## Pages changed
- **Business sign in:** centred 400px card, "Sign in to your account", links to register and reviewer sign in.
- **Reviewer sign in:** "Reviewer sign in" with a link back to business sign in.
- **Register:** "Create your business account" with three steps. The code is a single letter-spaced input; "Resend code" and "Change email" are ghost buttons.
- **Business application:** page header with a status line, a 4-step progress bar, and one card with "Business details" (2-column grid) and "Registration document". The drag-and-drop zone switches to a file row once a file is chosen (Remove, or View / Replace). The footer has "Save draft" and "Review & submit"; the second is disabled until the draft is saved and has a document.
- **Review and submit:** read-only definition list, document row, and a required confirmation checkbox before "Submit application".
- **Submitted, approved and rejected views:** info, success or danger banner (with the reviewer note), then a read-only summary.
- **Submission success:** success banner and a "View application" button.
- **Reviewer dashboard:** title and status filter, then a table with a grey header, 48px rows and navy-50 hover. Columns: Application no., Business, Registration no., Submitted, AI risk, Status, Review. Below it, "Showing x–y of n" with Previous/Next. The empty state is plain text.
- **Reviewer detail:** "← All applications" back link. On desktop, two columns (3:2):
  - left: business details and registration document;
  - right: AI assessment (recommendation, risk, confidence, model, summary, field checks, issues grouped by severity, a clear "Mock mode" notice, processing history, advisory note, retry) and the Decision card (note, Reject / Approve with a confirm step).

## Error handling
- **Normalisation:** all of it happens in the axios response interceptor (`src/api/axiosClient.ts`). It rejects with an `AppError { message, status, fieldErrors? }` (`src/api/app_error.ts`), built by `toAppError` in `src/utils/error.utils.ts`.
- **Technical-message filter:** a backend message is used only when it is clean. Messages that match "Request failed with status code", "Error:", ECONN, Mongo, "Cast to ObjectId", jwt or token, ZodError, stack lines, "Network Error", timeouts or "Internal Server Error" are replaced by a fallback.
- **Fallbacks:** chosen in `getFriendlyErrorMessage`:

| Situation | Message |
|---|---|
| Network or timeout | Unable to reach the server. Please check your connection and try again. |
| 401 | Your session has expired. Please sign in again. |
| 403 | You don't have permission to do this. |
| 404 | We couldn't find what you were looking for. |
| 409 | Clean backend message, otherwise: This action is not allowed in the current state. |
| 413 | The file is too large. Maximum size is 5 MB. |
| 429 | Too many requests. Please wait a moment and try again. |
| 5xx | Something went wrong on our side. Please try again later. |
| Other | Something went wrong. Please try again. |

- **Field errors:** validation `errors` from the backend become `fieldErrors`. `useServerFieldErrors` (`src/hooks/useServerFieldErrors.ts`) puts them under the matching inputs. This covers the application form, all auth forms and the decision note.
- **Toasts:** shown through `notifyError` / `notifySuccess` (`src/utils/toast.utils.ts`). A validation error only toasts "Please check the highlighted fields." Success toasts are short: "Draft saved", "Application submitted", "Application approved", "Application rejected", "AI review restarted", "Verification code sent", "Email verified", "Signed in", "Signed out".
- **Backend:** `global_error_handler.ts` now returns only `{ success: false, message }`, plus `errors` (field → first message) for Zod validation. It never returns the stack, error name, Zod issue list, Multer internals or 5xx `CustomError` messages. Unknown errors become "Something went wrong. Please try again later." Malformed JSON becomes "The request could not be processed." Full details, including the stack, are logged server-side only.

## Components added or changed
- **Added (common):** `src/components/common/` `Alert`, `Badge`, `Card`, `CardSection`, `Checkbox`, `DefinitionList`, `FieldLabel`, `LoadingState`, `PageHeader`, `Spinner`, `TextLink`, `button.styles.ts`, `field.styles.ts`.
- **Added (other components):**
  - `src/components/layout/Footer.tsx`
  - `src/components/business_application/` `ApplicationProgress`, `ApplicationStatusBanner`, `DocumentRow`, `DocumentLink`
  - `src/components/reviewer/Pagination.tsx`
  - `src/components/authentication/auth_form.constants.ts`
- **Added (logic):** `src/utils/label.utils.ts`, `src/utils/error.utils.ts`, `src/utils/toast.utils.ts`, `src/api/app_error.ts`, `src/hooks/useServerFieldErrors.ts`.
- **Changed:**
  - common: `Button`, `Input`, `Textarea`, `FormError`, `AuthCard`, `QueryState`
  - layout: `Header`, `MainLayout`
  - auth forms, all business application components, all reviewer components, all pages
  - `src/index.css`, `src/types/api.ts`, mutation hooks (toast text only)
- **Removed:** `PageCard` (replaced by `Card` + `PageHeader`), `humanize` (replaced by the label util).

## Known limitations
- Express's default 404 page for unknown routes is still HTML, because only the error handler was in scope. The frontend shows the 404 fallback for it.
- Business users see "Under review" for all three AI statuses, so internal AI states stay hidden; reviewers see the detailed labels. Both mappings live in the same util.
- Drag and drop takes only the first file. Type and size are checked by the existing zod schema when the form is saved, not at drop time.
- There are no skeleton loaders; loading uses a spinner with "Loading…".
- The JS bundle is still over 500 kB (an existing Vite warning; no code splitting was added).
- The frontend has no automated UI tests; the checks were build, lint, the greps and manual API probes.
