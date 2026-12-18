# Verification and contributions

## Repeatable local checks

```sh
npm ci
npm test
npm run build
npm run preview
```

The test command runs Node assertions on the math module. The following browser checks are manual and complement the test suite.

| Action | Expected behavior |
| --- | --- |
| Evaluate `-2^2`, `2^3^2`, `ncr(5,2)` | −4, 512 and 10 |
| Try `1/0`, `sqrt(-1)`, `tan(90)` in DEG | Domain warning, followed by normal input after AC |
| Save 7 using MS, clear, recall and multiply by 3 | 21, with 7 still in memory |
| Add `x^2-4`, bracket a root between 0 and 3 | Approximately 2 |
| Hide one curve, pan, zoom, reset and export | The hidden line stays hidden and a PNG downloads |
| Solve coefficients 1, 0, 1 in Σ | A pair of imaginary roots |
| Change between English, French and Arabic at 320, 390, 768 and 1280 pixels | No horizontal page scrolling. Arabic reverses the interface and preserves formula order. |
| Select dark mode, reload offline once the worker controls the page | Saved preferences and graphs return |
| Reload after clearing site data while online | Fresh settings and starter curves |

## Adding a function

1. Add the evaluator to the function list in src/math.js and set its arity. Update tokenization for names containing digits.
2. Add tests for a representative input, a boundary and any invalid domain. Test both angle modes for new circular functions.
3. Add a keypad shortcut if useful. Keep the displayed label separate from inserted syntax where necessary.
4. Add each new interface string to all three columns in src/words.js. Check keyboard focus and Arabic layout.
5. Update the guide, run the checks above, and include the smallest reproducible example in a pull request.
