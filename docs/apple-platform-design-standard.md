# BattleReef Apple Platform Design Standard

Version 1.0 · Adopted December 27, 2026 · Applies to iOS, iPadOS and tvOS

Use this standard for every BattleReef Apple surface, including screens shared with other platforms. Start with the actual user task. A reef keeper checking a tank should be able to identify the aquarium, reading, unit and age of the observation before acting on it. A historical entry must never look like live controller telemetry.

## Decision order

1. Protect aquarium data and keep equipment control outside the initial release. Confirm the active aquarium before saving. Preserve drafts on failure and identify what the user can retry.
2. Follow the current [Apple Human Interface Guidelines](https://developer.apple.com/design/human-interface-guidelines/) for platform behavior. Use [Apple Design Resources](https://developer.apple.com/design/resources/) to check component anatomy, device framing and icon safe areas. Record the kit and OS tested. A design template alone cannot establish compatibility.
3. Apply the project DESIGN.md and reuse the official mark, wordmark and icon sources in assets/brand. Preserve transparent space, proportions and colors. Use platform icons for familiar actions, never as a replacement brand. Keep any Apple-specific assets on their licensed platforms.
4. Use the shared design foundations below to resolve details. Document exceptions, owner, reason, affected layout and regression test in the pull request. Revisit this file with each major OS or Expo SDK change.

## Shared foundations

| Source | BattleReef application |
| --- | --- |
| [Apple layout](https://developer.apple.com/design/human-interface-guidelines/layout) | Respect safe areas, system navigation and text settings. |
| [Ant Design](https://ant.design/docs/spec/layout) | Align related information to a predictable grid. |
| [Atlassian](https://atlassian.design/foundations/spacing) | Use spacing tokens to distinguish groups from their contents. |
| [Carbon](https://www.carbondesignsystem.com/building-blocks/foundations/spacing/overview) | Keep dense measurement rows legible with consistent insets. |
| [Fluent](https://fluent2.microsoft.design/layout) | Adapt to window changes without losing selection or drafts. |
| [Material](https://m3.material.io/foundations/layout/canonical-examples/overview) | Expand related panes only when both remain useful. |

## Interaction contract

- Start from Brand and Layout tokens, 4-point increments and an 8-point rhythm. Keep headings closer to their own content. Give text priority over decorative icons. Do not clip names, units, dates, values or error recovery.
- Use system typography, scalable body text and intrinsic heights. Keep field labels visible above the keyboard. Allow vertical scrolling through the final action. Check Default and the largest accessibility category. Avoid reducing type to fit.
- Aim for at least 4.5:1 text contrast, 3:1 for large text and meaningful nontext indicators. Pair color with a label, outline or symbol. Preserve visible keyboard focus and respect Reduce Motion. The beta intentionally uses its dark palette under both system appearances. Explicitly test native sheets, status bars, keyboard, selection and alerts in both.
- Give controls descriptive names, roles and current state. Hide decorative glyphs from announcements. Use headings for landmarks. Test VoiceOver reading order, units, selected tank, disabled and busy actions, errors, completion and focus return. No required gesture without an accessible alternative.
- Ask for camera, photo or notification access in context. Handle denial without creating empty records. Use local data first. Show missing media before restore and warn after incomplete exports. Keep backups, personal images, device IDs and credentials out of public reports.

## Platform checks

| Surface | Required behavior | Evidence before release |
| --- | --- | --- |
| iPhone | Five stable destinations. Target at least 44 × 44 pt for controls. Stack quick actions and score details at narrow widths or large sizes. Keep the selected tank visible. | Compact and large phones, portrait and landscape, keyboard, rotation, long names and enlarged text. |
| iPad | Use available width and text scale. Keep forms within 760 pt, overview within 1120 pt. Pair summaries from 760 pt only when readable. | Full screen, narrow split view, live resize, hardware keyboard, pointer and VoiceOver. Preserve edits while resizing. |
| Apple TV | Use a three-column dashboard with clear outer margins. Distinguish focus from selection. Show units and session-only storage. Support Select, decimal, Delete, Save and Back. Consume Back for a draft first, then yield to the system. | Check 720p and 1080p layouts, native directional focus, Siri Remote, wake, invalid values, relaunch and session reset. Treat Android TV persistence separately. |

## Review and release evidence

For each UI change, attach private evidence for first use, populated, pending, invalid, offline, denied and recovery states where applicable. Use synthetic tanks. Capture the whole affected surface plus relevant detail. Record commit, build, platform, device or simulator, OS, viewport, appearance, text setting, input, result and unresolved defects. Repeat after fixes.

Run npm run beta:check, the TV checks in docs/beta-release.md and the internal native workflow for affected targets. Browser previews demonstrate layout and logic only. Confirm platform behavior on hardware before distribution. App Store imagery must come from the reviewed native candidate with accurate platform and feature labels.

Stop release on data loss, cross-tank leakage, accidental equipment control, inaccessible primary action, broken restore, unexpected tracking, lost TV focus or misleading status. Record an owner and retest procedure for each unresolved issue. Never convert an unexecuted check into a pass.
