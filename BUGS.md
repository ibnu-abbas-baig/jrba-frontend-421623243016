# Cart Bug Fixes

| # | Function | What the user sees | Cause in the code | Fix | How I found it |
|---|----------|--------------------|-------------------|-----|----------------|
| 1 | getCartTotal | Page crashes with TypeError when adding an item | Loop used `i <= cart.length`, accessing `undefined` at the end | Changed `<=` to `<` in the `for` loop | Console showed `Cannot read properties of undefined (reading 'price')` at line 22 |
| 2 | addToCart | Adding a second product overwrites the first item instead of adding a new one | `item.id = product.id` assigned the ID instead of comparing | Changed `=` to `===` inside `cart.find()` | Tested adding two products; AI pointed out `=` vs `===` and I verified in browser |
| 3 | addToCart | Clicking "Add to cart" twice on the same product does not increase the total | `existing.qty + 1;` did not assign the new value back to `qty` | Changed to `existing.qty += 1;` | Added Foxtail Millet twice and saw total stay ₹120.00 |
| 4 | renderCart | Header shows 3 items instead of 4 when one product has qty 2 | Used `cart.length` instead of summing quantities | Used `cart.reduce()` to sum `item.qty` | Tested adding 4 total items (2+1+1) and header showed 3 |
| 5 | removeFromCart | Removing a product deletes later items too, and invalid IDs remove the last item | `cart.splice(index)` had no delete count `1` and no `index !== -1` check | Added `if (index !== -1)` and `cart.splice(index, 1)` | Tested `removeFromCart("P04")` and `removeFromCart("P99")` in Console |
| 6 | removeFromCart | Header count and total do not update after removing an item | `renderCart()` was never called inside `removeFromCart` | Called `renderCart()` after `cart.splice()` | Ran `removeFromCart("P04")` in Console and saw header stay unchanged |