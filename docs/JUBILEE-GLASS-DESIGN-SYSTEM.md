# TALK INSIGHT — Jubilee Glass Design System

**Version:** Beta 1.3.0 draft  
**Visual direction:** Jubilee Blue × Limited Glass  
**Scope:** Shared visual language for the home, scoring, results, settings, Talk Ready, help, updates, privacy, and admin screens.

## 1. Design principles

1. **Clarity before transparency.** Glass is decorative; text and controls remain high-contrast.
2. **Calm confidence.** Jubilee Blue is the primary identity. Avoid excessive neon, hard color bands, and battle-like visual language.
3. **Consistent, not identical.** Pages share tokens and component behavior while retaining layouts appropriate to their purpose.
4. **Accessible by default.** Keyboard focus, readable muted text, reduced motion, and touch-friendly controls are required.
5. **Functionality first.** Design changes must not alter scoring, microphone, AI, settings, or admin behavior.

## 2. Brand palette

| Token | Value | Intended use |
|---|---|---|
| Jubilee Navy | `#071A3B` | Deep backgrounds and dark-mode foundation |
| Royal Blue | `#174B9B` | Primary actions and strong emphasis |
| Jubilee Blue | `#2869C7` | Brand accent, focus, selected states |
| Ice Blue | `#BBD9FF` | Soft highlights and dark-mode accents |
| Silver | `#DCE5F1` | Quiet borders and neutral details |
| Glass White | `#F4F8FF` | Light surfaces and page backgrounds |

Semantic colors (success, warning, danger) are reserved for status and feedback, not decoration.

## 3. Theme behavior

- Light mode: cool, bright surfaces with navy text.
- Dark mode: navy foundation, blue-tinted surfaces, near-white primary text.
- Secondary text must remain readable; do not lower opacity to create hierarchy.
- Explicit `data-theme="light"` or `data-theme="dark"` takes precedence over the system preference.
- Avoid pure white text on bright blue and dark navy text on dark glass.

## 4. Glass and elevation

Use three surface strengths:
- **Main:** primary content cards and important result panels.
- **Standard:** secondary cards, navigation, and grouped controls.
- **Subtle:** decorative or low-priority surfaces only.

Use blur around 14–20px for ordinary surfaces. Do not stack multiple heavy blur layers. Keep borders thin and low-contrast; use shadows to separate surfaces rather than visible color bands. If backdrop blur is unavailable, fall back to an opaque semantic surface.

## 5. Typography

- Japanese body: Noto Sans JP / system sans-serif.
- Latin UI: DM Sans / system sans-serif.
- Technical/admin data: IBM Plex Mono where appropriate.
- Body copy: 13–15px minimum target; important instructions should not be smaller than 13px.
- Use weight, spacing, and size for hierarchy rather than pale text.
- Display headings may scale responsively; long Japanese headings must wrap safely.

## 6. Spacing and shape

- Base spacing unit: 4px.
- Common spacing: 8, 12, 16, 20, 24, 32, 40, 48px.
- Inputs and compact controls: 12px radius.
- Cards: 16–22px radius.
- Hero / primary panels: up to 28px radius.
- Pill shapes are reserved for compact statuses and chips.

## 7. Component rules

### Buttons
- Primary: Jubilee Blue gradient, white label, clear hover/focus state.
- Secondary: glass surface with visible border and readable text.
- Quiet: transparent, used only where context makes the action clear.
- Danger: semantic danger color and confirmation for destructive actions.
- Interactive controls should have at least a 44px touch target where practical.

### Forms
- Labels remain visible; placeholders are not labels.
- Inputs use opaque-enough surfaces to preserve text contrast in both themes.
- Focus state uses a visible outline, not color change alone.
- Disabled state must remain distinguishable without becoming unreadable.

### Cards
- Main information gets the strongest surface.
- Supporting information uses standard surface.
- Decorative elements use subtle surface and never compete with content.

### Status
- Success, warning, and error use semantic colors and explicit text labels.
- Never communicate state by color alone.

## 8. Motion

- Fast interactions: about 160ms.
- Standard transitions: about 220ms.
- Larger transitions: about 320ms.
- Prefer subtle opacity, shadow, and 1–2px movement.
- Respect `prefers-reduced-motion`; no essential information may depend on animation.

## 9. Responsive behavior

- Phone: one-column content, compact navigation, full-width primary action.
- Tablet/iPad: preserve readable widths and touch targets; avoid hover-only interactions.
- Desktop: use wider layouts only when they improve scanning; do not stretch text lines excessively.
- Support safe-area insets and internal browsers used by school iPads.

## 10. Page-specific direction

| Area | Priority |
|---|---|
| Home | Clear start action, recent activity, announcements |
| Scoring | Recording state, speaker identity, waveform and timer clarity |
| Results | Rank and key score first; details progressively disclosed |
| Settings / help | Consistent controls and readable explanations |
| Talk Ready | High-contrast phrase cards and accessible read-aloud controls |
| Admin | Jubilee Blue command-center styling, clear status and confirmation |
| Legal / updates | Calm reading surfaces and restrained navigation |

## 11. Implementation and QA checklist

- [ ] Preserve all existing IDs, event handlers, API calls, and storage keys.
- [ ] Verify light and dark modes independently.
- [ ] Test phone, iPad internal browser, and desktop widths.
- [ ] Test keyboard focus and touch targets.
- [ ] Check text contrast on every glass strength.
- [ ] Test with reduced motion enabled.
- [ ] Verify blur fallback and slow-device behavior.
- [ ] Confirm no horizontal overflow or clipped Japanese text.
- [ ] Confirm scoring, microphone, AI connection, settings, and admin functions still work.

## 12. Current implementation status

The shared token and opt-in component layer is in `assets/jubilee-glass.css`. It is linked from the eight existing site pages on the isolated development branch. Existing page-specific CSS is intentionally not mass-replaced in this foundation phase. Applying the components page by page and visual QA remain subsequent work.
