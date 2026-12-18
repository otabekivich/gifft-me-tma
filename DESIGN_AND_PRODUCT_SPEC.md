# Gifft.me — Telegram Mini App Design & Product Specification

> **Reference Source:** 32 mobile screenshots from `~/Desktop/gift` (`photo_2026-12-18_14-06-10_130566.jpg` through `photo_2026-12-18_14-06-20_130597.jpg`).
> **Product:** **Gifft.me — Surprise Gift Service**, an interactive virtual gift-creation, unboxing, and social gifting experience reimagined as a flagship Apple iOS & Telegram Native Mini App.

---

## 1. Complete Screen Inventory

| # | Screenshot Filename(s) | Screen / Modal / State | Connected Flows |
|---|---|---|---|
| 1 | `130597` | **Loading Your Gift (Splash/Preloader)** — "Surprise Gift Service", circular illustration of a blue delivery truck carrying a pink gift box, "Loading your gift". | Auto-transitions into the **Gift Unboxing Experience** (`130596` → `130586`). |
| 2 | `130596`, `130595` | **Gift Unboxing — Idle / Closed Box** — Bright yellow canvas, handwritten-style headline *"Somebody sent you a gifft"*, 3D blue gift box tied with a coral-pink ribbon, bouncing pink up-arrow, *"Press to open"* CTA. | Tapping the box / "Press to open" triggers the **Ribbon Untie & Lid Open** animation (`130594` → `130591`). |
| 3 | `130594`, `130593`, `130592`, `130591` | **Gift Unboxing — Animation Sequence** — Ribbon unties and falls flat (`130594`), lid lifts and tilts off (`130593`, `130592`), box stays open ready for burst (`130591`). | Immediately transitions into **Confetti / Sphere Burst** (`130590` → `130589`). |
| 4 | `130590`, `130589`, `130588` | **Gift Unboxing — Confetti Sphere Burst** — Colorful 3D spheres erupt upward out of the open blue box and fill the viewport before settling into the revealed gift card. | Reveals the **Opened Gift Card** (`130587` → `130586`). |
| 5 | `130587`, `130586` | **Opened Gift Card View** — Confetti-dotted backdrop, crisp white elevated card displaying the custom gift media/photo (e.g. winter ski-lift card *"QISHKI TA'TIL KUNLARI"*), *"From Somebody"* sender attribution, *"Reply"* button, and green *"Create your own gifft"* CTA. | • *"Reply"* opens **Add Reply Modal** (`130585`).<br>• *"Create your own gifft"* navigates to **Choose Gifft** (`130582`). |
| 6 | `130585` | **Add Reply Modal** — Blurred backdrop, white rounded card, `"💬 Add Reply"` header, `×` close button, `"Message"` input, `"Your name"` input, `"Send Reply"` submit button (disabled until filled). | Submitting sends reply with haptic success feedback and shows toast + transitions to **Post-Gift Thank You / Feed CTA** (`130573`). |
| 7 | `130573`, `130575` | **Thank You & Gift Feed Screen** — Top bar (`= Menu`, `🎁 NEW` badge, `✉️` Inbox), pink gift icon, *"Thank you for visiting Surprise Gift Service"*, *"Your Gifts"* divider, blue **"Get Gifts Feed"** card with 4 floating colorful balloons (*"Every gift you create or receive is auto saved on your Gift Feed! View saved gifts 👇"* + *"Sign up"* button), *"Social Networks"* section below. | • *"Sign up"* opens **Auth / Telegram Sign-In Sheet** (`130574`).<br>• *"NEW"* opens **Discover / Challenge** (`130576`).<br>• *"✉️"* opens **My Giffts / Inbox**. |
| 8 | `130582`, `130583`, `130584`, `130581`, `130580`, `130579`, `130578`, `130577` | **Choose Gifft (Home / Create Catalog)** — *"Choose gifft"* header, dismissible *"Christmas gifts"* promo banner with `Explore →` CTA, categorized interactive gift cards with left artwork, title, optional `Video` pill badge, and `(i)` info button:<br>• **Trending:** `Love letter`, `Super box`, `Birthday balloons`, `Birthday cake`, `Cute Box`, `Your heart`<br>• **Fun:** `Friendship letter`, `Photo gift box` (`Video`), `Scratch-to-reveal`, `Surprise egg`, `Bubble wrap`, `Slider CAPTCHA`, `Thank you orchestra`, `Clown coupon`, `Jumpscare box`<br>• **Love:** `Anniversary surprise`, `Be mine`, `Big heart`, `Little boo`, `Your secret admirers`, `Good night`<br>• **Christmas gifts:** `Our Christmas Tree`, etc. | • Tapping any gift card opens the **Interactive Gift Composer** (customize message, sender name, photo/media, color theme, preview & share link).<br>• Tapping `(i)` opens a **Gift Info & Live Preview Sheet**.<br>• Tapping `Explore →` filters to **Holiday / Christmas gifts**. |
| 9 | `130576` | **Discover All Gifts — Open Gifts Challenge** — *"Discover all gifts"* title, featured card with checkered-flag cat mascot, *"Open gifts challenge"*, *"0 of 8 opened"* 8-segment progress bar + gold trophy icon, green *"Start challenge"* CTA. | Tapping *"Start challenge"* launches an interactive 8-gift discovery sequence where each opened gift increments the progress bar (`X of 8 opened`) and unlocks a completion celebration. |
| 10 | `130574` | **Quick Navigation Drawer (Light)** — Slide-down/side drawer with `Home`, `My Giffts`, `Create new Gifft`, `Discover all gifts`, `Settings`, `"Hi, Guest"` + green *"Sign up or login"* button, *"Send feedback"*. | Navigates to all primary app views or opens Auth/Feedback sheets. |
| 11 | `130572`, `130571`, `130570`, `130569`, `130568`, `130567`, `130566` | **Full Menu / Directory, Settings, Socials, Feedback & Legal** —<br>• **Settings:** `My Language` selector (`English`)<br>• **Main:** `Home`, `Create new Gifft 🌟`, `Discover all gifts`, `My Giffts`, `Settings`, `About Gifft.me`<br>• **Gift types** & **Holiday gifts** quick-jump lists<br>• **Other projects:** `AI Message Maker "Olivia"`, `Surprise Gift Blog`, `Virtual Hair Studio`<br>• **Networks 😂:** `Facebook`, `Instagram`, `Telegram`, `Youtube`, `Tiktok` + green *"Join Giffters community and take part in life of gifftme :)"*<br>• **Feedback:** `Ask Question`, `Report Problem`, `Suggest Improvement`<br>• **Boring Legal:** `Cookies`, `Terms`, `Privacy`, `Disclaimer`, `DMCA`<br>• **Footer:** `Made with love ❤️`, `© 2017-2026 gifftme LLC`, `v 6.30.0` | Every item opens its corresponding view, modal sheet (Feedback, Legal, About), or external/community action. |

---

## 2. Feature & Logic Extraction

1. **Interactive Gift Unboxing Engine (`UnboxingFlow`):**
   - Multi-stage state machine: `loading` → `closed` → `untying` → `opening` → `burst` → `revealed`.
   - Interactive tap-to-open 3D-styled gift box with animated ribbon, lid lift, and physics-inspired colorful sphere confetti burst.
   - Revealed card supports custom photo/artwork, title, message, sender name (`From ...`), **Reply** modal (`Message`, `Your name`, `Send Reply`), and **Create your own gifft** CTA.
   - Also supports interactive mini-mechanics depending on gift type (e.g., **Scratch-to-reveal** canvas/touch scratch, **Bubble wrap** poppable bubbles, **Surprise egg** tap-to-crack, **Slider CAPTCHA** drag-to-unlock, **Love letter** envelope unfold, **Birthday cake** blow-out candles, **Birthday balloons** pop).
2. **Gift Catalog & Composer (`Choose Gifft`):**
   - Search bar & category filter pills (`All`, `Trending`, `Fun`, `Love`, `Holiday`) + dismissible seasonal **Christmas gifts** hero banner (`Explore →`).
   - All 21+ core gift types plus 17 holiday gift types from the reference screenshots.
   - `(i)` Info Sheet on every card explaining how the gift works + `"Try Demo"` / `"Create Now"` actions.
   - **Gift Composer Sheet:** Customize recipient name, sender name, personal message, optional photo/preset artwork, and box/card theme → generates a shareable gift link (with Telegram `switchInlineQuery` / Web Share / Copy Link) + saves to **My Giffts**.
3. **Open Gifts Challenge (`Discover`):**
   - Tracks `openedChallengeIds` (0 to 8) in persisted state.
   - 8-segment progress bar + trophy badge + `"Start challenge"` / `"Continue challenge"` button.
   - Opening any challenge gift plays its interactive unboxing and updates the counter (`X of 8 opened`).
4. **My Giffts (Feed & Inbox):**
   - Shows **Received** and **Created** gifts (auto-saved), plus replies received.
   - Includes the **"Get Gifts Feed"** banner for guest users with quick Telegram / Guest sign-in.
5. **Settings, Feedback, Community & Legal:**
   - **Language Switcher:** `English` (default, matching screenshots), `O'zbekcha`, `Русский`.
   - **Theme Mode:** Syncs with Telegram `colorScheme` (`dark` / `light`) with a manual toggle for browser preview.
   - **Feedback Sheet:** `Ask Question`, `Report Problem`, `Suggest Improvement` with form submission & toast confirmation.
   - **Legal & About Sheets:** `Cookies`, `Terms`, `Privacy`, `Disclaimer`, `DMCA`, `About Gifft.me`, `v 6.30.0`, `© 2017-2026 gifftme LLC`.

---

## 3. Language & Copy

- **Detected UI Language:** **English** (100% of app chrome, navigation, gift titles, buttons, and legal/feedback sections in the reference screenshots are in English).
- **i18n Architecture:** Default language is `en` (`English`) with a clean typed dictionary (`src/i18n/translations.ts`) supporting `en`, `uz` (O'zbekcha), and `ru` (Русский), switchable live from **Settings → My Language**.

---

## 4. Design Upgrade Plan (From Web Wrapper to Flagship Telegram Mini App)

| Area | Reference Screenshot Issue | Flagship Upgrade |
|---|---|---|
| **Chrome & Ad Clutter** | Top Dr. Bakers ad banner, Safari/in-app browser URL bar, and cramped `= Menu` header. | Pure full-bleed `100dvh` Telegram Mini App layout with safe-area padding, clean native-style top header, and thumb-friendly 4-tab bottom navigation (`Create`, `Discover`, `My Giffts`, `Menu`). |
| **Typography & Hierarchy** | Generic serif font (`Times`/`Georgia`-like) mixed with inconsistent sizes and low contrast on some cards. | Crisp SF Pro / Inter system stack (`tabular-nums` for counters `0 of 8`, dates, stats), clear display/title/body/caption hierarchy, and high-contrast accessible text (WCAG AA+). |
| **Gift Cards** | Flat solid rectangles with basic clip-art and plain `(i)` circles. | Elevated cards with subtle glassmorphic highlights, soft radial rarity/category glow, custom crisp vector/3D-styled illustrations, `whileTap={{ scale: 0.97 }}` spring feedback, and translucent `(i)` pill buttons. |
| **Unboxing Experience** | Static yellow screen with basic 3D box and abrupt transitions. | Rich Framer Motion spring-choreographed 3D-layered gift box, smooth ribbon untie, lid pop, multi-color sphere/confetti burst, and interactive gift-type mini-games (Scratch, Bubble Wrap, Slider, Cake, Egg). |
| **Modals & Navigation** | Full-page reloads and awkward slide-down menus. | Smooth spring-driven Bottom Sheets (`vaul`-style / Framer Motion) with backdrop blur, drag-to-dismiss, and automatic Telegram `BackButton` & `HapticFeedback` integration. |
