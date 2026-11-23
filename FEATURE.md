# Feature request: VAT on the receipt

From: the shop owner (forwarded by the product manager)

> The tax office says our receipts must show VAT now. Egypt VAT is 14%.
> Books are exempt, everything else is taxed (food too, for our product list).
> Our accountant says the e-invoice system computes VAT **per line** and rounds each
> line to the nearest piaster, so please do the same, or the numbers won't match.
> On the receipt, put a `VAT 14%` row between `Subtotal` and `Total`.
> Show it even when the VAT is 0.00 (a cart of books only).
> Total = Subtotal + VAT.

Done means:
- `computeTotals()` returns `{ subtotal, vat, total }`, all integer piasters.
- `renderReceipt()` prints the new row in the same column format as the other rows.
- Existing tests in `test/` still pass, and the new behaviour has tests.
