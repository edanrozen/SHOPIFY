# Theme file backups

Copies of live-theme files taken before a change was proposed, so the change
can be reversed by pasting the `.before-` file back.

The Admin API refuses theme writes to the published theme
(`themeFilesUpsert` is blocked on MAIN), so every change here is applied by
Edan in **Online Store → Themes → Edit code**. These files are the record of
what it looked like before, and what it should look like after.

| file | what |
|---|---|
| `df-pdp.js.before-2026-12-10` | the live `assets/df-pdp.js` as of 10.12.2026, 10,697 bytes — byte-identical to what the Admin API reports |
| `df-pdp.js.after-2026-12-10` | the same file with the one-line add-to-cart fix, `node --check` clean |

## The 10.12 change

**Add one line** in `assets/df-pdp.js`, directly beneath
`if (done) done.setAttribute('data-on', '');`:

```js
window.location.assign('/cart');
```

**Why.** After a successful add the page lit a small line of text and
dispatched three guessed event names — `cart:refresh`, `cart:update`,
`cart-update` — hoping the theme's drawer listened for one. Horizon listens
for none of them: it listens for `cart:lines:update` on a
`<cart-drawer-component>` that must also carry `auto-open` and be re-rendered
out of its empty state. So nothing opened, and the shopper had to find the
cart icon themselves.

Between 30.11 and 10.12 that cost **15 carts and zero checkouts**, against
**39.5%** (17 of 43) in the three weeks before. `P(0 of 15) = 0.605^15 =
0.05%`.

Setting `auto_open_cart_drawer` to true does **not** fix this on its own: the
product page uses a custom template whose button never reaches the theme's
cart code at all.
