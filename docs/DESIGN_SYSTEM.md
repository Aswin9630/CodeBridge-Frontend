# CodeBridge Platinum Signature

CodeBridge is a developer networking and collaboration platform. Platinum Signature is a light visual system inspired by premium membership cards. The current root screen is a foundation check. The shared token and component system belongs to the next phase.

## Palette and typography

The values below are provisional proposals. Confirm production tokens, font selections, and component dimensions against the user's references during the design-system phase.

| Role | Provisional value | Use |
| --- | --- | --- |
| Pearl background | `#F8F7F4` | Page canvas |
| Clean surface | `#FFFFFF` | Fields and primary content surfaces |
| Brushed platinum | `#EFEEEC` | Tactile accents and secondary surfaces |
| Silver edge | `#D2D1CE` | Decorative borders and metallic transitions |
| Graphite | `#252525` | Primary text and dark actions |
| Muted graphite | `#4F4E4C` | Secondary text with sufficient contrast |

Use an elegant serif for display headings and a modern sans-serif for forms, body text, and controls. Validate contrast across all text and control states. Use stronger borders or outlines where a control needs a visible boundary.

## Surfaces and components

- Use narrow metallic gradient edges, short reflective highlights, and a soft brushed finish. Frosted surfaces can support hierarchy when legibility is preserved.
- Primary actions should use polished graphite, clear labels, and distinct hover, focus, pressed, and disabled states. Keep silver treatments subtle on secondary actions.
- Discovery centers one developer profile on a platinum membership-style card. Use the backend-supported photo URL, name, headline, bio, skills, experience level, interests, and collaboration goals once the feed supplies these fields. Avoid unsupported badges or membership claims.
- Use responsive spacing and a clear reading order on desktop, tablet, and mobile. Keep the polished surfaces and spacing consistent across landing, auth, profile, onboarding, requests, and network views.
- Keep the palette focused on pearl, platinum, silver, and graphite. Use restrained accents and give functional content priority over decoration.

## Animation and accessibility

- The landing hero pairs the developer card with slowly oscillating platinum wires or ribbons. Start with SVG and CSS. Use gentle strand deformation and restrained highlights to convey flexible metal. Avoid water simulations, neon particles, and animated gradient backgrounds as substitutes.
- Discovery supports swipe right to Connect and swipe left to Skip, plus explicit buttons and keyboard access. Provide loading, empty, and retry states. Advance permanently after the backend confirms the action.
- Respect `prefers-reduced-motion`. Provide a stable hero and use a simpler card transition for reduced motion. Keep focus visible, preserve semantic headings, and make meaningful information available without animation or color alone.
- Add Motion or GSAP only when an approved feature requires the library.

## Reference images

Place supplied raw images in `design/references/`. Create `landing/`, `authentication/`, `discovery/`, `profile/`, `onboarding/`, `requests/`, and `network/` subfolders as references arrive. Review the relevant references before building each page. Raw references are Git-ignored. Place approved production assets in `src/assets/` or `public/` as appropriate.
