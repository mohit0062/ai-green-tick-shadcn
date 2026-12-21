---
name: AI GreenTick
version: 2
updated: 2026-12-18
source: Figma brand identity (Designs Dashboard)
colors:
  sage: "#013C22"          # brand primary
  aura: "#C4FA9F"          # secondary, highlight
  pearl: "#FAFAFA"         # light background
  coal: "#020202"          # black
  ground: "#052E25"        # dark background behind the logo
  mark-top: "#02D997"      # logo gradient, top
  mark-bottom: "#01B24F"   # logo gradient, bottom
  wordmark: "#022021"      # logo text on light
  ui-primary: "#059669"    # website buttons
  ui-primary-hover: "#047857"
  heading: "#0F172A"
  body: "#475569"
  subtle: "#64748B"
  line: "#E2E8F0"
typography:
  brand: Nuvetra           # font files not available yet
  heading: Sora
  text: Inter
radius: { control: 12px, card: 24px, pill: 999px }
logo:
  on-dark: brand/logo/ai-greentick-logo-white.svg
  on-light: brand/logo/ai-greentick-logo-colour.svg
---

# AI GreenTick design guide

One guide for every post, reel, deck, banner and web page. People and AI tools follow the same rules. If a design and this file disagree, this file wins.

## 1. The five rules that matter most

1. **Never redraw or generate the logo.** Always place the real file from `brand/logo/`. AI image tools get it wrong.
2. **Dark designs sit on `#052E25` or `#013C22`.** Light designs sit on `#FAFAFA` or white.
3. **Aura Green `#C4FA9F` is for one thing per design:** the key phrase. Only on dark.
4. **Sora for headlines, Inter for text.** No third font.
5. **One message per design.** One headline, one support line, one action.

## 2. Logo

| Use | File |
|---|---|
| Dark background | `ai-greentick-logo-white` |
| Light background | `ai-greentick-logo-colour` |
| Centred layouts, cards, packaging | `ai-greentick-stacked-white` / `-stacked-colour` |
| Small spaces, under 120 px wide | `ai-greentick-icon-on-dark` / `-icon-colour` |
| On emerald, or single-colour print | `ai-greentick-logo-mono-white` / `-mono-dark` |
| App and profile picture | `ai-greentick-app-icon` |

- SVG for web and print, PNG for tools that cannot open SVG.
- **Clear space:** half the height of the mark, on every side.
- **Minimum width:** 120 px on screen, 30 mm in print. Below that, use the icon.
- Put the logo straight on the background. No white box, glow or outline behind it.
- On photos, darken the photo under the logo first.
- Don't stretch, rotate, recolour, add shadows, or retype the name in another font.
- The old round-tick logo is retired. Replace it wherever you see it.

In text, write the name as **AI GreenTick**.

## 3. Colour

| Name | Hex | Use |
|---|---|---|
| Sage Green | `#013C22` | Brand primary: covers, banners, stationery |
| Deep Ground | `#052E25` | Behind the logo, reel end cards |
| Aura Green | `#C4FA9F` | Key phrase or one button, on dark |
| Pearl White | `#FAFAFA` | Light backgrounds |
| Dark Black | `#020202` | Rare, high-impact black |
| Mark gradient | `#02D997` → `#01B24F`, top to bottom | The logo mark only |

**Balance:** about 60% Pearl White, 30% Sage Green, 10% Aura Green across a set of designs.

**Website UI:** buttons `#059669`, hover `#047857`, mint surface `#ECFDF5`, headings `#0F172A`, body `#475569`, captions `#64748B`, borders `#E2E8F0`.

**Status only, never as brand colour:** success `#16A34A`, warning `#F59E0B`, error `#EF4444`, info `#3B82F6`.

**WhatsApp chat mockups only:** header `#075E54`, sent bubble `#D9FDD3`, wallpaper `#EFEAE2`, read ticks `#53BDEB`.

**Readable pairs:** white on Sage (12.6:1), Aura on Sage (10.5:1), Sage on Aura (10.5:1), `#475569` on white (7.6:1). Never put Aura Green text on white.

## 4. Type

Nuvetra is the brand typeface in the Figma identity. Until its files are supplied, use **Sora** and **Inter** (both in `brand/fonts/`, free licence).

Sizes for a 1080 px wide design:

| Text | Font | Size | Line height | Tracking |
|---|---|---|---|---|
| Headline | Sora Bold | 84–110 px | 1.04 | −3.5% |
| Subhead | Sora SemiBold | 48–60 px | 1.15 | −2% |
| Support line | Inter Regular | 34–38 px | 1.5 | 0 |
| Button | Sora SemiBold | 34–40 px | 1 | 0 |
| Smallest text | Inter Medium | 28 px | 1.4 | 0 |

Website: display 60/48/36, H1 46/40/32, H2 38/32/28, card title 18, body 15–16 px (desktop/tablet/mobile).

Use sentence case. Keep headlines under about 45 characters, on 2–3 lines.

## 5. Layout

| Format | Size | Margin |
|---|---|---|
| Instagram post / carousel | 1080 × 1350 | 80 px |
| Square | 1080 × 1080 | 80 px |
| Reel / story | 1080 × 1920 | 90 px |
| Link preview | 1200 × 630 | 64 px |

- **Reels:** keep text out of the top 220 px, the bottom 420 px, and the right 140 px below y = 1000. Instagram covers those areas.
- Order for dark posts: logo top left, headline, support line, button, then photo or pattern.
- Corners: 12 px on buttons and fields, 24 px on cards, full round on tags.
- Website shadows stay soft: `0 1px 2px rgb(15 23 42 / .04)`. No heavy glows.
- **Pattern:** quiet background on covers and banners. Never behind small text.

## 6. Photos

- Real-looking Indian people and workplaces: shops, clinics, agencies, offices.
- Natural skin with texture, soft window light, believable clothes. No plastic skin, no glow.
- Faces large enough to read on a phone, with a clear expression.
- Show WhatsApp on a real phone or laptop, not a floating window.
- Leave a calm, darker area for the headline.

## 7. Words

- Simple English or everyday Hinglish. Talk to a shop owner, not an engineer.
- Start from the customer's problem, then show the fix.
- Use only numbers we can prove. No invented customers, reviews or statistics.
- Don't name or show competitors.
- Closing line: **Free demo — aigreentick.com**
- Contact number on reel end cards: **97846 90987**, small, as the last line.

## 8. Making visuals with Google Flow

Flow makes the **photo or video**. The logo and all text are added **afterwards** from this kit. That is what keeps every design the same.

Add this to the end of every image prompt:

> Photorealistic, real Indian people, natural matte skin with visible pores, no glow, no beauty filter, soft natural light, shallow depth of field, muted deep-green accents in the surroundings. Calm, darker empty area at the [top / left] for a headline. No text, no letters, no logos, no captions, no watermark-like marks.

- Images are free in Flow. Videos use credits, so check the price before starting.
- For the same person in several images, make one character sheet first and attach it as a reference.
- Leave Flow's ✦ mark where it appears, and label AI-made people as AI content on Instagram.

## 9. Check before posting

- [ ] Real logo file, correct version for the background, enough clear space
- [ ] Only colours from this file
- [ ] Sora headline, Inter text, nothing under 28 px
- [ ] One key phrase in Aura Green, on dark
- [ ] Nothing important under Instagram's buttons (reels)
- [ ] Spelling, website and phone number correct
- [ ] No unproven claims, no competitor names

## 10. CSS tokens

```css
:root {
  --sage: #013c22;  --ground: #052e25;  --aura: #c4fa9f;  --pearl: #fafafa;  --coal: #020202;
  --mark-gradient: linear-gradient(180deg, #02d997, #01b24f);
  --ui-primary: #059669;  --ui-primary-hover: #047857;  --ui-mint: #ecfdf5;
  --heading: #0f172a;  --body: #475569;  --subtle: #64748b;  --line: #e2e8f0;
  --font-heading: "Sora", sans-serif;  --font-text: "Inter", sans-serif;
  --radius-control: 12px;  --radius-card: 24px;  --radius-pill: 999px;
}
```
