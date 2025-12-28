# Test Scenarios - Dialysis Booking Platform Release 1.0

## 1. Super Admin Module
| Scenario | Case | Expected Result |
| :--- | :--- | :--- |
| Login | Valid credentials | Redirect to dashboard, token stored in localStorage. |
| Login | Invalid credentials | Show "Invalid credentials" error message. |
| Dashboard | Load Statistics | Total centres, machines, and patients should match DB counts. |
| Add Centre | Step-by-step form | Data persists across steps; final submit saves to DB. |
| Centre List | View entries | All created centres should be visible. |
| Centre List | Delete entry | Centre is removed from DB and UI. |

## 2. Patient Module
| Scenario | Case | Expected Result |
| :--- | :--- | :--- |
| Signup | New email | Patient created; password hashed in DB. |
| Signup | Existing email | Show "Email already exists" error. |
| Login | Valid credentials | Redirect to patient dashboard; info saved in localStorage. |
| Profile | Update info | Medical history and dialysis type saved correctly. |
| Prescription | Update info | Treatment details saved/updated in DB. |
| Report Upload | File selection | Valid report type and file upload successfully. |
| Report List | View uploads | Uploaded reports are listed with timestamp. |

## 3. General Requirements
| Scenario | Case | Expected Result |
| :--- | :--- | :--- |
| Responsiveness | Mobile view | Layout stacks vertically; menu is accessible. |
| Input Validation | Empty fields | Error message displayed; submission prevented. |
| Session | Refresh page | User remains logged in (token persistence). |
