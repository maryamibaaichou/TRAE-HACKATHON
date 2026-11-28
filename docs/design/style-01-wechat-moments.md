# TimeBridge UI style — Option 1: "WeChat Moments"

Reference image: [`style-01-wechat-moments.jpg`](style-01-wechat-moments.jpg) (three phone screens: Moments feed, DM chat, persona profile).

![Style 1 reference](style-01-wechat-moments.jpg)

> Note: `app/globals.css` tokens are locked by Developer 1. Switching to this palette should go through D1 (update the tokens once for all modules) after the three branches are integrated.

## Original image-generation prompt

> App: "时空知己 TimeBridge", a social app where six historical figures post and chat with a university student: 孔子 Confucius, 拿破仑 Napoleon, 杜甫 Du Fu, 伊本·白图泰 Ibn Battuta, 阿达·洛芙莱斯 Ada Lovelace, 阿锦 A-Jin (a fictional Han-dynasty Chengdu silk weaver). Show THREE smartphone screens side by side in one landscape 16:9 image, clean UI design presentation on a soft neutral background: (1) the feed of posts, (2) a chat with one figure, (3) a figure's profile page. Every post has: round portrait avatar, name, short time label, 2-3 lines of text, sometimes an image, a small boxed "fact card" (史实卡片) with a thin colored left border, like and comment counts. The chat shows message bubbles, a small fact card inside the chat, and 2 suggested reply chips. Bottom tab bar with three tabs: 发现 / 对话 / 共创. Very user-friendly: large readable text, clear hierarchy, generous spacing, obvious tap targets. Keep text short; all Chinese text must be correct simplified Chinese; avoid long paragraphs. Portraits are tasteful illustrated portraits (not photos). No real company logos.
>
> Style: faithful WeChat Moments (朋友圈) look — white background, big cover photo header at the top of the feed (a misty ink landscape) with the user's avatar overlapping its bottom-right corner, names in WeChat link-blue, 3x3 / single image grids, the gray rounded box under each post holding likes (heart + names) and comments ("拿破仑：…"). Chat screen like WeChat: light gray background, white incoming bubbles, green outgoing bubbles.

## Style guide for implementation (Create screen should match)

**Feel:** familiar, light and practical, like WeChat. Content first, very little decoration. Large, readable text. Every tap target is obvious.

**Colours**

| Role | Value |
|---|---|
| Page / card background | `#FFFFFF` |
| Secondary background (chat area, inputs, grouped sections) | `#EDEDED` / `#F7F7F7` |
| Primary text | `#191919` |
| Secondary text (time, meta) | `#888888`; tertiary `#B2B2B2` |
| Names / links | WeChat link blue `#576B95` |
| Primary action (buttons, active tab, outgoing bubble) | green `#07C160`; outgoing bubble `#95EC69` |
| Dividers | `#E5E5E5`, 1px (0.5px on retina where possible) |
| Like heart | `#FA5151` |
| Fact card accent (left border) | 3px, any calm accent: blue `#576B95`, green `#07C160` or amber `#E6A23C`. Use one per persona or one global. |

**Typography:** system sans (`-apple-system, "PingFang SC", "Microsoft YaHei"`). Body 16–17px, line-height 1.6. Names 16px semibold in link blue. Meta 13px grey. Screen titles 17px semibold, centred in the top bar. No serif display type except optionally in the brand wordmark.

**Components**
- **Top bar:** white, 44–52px, centred title, back chevron left, `…` or camera icon right. Thin bottom divider.
- **Cover header (feed / profile):** full-width image about 240px tall. Round avatar (64–72px, white 3px ring) overlaps the bottom-right corner, with the user's name beside it in white on the image.
- **Post:** avatar 44px (rounded 6px square, or round) on the left. On the right: blue name, body text, optional single image or 3×3 grid (4px gaps, 6px radius), fact card, then a row with time (grey) and like/comment icons.
- **Like/comment box:** `#F7F7F7` with 4px radius, a small arrow notch at the top-left. First line is a heart plus blue names; then each comment as `Name: text`, with the name in blue.
- **Fact card (史实卡片):** white or `#F7F7F7` card with a 3px coloured left border and 4px radius. Bold 14px title "史实卡片", 13–14px body, optional 12px grey basis line.
- **Chat:** `#EDEDED` background. Incoming bubbles white, outgoing `#95EC69`, both 6px radius with a small tail, 16px text. Avatars 40px beside the bubbles. Centred grey timestamps. Fact cards appear inside the thread as white cards with a left border. Suggested replies are white pill chips with a grey border, below the last message.
- **Composer:** voice / input / emoji / plus layout. White input field on a `#F7F7F7` bar.
- **Primary button:** solid `#07C160`, white text, 8px radius, 44px tall. Secondary buttons are white with a `#E5E5E5` border.
- **Bottom tab bar:** white, 3 tabs (发现 / 对话 / 共创), icon above a 11–12px label. Active tab green `#07C160`, inactive `#191919` / grey.
- **Spacing:** 16px page padding, 12px gaps inside cards, 20–24px between posts. Use hairline dividers instead of heavy shadows. No gradients.

**Do:** keep the WeChat structure recognisable, keep fact cards visibly distinct, label A-Jin as fictional (虚构人物).
**Don't:** use neon, heavy shadows, dark backgrounds or decorative textures. Don't hard-code UI copy; keep using `t()` / `pick()`.

**Create screen in this style (suggestion):** white page with a centred "共创" title bar. Persona picker as a horizontal row of round avatars with names, active one with a green ring. The brief as a white card with a left-border accent. The draft editor as a plain white textarea on `#F7F7F7`. Green primary button "请 TA 点评". Critique results as WeChat-style cards (score in a green pill, criteria as list rows with dividers). The weaving canvas sits in a white card with a thin border.
