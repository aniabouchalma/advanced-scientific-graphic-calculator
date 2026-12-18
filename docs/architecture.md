# How Lulu works

## State and rendering

Zustand is the single source of shared state. The Preferences component reads theme and language and passes actions and values through ThemeContext and LanguageContext. useText returns the active translation function. Changing language updates the root lang and dir attributes. Inputs for expressions and the graph keep their mathematical left-to-right ordering.

| Lifetime | Examples |
| --- | --- |
| Persistent, local to this browser origin | theme, lang, angle, ans, memory, history, curves, hidden indices and graph view |
| Shared for this page visit | current expression, result-entry flag and active mobile tab |
| Component only | pointer drag, trace, selected analysis, secondary keys and dialog fields |

The persist middleware saves only keys declared in defaults. A new setting needs a default and a migration if it changes the shape of existing data. The history stores up to 50 expressions with their results and angle modes. Closing a dialog does not erase saved history.

## From a key to a curve

1. Keypad inserts text at the current selection. For example, x² inserts `^2`.
2. compile normalizes operators, Arabic digits and constants and tokenizes up to 300 characters. A precedence parser builds closures using an explicit function list. User input never runs as JavaScript.
3. Postfix factorial and percentage bind before powers. Powers associate to the right. Unary minus binds below powers, so `-2^2` means −4. Multiplication and division precede addition and subtraction. Parentheses are required for function calls.
4. A constant expression previews immediately. Confirming it updates Ans and history. Expressions with x are routed to Graph. A stored graph expression refers to the current memory, last answer and angle mode.
5. Graph memoizes compiled functions. The canvas uses a horizontal span and center coordinates. At width W each unit occupies W/span CSS pixels in both directions. The drawing buffer scales with device pixel ratio up to 3.
6. Sampling occurs every half CSS pixel. Undefined values and large jumps split paths. A thin spike, a hole or a rapidly oscillating curve can escape sampling. Tracing evaluates the actual function at the selected x.

## Accuracy and scope

- Real-number arithmetic uses IEEE 754 double precision. Formatting rounds to 12 significant digits. Floating-point residuals can appear near zero. Use parentheses around negative bases.
- Factorial accepts integers from 0 to 170. Combinations and permutations use factorial ratios and inherit that bound. A remainder has the sign of the dividend.
- Derivatives use a centered difference with step 0.00001 times the larger of 1 and the absolute x value. This cannot prove differentiability at a corner.
- Signed integrals use Simpson’s rule on 1,000 equal subintervals. Reversing endpoints reverses the sign. Split the interval at known discontinuities. Improper integrals are unsupported.
- Bisection expects a continuous function with a sign change or an endpoint root. It performs up to 80 iterations and checks the residual. Even-multiplicity roots may need an exact endpoint.
- The quadratic solver uses a cancellation-resistant formula for real roots and displays conjugate pairs for negative discriminants. The general expression parser handles real values only.
- The statistics panel computes population standard deviation with divisor n. Table mode evaluates a finite set of eleven samples, marking undefined values with a dash.
