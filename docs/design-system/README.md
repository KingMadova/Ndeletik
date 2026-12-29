# Ndeletik Design System — v0.2

Ndeletik uses the Yekola Business brand identity. The product interface inherits the brand palette, typography and graphic energy while keeping the day-to-day experience clear and restrained.

## Brand palette

| Token | Hex | Role |
|---|---|---|
| Sun | #F9A825 | Warm highlight |
| Orange | #FF6A1A | Primary interaction |
| Terracotta | #C1440E | Deep accent |
| Cream | #FFF9F3 | Main canvas |
| Ink | #18181B | Primary text |
| Muted | #71717A | Secondary text |
| Line | #ECE4DA | Borders and separators |

## Typography

- Montserrat: headings, key numbers and compact labels.
- Poppins: body text, controls and supporting copy.

## Interaction principles

- Primary actions use the warm orange gradient; use one primary action per visual group.
- Secondary actions use pale orange surfaces.
- Tertiary actions are quiet text or icon buttons.
- Destructive actions are red and require confirmation when they remove data.
- Status colors are semantic, not decorative: success, warning, danger and info.
- Controls have visible keyboard focus and disabled/loading states.
- Touch targets should be at least 40px; prefer 44px on mobile.
- Motion is brief and purposeful. Respect reduced-motion preferences.
- Use Lucide for product UI icons. Use official brand marks only for social-platform logos.

## Components in v0.2

- Button: primary, secondary, outline, ghost, danger; three sizes; loading state.
- IconButton: labelled icon-only action.
- Icon: standard icon sizing, stroke and semantic tones.
- Badge: neutral, brand, success, warning, danger, info.
- Card: standard surface with optional interactive hover treatment.
- FieldFrame, TextFieldInput, TextFieldTextarea: form-field building blocks.
- Checkbox: native checkbox behavior with branded visual treatment.
- Switch: controlled accessible on/off setting.

## Code conventions

- Use cn() from the core UI module for class composition.
- Import shared UI primitives from the shared UI barrel.
- Prefer semantic HTML elements and native form controls.
- Never rely on color alone to communicate an error or status.
