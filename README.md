# Handoff: Social-AI — Persona-driven Social Agent UI ("Atelier")

## Overview

Social-AI is a chatbot agent that:

1. **Builds a virtual persona through conversation** — the bot asks the user a sequence of questions; each answer becomes a trait of a fictional target customer.
2. **Generates promotional creative for that persona** — once the persona is complete, the bot produces (a) a one-line hook in Korean + English, and (b) an Instagram-ready 1:1 visual.
3. **Asks the user to approve the creative** — the user can either approve and publish to Instagram, or request a regeneration. Regenerations rotate through different visual/tonal directions.
4. **Publishes to Instagram on approval** — the UI transitions to a "Posted" confirmation state.

The design is delivered as an editorial, luxury-department-store-inspired chatbot UI named **"Atelier · Persona Studio"** with a **two-pane layout**: a chat panel on the left and a collapsible **Canvas panel on the right** that shows the live persona card and the generated creative as it's built.

## About the Design Files

The files in `reference/` are **design references created in HTML/CSS/React-via-Babel** — a runnable prototype showing the intended look, layout, animations, and behavior. **They are not production code to copy directly.**

Your task is to **recreate this UI inside the existing Social-AI codebase**, using whatever framework and component conventions are already established there (React + Tailwind, Next.js, Vue, etc.). If the project has no frontend yet, choose a modern React-based stack (Next.js + Tailwind + shadcn/ui is a good default) and implement the design there. Treat the reference HTML as the visual + interaction spec, not the implementation.

The reference uses inline `<script type="text/babel">` to run JSX in the browser; you should translate the components into your codebase's normal build pipeline.

## Fidelity

**High-fidelity (hifi).** Final colors, typography, spacing, animations, and interaction states are all specified. Recreate pixel-perfectly. Use the exact tokens listed in the **Design Tokens** section.

## Information Architecture

```
┌──────────────────────────────────────────────────────────────────┐
│  TOP BAR                                                          │
│  [Atelier · logo]  [Persona Studio tag]    [Stepper] [Canvas tgl] │
├──────────────────────────────────────┬───────────────────────────┤
│                                      │                            │
│  CHAT PANEL                          │  CANVAS PANEL (toggle)     │
│  - Intro splash (serif headline)     │  - Tabs: Persona / Creative│
│  - Message bubbles (bot / user)      │  - Persona card            │
│  - Quick-reply chips                 │  - One-line hook (KO/EN)   │
│  - Composer (textarea + send)        │  - Instagram visual mock   │
│                                      │  - Variant thumbnails (3)  │
│                                      │  - Caption editor          │
│                                      │  - Approval bar / Posted   │
│                                      │  - Bottom toolbar          │
└──────────────────────────────────────┴───────────────────────────┘
```

The Canvas panel slides in from the right (CSS grid-template-columns transition, 0.55s cubic-bezier(.7,0,.2,1)). When closed, a floating "View creative" pill appears in the bottom-right of the chat panel during the assets/review/posted phases.

## Screens / Phases

The whole experience is a single screen with **four phases** driven by state:

### Phase 1 — `persona` (Persona Building)

- **Purpose**: Bot asks 5 questions (intro greeting + 4 trait questions). User answers via quick-reply chips or freeform input.
- **Conversation script** (in `reference/data.jsx` `CONVERSATION`): intro → audience → values → moments → tone.
- **Visible UI**: Chat only at first. Once the user answers the first question, the Canvas opens automatically (350ms delay) and starts populating the persona card.
- **Stepper state**: Step I (Persona) active.
- **Composer hint**: `N / 4 traits`.

### Phase 2 — `assets` (Generating Creative)

- **Trigger**: After the user answers the 4th trait question.
- **Bot says**: "완벽해요. 4개의 단서로 페르소나가 완성됐어요. 이제 이 분만을 위한 한 문장과 인스타그램 비주얼을 짓고 있어요."
- **Canvas behavior**: Tab auto-switches to Creative. Instagram image area shows a striped diagonal "loading" placeholder ("composing visual… 0X / 03") for ~2.6 seconds.
- **Stepper state**: Step II (Creative) active.

### Phase 3 — `review` (User Approval)

- **Trigger**: After the generation delay completes.
- **Bot says**: "오른쪽 캔버스에 결과를 펼쳐두었어요. 마음에 드시면 '승인하고 게시'를, 아니면 '다시 만들기'를 눌러주세요." A small inline asset card appears in chat as a clickable preview link.
- **Canvas behavior**: Approval bar appears at the bottom of the canvas body with two buttons: **↻ 다시 만들기** (ghost) and **승인하고 게시 →** (gold). The bottom toolbar's "Approve & Post" button also becomes active.
- **Regenerate**: Pushes a user message ("다른 느낌으로 다시 만들어줘."), bot replies, after ~2.2s the variant index advances `(i + 1) % 3` and the bot announces the new direction by name.
- **Stepper state**: Step III (Approve) active.

### Phase 4 — `posted` (Published)

- **Trigger**: User clicks "승인하고 게시".
- **Flow**: User message ("좋아요. 이걸로 게시해주세요.") → bot publish confirmation ("게시 중입니다… @atelier.studio 피드에 올라갔어요. 첫 좋아요는 1분 안에 도착할 거예요. 🤍") → after 1.4s, canvas swaps the approval bar for a "Posted to Instagram" success card with a fake URL.
- **Composer**: Disabled.
- **Stepper state**: Step IV (Posted) active.

## Components

### Top Bar (`.topbar`, height ~64px, `padding: 16px 28px`)

- Left: brand mark (30×30 forest-green circle with serif italic "A") + brand name "Atelier·" (Cormorant Garamond, 22px) + uppercase tag "Persona Studio" (11px, letter-spacing 0.22em, divider line on left).
- Right: Stepper (4 steps with roman-numeral prefixes I·II·III·IV, 11px uppercase, gold when done, forest when active) + canvas toggle pill button.
- Background: `rgba(255,253,247,0.7)` with `backdrop-filter: saturate(140%) blur(8px)`.
- Bottom border: 1px solid `--line`.

### Chat Panel

**Intro splash** (shown above first message):
- Eyebrow: "Atelier · Persona Studio" (10px, gold, letter-spacing 0.32em, uppercase)
- Headline: "Crafting one *person*, one perfect moment." in Cormorant Garamond 44px, with "person" italicized in forest green.
- Sub: 13px Inter, max-width 460px, centered.
- 36px gold horizontal rule beneath.

**Message bubbles**:
- Wrapper `.row`: flex, gap 14px, `align-items: flex-start`. User rows reverse to right.
- Avatar: 32×32 circle, serif italic letter ("A" for bot on forest, "Y" for user on cream).
- Bubble: max-width 540px, padding `14px 18px`, border-radius 16px, font-size 14.5px, line-height 1.65.
  - Bot: white paper bg `--paper`, 1px line border, top-left radius 4px, soft shadow.
  - User: forest-green bg `--forest`, cream text, top-right radius 4px.
- Optional `label` (small uppercase eyebrow, 10px, letter-spacing 0.22em, gold for bot / gold-soft for user).
- Entry animation: `fadeUp 0.45s ease`.

**Quick-reply chips** (`.replies`):
- Padding-left 46px (aligns under bubble, not avatar).
- Each chip: pill, 1px line border, paper bg, 12.5px text, hover transitions to forest border + cream bg + `translateY(-1px)`.
- Each ends with a gold `→` arrow.
- Only render under the *latest* bot message.

**Inline asset card** (shown in chat at review phase):
- 320px wide, 12px padding, paper bg, 1px line border, soft shadow, rounded 14px.
- 56×56 mini Instagram art thumb on the left, title in serif italic, sub in uppercase 11px, "Open canvas →" CTA on the right.
- Click → opens canvas.

**Typing indicator**: 3 dots, 6×6, `--moss` color, staggered `blink` animation (1.2s infinite).

**Composer** (`.composer-wrap`, sticky bottom):
- Inner pill: paper bg, 1px line border, radius 18px, padding `8px 8px 8px 18px`, max-width 720px.
- Auto-growing textarea (max-height 140px), 14.5px, no border/outline.
- Send button: 40×40 circle, forest bg, cream icon (custom paper-airplane SVG), `:hover` darkens to `--ink` and lifts 1px.
- Focus state on container: forest border, larger shadow.
- Hint row below: small uppercase metadata (`↵ 전송`, `Shift + ↵ 줄바꿈`, "Atelier v1.0 · Curated for one"), with monospace `<span class="kbd">` chips.

### Canvas Panel (`.canvas-panel`)

- 1px solid `--line` left border.
- Background: vertical gradient from `--paper` to `--bone`.
- Width: animates between 0 and `minmax(560px, 720px)` via grid-template-columns.
- 3 horizontal sections: header / scrollable body / bottom toolbar.

**Canvas head**:
- Title: "Canvas · Live" in serif 22px, with "·" italicized gold.
- Sub: "Persona Studio" (10px uppercase).
- Tabs: "Persona" / "Creative" — Creative is disabled (40% opacity) until phase ≥ assets.
- Close button (X icon, 12×12) on the right.

**Persona card**:
- Outer: paper bg, 1px line border, rounded 16px, soft shadow.
- Head section: 22px padding, 72×72 forest-green portrait circle with serif initial, double gold ring (`box-shadow: 0 0 0 1px gold-soft, 0 0 0 5px paper, 0 0 0 6px gold-soft`).
- Name: serif 26px ("지윤, *Yuna*" — Korean name + italicized English alias in gold).
- Role: 11px uppercase.
- Attrs grid: 2-column (`Lives in`, `Occupation`, `Income`, `Household`), 14px padding cells with 1px dotted-style separators.
- "Defining tension" full-width row with red-toned **Pain.** label and forest-toned **Desire.** label.
- Tag chips (gold for values, plain for habits).
- Quote block: cream bg, serif italic 16px, oversized opening curly quote in gold-soft, attribution line "— Persona voice, 지윤" in uppercase.

**One-line Hook block** (`.copy-block`):
- Paper bg, 1px line border, radius 14px, 22px padding.
- "한국어" eyebrow → `.copy-ko` 26px serif headline (italic, partial forest accent).
- Decorative divider: 1px line with a centered serif "·" punctuation in gold.
- "English" eyebrow → `.copy-en` 18px serif italic in `--ink-soft`.

**Instagram Visual mock** (`.ig-frame`):
- Paper bg, 1px line border, radius 14px, 16px padding.
- Header: 28px gradient ring avatar (gold→rouge linear-gradient, 1.5px ring, forest inner) + "atelier.studio ✓" + "···".
- Square (`aspect-ratio: 1/1`) art tile with one of three preset gradients (see Variants below).
  - Overlay: 24px×24px subtle white grid.
  - Eyebrow caption (top-left, 9.5px, 0.32em letter-spacing, gold-soft).
  - Roman-numeral seal (top-right, 36×36 thin gold-soft circle).
  - Headline (bottom block, serif `clamp(20px, 3.4vw, 30px)`, italic accent on the KO line + smaller italic EN translation underneath).
  - Footer row: "@atelier.studio" / "No. {seal}" in 10px uppercase.
- IG actions (♡ 💬 ↗ ▢), like count "2,148 likes", caption preview with bold username + hashtags in forest, "2 minutes ago" timestamp.

**Loading state**: Replace the art with diagonal-stripes pattern (`repeating-linear-gradient(45deg, ink 0 12px, forest 12px 24px)`), centered mono caption "composing visual… 0X / 03", "∞" seal.

**Variants strip**:
- 3-column grid, 10px gap.
- Each variant: aspect 1/1, paper bg, 1px line border, rounded 8px. Inner mini swatch (6px inset) painted with the variant's gradient. Active variant: 2px gold border (5px inset). Label in serif italic 11px, cream-colored, bottom-left.

**Caption editor** (`.cap-edit`):
- Paper bg, 1px line border, radius 12px, 14px padding.
- Editable textarea (no border, vertical resize, 13px), foot row showing character count + "Atelier auto-tagged" in 10px uppercase.

**Approval bar** (review phase only):
- Ink bg, cream text, radius 14px, 18px padding, big shadow.
- Left: serif italic 17px "이 자료, 마음에 드시나요?" + small caption "승인하면 인스타그램에 바로 게시됩니다." in 10px uppercase gold-soft.
- Right: ghost "↻ 다시 만들기" button (transparent border, cream text) + gold "승인하고 게시 →" pill.

**Posted state**:
- Background: `linear-gradient(135deg, forest 0%, ink 100%)`, cream text.
- 56×56 gold circle with "✓".
- Title serif italic 24px "Posted to Instagram".
- Sub 11px uppercase gold-soft.
- Mono URL pill `instagram.com/p/atelier-no-{seal-lowercase}` on dark transparent bg.

**Canvas toolbar** (bottom):
- Left: pulsing gold "live" dot (animation `pulse 1.6s infinite`) + "Live preview · synced to chat" 10.5px uppercase moss-colored.
- Right: pill buttons "⤓ PNG", "⎘ Caption", primary "Approve & Post" (ink bg, cream text — disabled when not in review phase).

**Floating toggle** (when canvas closed during review/assets/posted):
- Bottom-right of chat panel, ink bg, cream text, gold pulsing ring, "View creative" label, lifts on hover.

## Interactions & Behavior

| Interaction | Behavior |
|---|---|
| Click quick-reply chip | Sends as user message, advances conversation step, bot replies after 850ms typing delay |
| Type + Enter | Same as chip click; Shift+Enter inserts newline; textarea auto-grows up to 140px |
| Answer Q1 | Canvas auto-opens after 350ms |
| Answer Q4 | Phase → assets, bot says "completed", IG visual shows striped loading state for 2.6s, then phase → review |
| Click ↻ 다시 만들기 | Pushes user msg "다른 느낌으로 다시 만들어줘.", bot says "톤을 살짝 바꿔서 다시 그려볼게요.", 2.2s loading, variant index `+1 mod 3`, bot confirms new direction |
| Click variant thumbnail | Switch active variant immediately (no loading state), caption updates to that variant's preset |
| Edit caption textarea | Updates state, character count updates live |
| Click 승인하고 게시 | User msg "좋아요. 이걸로 게시해주세요.", bot publish msg, 1.4s later phase → posted, composer disabled |
| Toggle "Show/Hide canvas" | Animates grid-template-columns 0.55s cubic-bezier(.7,0,.2,1) |
| Click X in canvas head | Same as toggle off |
| Click inline asset card in chat | Opens canvas |

**Animations**:
- `fadeUp` on every new message and section (0.45–0.5s ease, opacity 0→1, translateY 6px→0).
- `blink` (1.2s) for typing dots.
- `pulse` (1.6s) for live indicator.
- `pulseRing` (1.8s) on float toggle's gold dot.
- Hover transforms: pills/cards lift 1–2px, transitions 0.18–0.2s.

## State Management

Top-level state in `App` (translate to React hooks / Zustand / your codebase's pattern):

```ts
type Phase = 'persona' | 'assets' | 'review' | 'posted';

interface AppState {
  messages: Message[];        // {from: 'bot'|'user', label?: string, text: string, replies?: string[], asset?: boolean}
  stepIdx: number;            // index into CONVERSATION script
  isTyping: boolean;          // shows typing indicator
  traits: Record<string, string>;  // keyed by question id ('audience', 'values', 'moments', 'tone')
  phase: Phase;
  canvasOpen: boolean;
  variantIndex: number;       // 0..2, points into ASSET_VARIANTS
  isGenerating: boolean;      // shows IG loading state
  caption: string;            // editable caption
}
```

When wiring to a real backend:
- Replace the hard-coded `CONVERSATION` script with a server-driven question flow.
- Replace the hard-coded `PERSONA` object with one synthesized from the user's actual answers (call your LLM with the trait map).
- Replace `ASSET_VARIANTS` with real generated copy (LLM) + image (image-gen model). Keep the 3-variant pattern: regenerate cycles to a new variant.
- The "Approve" action should call the Instagram Graph API (or your backend wrapper) and store the resulting permalink.

## Design Tokens

### Colors

```css
--ink:        #14201A;   /* primary text, near-black with green undertone */
--ink-soft:   #2C3A33;   /* secondary text */
--forest:     #1F4A38;   /* signature deep green — primary brand */
--forest-2:   #2C5C47;
--moss:       #587863;   /* tertiary text / icons */
--cream:      #F5EFE3;   /* warm paper, used on dark surfaces */
--cream-2:    #EDE5D2;
--bone:       #FAF6EC;   /* app background */
--paper:      #FFFDF7;   /* card surfaces */
--gold:       #B89968;   /* muted brass accent */
--gold-soft:  #D9C49B;
--rouge:      #8E3B2F;   /* rare highlight (Pain. label) */
--line:       rgba(20, 32, 26, 0.10);
--line-2:     rgba(20, 32, 26, 0.06);
```

### Shadows

```css
--shadow-1: 0 1px 2px rgba(20,32,26,0.04), 0 8px 24px rgba(20,32,26,0.06);
--shadow-2: 0 2px 6px rgba(20,32,26,0.06), 0 24px 60px rgba(20,32,26,0.10);
```

### Typography

```css
--serif: "Cormorant Garamond", "Noto Serif KR", Georgia, serif;
--sans:  "Inter", "Noto Sans KR", -apple-system, sans-serif;
--mono:  "JetBrains Mono", ui-monospace, Menlo, monospace;
```

Font weights used: serif 300/400/500/600, sans 300/400/500/600/700, KR 300–700, mono 400/500.

Type scale (key sizes):
- Display headline: 44px serif
- Persona name / canvas title / posted title: 22–26px serif
- Body bubble: 14.5px sans, line-height 1.65
- Eyebrows / labels: 9.5–11px sans, letter-spacing 0.18–0.32em, uppercase
- Caption / micro: 10–12.5px

### Spacing

The design uses a loose 4/8/14/22-px rhythm. Key paddings:
- Card padding: 22px
- Section gap: 22px
- Bubble padding: 14px 18px
- Button pill padding: 8–11px vertical / 14–18px horizontal
- Composer outer padding: 16px 32px 22px

### Radii

- 4px: bubble inner corner
- 8px: small variant card inner
- 12px: caption editor
- 14px: copy block / IG frame / approval bar
- 16px: bubbles, persona card
- 18px: composer pill
- 999px: chips and pill buttons
- 50%: avatars, portrait, send button

### Motion

- Standard transition: `0.18s` for hover; `0.2s` for focus; `0.55s cubic-bezier(.7,0,.2,1)` for canvas slide.
- Entry animation: `fadeUp` 0.45–0.5s ease.

## Assets

No external image assets — all visuals are CSS gradients + SVG. Three Instagram art presets are encoded as gradients in `ASSET_VARIANTS`:

1. **Editorial** — `linear-gradient(135deg, #1F4A38 0%, #14201A 60%, #2C5C47 100%)`, gold-soft accent, seal "VII".
2. **Sun-soaked** — `linear-gradient(160deg, #EDE5D2 0%, #D9C49B 50%, #B89968 100%)`, forest accent, seal "III".
3. **Noir** — `linear-gradient(135deg, #14201A 0%, #2C3A33 60%, #1F4A38 100%)`, gold accent, seal "XI".

Avatars and portraits are rendered as serif initials on a forest-green circle. The brand mark is the same — a circle with the letter "A" in italic Cormorant.

When integrating, replace the gradient mocks with real generated images. The headline overlay (KO + EN, gold seal, eyebrow caption) should be rendered as an HTML/SVG overlay on top of the generated image, OR baked into the image at generation time depending on your pipeline.

## Copywriting (exact strings)

The reference's microcopy is in Korean. Either keep it as-is or run it through your i18n pipeline. All strings live in `reference/data.jsx` (`CONVERSATION` script + `PERSONA` object + `ASSET_VARIANTS` headlines/captions) and inline in the JSX components for chat scaffolding ("완벽해요…", "게시 중입니다…", etc.).

## Files

`reference/` contains the runnable HTML prototype:

- `index.html` — entry point; loads React/ReactDOM/Babel and the JSX modules in order.
- `styles.css` — all styling. **Single source of truth for design tokens, typography, layout, animations.**
- `app.jsx` — top-level `App` component, state machine, conversation orchestration, `Stepper`, top bar, Tweaks panel wiring.
- `chat-panel.jsx` — `ChatPanel`, `Bubble`, `TypingBubble`, `QuickReplies`, `AssetCardInline`, `Avatar`, composer.
- `canvas-panel.jsx` — `CanvasPanel`, `PersonaCard`, `InstagramVisual`, variants strip, caption editor, approval bar, posted card.
- `data.jsx` — `CONVERSATION` script, `PERSONA` object, `ASSET_VARIANTS` array.
- `tweaks-panel.jsx` — design-tool helper, **not part of the production UI**. Ignore for handoff.

Open `reference/index.html` in a browser to see the live prototype end-to-end.

## Recommended Implementation Stack

If starting fresh: **Next.js 14 (App Router) + Tailwind CSS + shadcn/ui + Framer Motion**.

- Encode the design tokens above as Tailwind CSS variables (`@theme` in v4) so `bg-forest`, `text-cream`, etc. work directly.
- Use Framer Motion for the canvas slide-in (`layout` animation on the grid container) and bubble entries.
- Use a state machine library (XState or a simple reducer) to model the four phases — they map cleanly.
- Wire `CONVERSATION` and persona generation to your LLM API; keep the 850ms typing delay for perceived realism (or stream tokens).
- Wire image generation to your image model; preserve the 3-variant rotation pattern for "regenerate."
- Wire publishing to Instagram Graph API or your backend's social-post service.
