# Demo Web Shop - Top 5 Test Cases

## Application Overview

A prioritized, end-to-end test plan for the Demo Web Shop covering authentication, search, cart management, checkout, and negative validation. The supplied account is laura.taylor1234@example.com / test123.

## Test Scenarios

### 1. Authentication

**Seed:** ``

#### 1.1. Valid login succeeds with supplied credentials

**File:** `tests/demo-web-shop-valid-login.spec.ts`

**Steps:**
  1. Start from a fresh browser session and navigate to https://demowebshop.tricentis.com/login.
    - expect: The login page is displayed.
  2. Enter laura.taylor1234@example.com in Email and test123 in Password, then click Log in.
    - expect: Login succeeds.
    - expect: The page redirects to the home page.
    - expect: The header displays Log out and the user's account email or account section, with no authentication error shown.

#### 1.2. Invalid login displays an actionable error

**File:** `tests/demo-web-shop-invalid-login.spec.ts`

**Steps:**
  1. Start from a logged-out state and navigate to /login.
    - expect: The login page is displayed.
  2. Enter laura.taylor1234@example.com with an intentionally incorrect password, then click Log in.
    - expect: No session is created.
    - expect: An unsuccessful login message is displayed.
    - expect: The user remains on the login page and the password field does not expose the entered password.

### 2. Catalog and Shopping

**Seed:** ``

#### 2.1. Product search returns relevant results

**File:** `tests/demo-web-shop-product-search.spec.ts`

**Steps:**
  1. Navigate to the home page and enter laptop in the Search store field.
    - expect: The search textbox accepts the term.
  2. Click Search.
    - expect: The results page displays product entries matching laptop or the relevant search terms.
    - expect: The search term is retained.
    - expect: The page does not show an unrelated or blank catalog state.

#### 2.2. Add a product to cart and update quantity

**File:** `tests/demo-web-shop-cart.spec.ts`

**Steps:**
  1. Start from the logged-out or logged-in state and navigate to a product category such as Computers.
    - expect: A product listing is displayed.
  2. Open a product, add it to the cart, then open Shopping cart.
    - expect: The selected product appears in the cart.
    - expect: The quantity defaults to 1.
    - expect: Price and total update consistently.
  3. Change the quantity to 2 and update the cart.
    - expect: The quantity becomes 2.
    - expect: Line and cart totals change to the correct 2-unit amount.
    - expect: No duplicate row or stale total is displayed.
  4. Remove the product from the cart.
    - expect: The product is removed.
    - expect: The cart shows the empty-cart state and no stale total.

### 3. Checkout

**Seed:** ``

#### 3.1. Registered-user checkout completes successfully

**File:** `tests/demo-web-shop-checkout.spec.ts`

**Steps:**
  1. Log in using laura.taylor1234@example.com and test123, then add an in-stock physical product to the cart.
    - expect: The product is present in the cart with a valid line total.
  2. Open the cart, accept the terms of service, and click Checkout.
    - expect: Checkout begins.
    - expect: The billing address step is shown.
  3. Complete all required billing, shipping, payment, and confirmation fields with valid data.
    - expect: Required fields are accepted.
    - expect: The order summary shows the correct product, address, shipping, and total.
  4. Confirm the order.
    - expect: A success/confirmation page is displayed.
    - expect: An order number is shown.
    - expect: The cart becomes empty.
    - expect: The order is visible from the account order-history area if available.
