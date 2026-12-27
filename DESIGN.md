# BattleReef Mobile interface

Use the official assets in assets/brand and the existing Brand and Layout tokens.
Keep the five tabs, dark surfaces, cyan actions, labeled inputs, readable error
messages and safe-area spacing. Allow long tank names to wrap. Expose selected,
disabled and pending states to assistive technology. Keep restore accessible
without a profile. Use native permissions only on supported platforms.
Never show another tank's data under the active profile. Preserve local records
on failure and distinguish completed recurring tasks from their next occurrence.

Before release, check first use, populated and failure states at phone and tablet
widths, long text, keyboard and screen reader behavior. Inspect screenshots,
test persistence after restart, and verify native files, camera and notifications
on both iOS and Android. A web export alone cannot establish native readiness.

Allow portrait and landscape. Keep forms at 760 logical pixels or less. On the
overview, pair status cards from 760 pixels when text scaling permits. Keep
screen edges clear of notches and the bottom gesture area. Check 320 and 390
pixel phones, landscape, a 768 pixel tablet and a full-width desktop.

The experimental TV test reef uses the official mark, a three-column grid,
overscan margins, a persistent selected state and a separate high-contrast
focus outline. Display the temporary-storage warning at all times on the
dashboard. Test directional focus, Select, the numeric keypad and Back on
a physical remote before distribution.

## Mandatory Apple review

Apply the [BattleReef Apple Platform Design Standard](docs/apple-platform-design-standard.md) to all shared or Apple-facing UI changes. Record browser, simulator and physical results separately using the repository review template.
