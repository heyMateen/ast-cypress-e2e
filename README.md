# Cypress E2E Tests — SauceDemo (Part B)

**Repository:** https://github.com/heyMateen/ast-cypress-e2e

End-to-end UI tests written with [Cypress](https://www.cypress.io/) against the
practice site **https://www.saucedemo.com** (a simple login + shopping app).

- **Runner:** Cypress 13
- **Language:** JavaScript
- **Login used:** `standard_user` / `secret_sauce`

---

## Setup

You need [Node.js](https://nodejs.org/) installed. Then, from this folder
(`cypress-e2e/`):

```bash
npm install
```

This downloads Cypress and its browser into a local cache.

---

## Running the tests

```bash
# Headless run of every spec (prints a pass/fail table in the terminal)
npm test
# which is the same as:
npx cypress run

# Interactive mode — pick a spec and watch it run in a real browser
npx cypress open
```

To run just one file:

```bash
npx cypress run --spec "cypress/e2e/login.cy.js"
```

---

## What's in here

Files are split so **Task 1 and Task 2 are kept separate**, as the task sheet asks.

```
cypress-e2e/
├─ cypress.config.js            baseUrl + spec pattern
├─ package.json
└─ cypress/
   ├─ e2e/
   │  ├─ login.cy.js            Task 1 — 3 login tests
   │  ├─ navigation.cy.js       Task 1 — 2 navigation tests
   │  ├─ form.cy.js             Task 1 — 1 checkout-form test
   │  ├─ assertions.cy.js       Task 2 — 3 assertion types + 1 negative assertion
   │  └─ aliases.cy.js          Task 2 — alias practice + custom command
   └─ support/
      ├─ e2e.js                 loads the custom commands
      └─ commands.js            the cy.login() custom command
```

### Task 1 — UI test suite (6 required cases)

| Test | File | Checks |
| ---- | ---- | ------ |
| Login 1 — valid login | `login.cy.js` | lands on `/inventory.html`, heading is **Products** |
| Login 2 — wrong password | `login.cy.js` | error message is shown |
| Login 3 — empty fields | `login.cy.js` | validation message *"Username is required"* |
| Navigation 1 — open a product | `navigation.cy.js` | URL becomes `/inventory-item.html`, product name visible |
| Navigation 2 — two pages in sequence | `navigation.cy.js` | correct heading on the cart page and the products page |
| Form 1 — checkout | `form.cy.js` | order confirmation *"Thank you for your order!"* |

Every test uses `cy.visit()`, `cy.get()` and `cy.should()` at minimum.

### Task 2 — Assertions, aliases & custom commands

| Exercise | File | How it's covered |
| -------- | ---- | ---------------- |
| 3 assertion types | `assertions.cy.js` | `be.visible`, `have.text`, `have.attr`, each on a different element |
| Negative assertion | `assertions.cy.js` | `should('not.exist')` on the error box before logging in |
| Alias practice | `aliases.cy.js` | `.as('usernameField')` then reused with `cy.get('@usernameField')` |
| Custom command | `aliases.cy.js` + `support/commands.js` | `cy.login(username, password)` |
| `beforeEach` hook | both Task 2 files | one `cy.visit('/')` instead of repeating it |

---

## Task 2 — one thing I found difficult

The part that tripped me up most was the **custom command and where the `cy.visit()`
should live**. My first version of `cy.login()` also called `cy.visit('/')` inside it,
and because I *also* had a `beforeEach` that visited the page, the test was loading the
site twice and the login field was being cleared at an awkward moment. I fixed it by
giving each piece one job: the `beforeEach` hook is now the only place that navigates to
the page, and `cy.login()` only fills the two fields and clicks the button. Pulling the
navigation out of the command made the custom command reusable from any starting page
and made the tests much easier to read. It also taught me that Cypress commands are
asynchronous and queue up, so the *order* in which `visit`, `clear` and `type` run really
matters.
