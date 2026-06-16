# Base UI Kit — Web Dashboard: Design System Guide

> **Purpose:** This document is the single source of truth for the Base UI Kit Web Dashboard design system.
> Claude AI reads this file to generate Figma designs that precisely match the established design language.
>
> **How to use:** Share this file at the start of a Claude conversation, then describe the screen you want.
> Example: *"Create a login form page in Figma using the design system."*

---

## File Reference

| Key | Value |
|-----|-------|
| Figma File Key | `gKmHF8aUnBa30z5UnaJywq` |
| Figma URL | https://www.figma.com/design/gKmHF8aUnBa30z5UnaJywq/ |
| Font | Pretendard (Bold, Regular) |
| Mode | Light mode |
| Last scanned | 2026-04-01 |

---

## Quick Component Node ID Reference

| Component | Node ID | Variants |
|-----------|---------|----------|
| Menu | `13105:4965` | Depth × State |
| Tab Item | `13230:32` | State (5) |
| Tab Set | `13230:90` | Tabs (2/3/4) |
| Pagination | `13192:3173` | State × Type |
| Button | `13047:1363` | type × Size × State (36) |
| Radiobutton_Item | `13065:1859` | State × Size × Check (8) |
| Radiobutton | `13110:1428` | size × check × State (8) |
| chechbox_Item | `13111:1084` | check × State × size (13) |
| chechbox | `13111:2226` | check × size (12) |
| Select | `13126:2759` | State × Size (18) |
| Tag | `13115:1940` | type × Size × State (12) |
| Toggle Switch | `13123:4366` | Select × Size × State (8) |
| Text input short | `13137:1353` | State × Size (18) |
| Search | `13141:5329` | State × Size (6) |
| Text input long | `13140:4666` | State × Size (6) |
| Date | `13133:1568` | State × Size (18) |
| Date unit | `13136:1348` | Size (3) |
| Date period unit | `13136:8794` | Size (3) |
| Table | `13176:4702` | Type (3) |
| Modal | `13183:8008` | Size (3) |
| Badge dot | `13142:3985` | Type (2) |
| Badge number | `13142:3995` | Type × Number (4) |
| Badge (label) | `13142:4011` | Type × Color × State × Size (54) |
| Infobox | `13166:2141` | Type × Size (4) |
| Tooltip short | `13147:381` | Direction × Arrow (8) |
| Tooltip long | `13147:985` | Direction × Arrow (6) |

---

## Design Tokens

### Color — Gray Scale

| Token | Hex | Usage |
|-------|-----|-------|
| `gray/0` | `#ffffff` | White, card background |
| `gray/5` | `#f5f5f5` | Page background, subtle fill |
| `gray/10` | `#eeeeee` | Divider light |
| `gray/20` | `#dddddd` | Disabled fill, light border |
| `gray/30` | `#cccccc` | Border, separator line |
| `gray/40` | `#b0b0b0` | Placeholder text |
| `gray/50` | `#999999` | Secondary / muted text |
| `gray/60` | `#7c7c7c` | Body text muted |
| `gray/70` | `#5c5c5c` | Strong muted text |
| `gray/80` | `#404040` | Active border, hover text |
| `gray/90` | `#242424` | Near-black |
| `gray/100` | `#111111` | Primary text |

### Color — Brand Primary (Blue)

| Token | Hex | Usage |
|-------|-----|-------|
| `primary/5` | `#ecf2fe` | Hover fill (light) |
| `primary/10` | `#d8e5fd` | Pressed fill (light) |
| `primary/30` | `#86aff9` | Accent, selected border light |
| `primary/50` | `#256ef4` | **Brand primary action** |
| `primary/60` | `#0b50d0` | Button hover/pressed |
| `primary/70` | `#083891` | Dark primary |
| `primary/80` | `#052561` | Darkest primary |

### Color — Semantic

| Token | Hex | Usage |
|-------|-----|-------|
| `colors/Red` | `#fb2c36` | Danger, Error, Alert |
| `colors/Red 2` | `#fef2f2` | Danger subtle background |
| `colors/Orange` | `#ff6900` | Warning |
| `colors/Orange 2` | `#fff7ed` | Warning subtle background |
| `colors/Yellow` | `#ffcc00` | Caution |
| `colors/Yellow 2` | `#fffbeb` | Caution subtle background |
| `colors/Green` | `#00a419` | Success |
| `colors/Green 2` | `#ecfcf1` | Success subtle background |
| `colors/Cyan` | `#00b8db` | Info |
| `colors/Cyan 2` | `#ecfeff` | Info subtle background |
| `colors/Blue` | `#2b7fff` | Link, Info alt |
| `colors/Blue 2` | `#eff6ff` | Link subtle background |
| `colors/Indigo` | `#5856d6` | Accent |
| `colors/Purple` | `#af52de` | Accent alt |

### Color — Alpha

| Token | Value |
|-------|-------|
| `alpha/black100` | `rgba(0,0,0,1.0)` |
| `alpha/black70` | `rgba(0,0,0,0.7)` |
| `alpha/black50` | `rgba(0,0,0,0.5)` — Modal overlay |
| `alpha/black25` | `rgba(0,0,0,0.25)` |
| `alpha/black5` | `rgba(0,0,0,0.05)` |
| `alpha/white70` | `rgba(255,255,255,0.7)` |
| `alpha/white50` | `rgba(255,255,255,0.5)` |

### Color — Semantic Tokens (Light Mode)

| Semantic Token | Resolves to | Approx. Hex |
|----------------|-------------|-------------|
| `color/fill/white` | gray/0 | `#ffffff` |
| `color/fill/gray-subtler` | gray/5 | `#f5f5f5` |
| `color/fill/gray-subtle` | gray/50 | `#999999` |
| `color/fill/disabled` | gray/20 | `#dddddd` |
| `color/fill/primary` | primary/50 | `#256ef4` |
| `color/fill/primary-subtler` | primary/5 | `#ecf2fe` |
| `color/fill/danger` | colors/Red | `#fb2c36` |
| `color/fill/warning` | colors/Orange | `#ff6900` |
| `color/fill/success` | colors/Green | `#00a419` |
| `color/text/basic` | gray/100 | `#111111` |
| `color/text/white` | gray/0 | `#ffffff` |
| `color/text/subtle` | gray/50 | `#999999` |
| `color/text/disabled` | gray/40 | `#b0b0b0` |
| `color/text/primary` | primary/50 | `#256ef4` |
| `color/text/danger` | colors/Red | `#fb2c36` |
| `color/text/warning` | colors/Orange | `#ff6900` |
| `color/text/success` | colors/Green | `#00a419` |
| `color/line/gray` | gray/30 | `#cccccc` |
| `color/line/gray-light` | gray/20 | `#dddddd` |
| `color/line/gray-dark` | gray/40 | `#b0b0b0` |
| `color/line/primary` | primary/50 | `#256ef4` |
| `color/button/primary-fill` | primary/50 | `#256ef4` |
| `color/button/primary-fill-hover` | primary/60 | `#0b50d0` |
| `color/button/disabled-fill` | gray/20 | `#dddddd` |
| `color/alpha/shadow1` | — | `rgba(0,0,0,0.05)` |
| `color/alpha/shadow2` | — | `rgba(0,0,0,0.08)` |
| `color/alpha/shadow3` | — | `rgba(0,0,0,0.12)` |

---

### Typography

- **Font family:** `Pretendard`
- **Available weights:** `Regular`, `Bold`
- **Line height:** `150%`
- **Letter spacing:** `0` (default)

#### Font Size Scale

| Token | Size | Common usage |
|-------|------|--------------|
| `text/number/1` | 12px | Caption, badge label |
| `text/number/2` | 13px | Small label |
| `text/number/3` | 15px | Body small |
| `text/number/4` | 17px | Body default |
| `text/number/5` | 19px | Body large |
| `text/number/6` | 24px | Heading medium, Tab label |
| `text/number/7` | 28px | Heading |
| `text/number/8` | 32px | Title |
| `text/number/9` | 36px | Title large |
| `text/number/10` | 40px | Display small |
| `text/number/11` | 44px | Display |
| `text/number/12` | 48px | Display large |
| `text/number/13` | 60px | Hero |
| `text/number/14` | 72px | Hero large |

---

### Spacing Scale

| Token | Value | Usage |
|-------|-------|-------|
| `space/xsmall-1` | 2px | Micro gap |
| `space/xsmall-2` | 4px | Icon-to-text gap |
| `space/xsmall-3` | 8px | Inner padding small |
| `space/small-1` | 12px | Component inner padding |
| `space/small-2` | 16px | Standard gap |
| `space/medium-1` | 20px | Section inner padding |
| `space/medium-2` | 24px | Card padding |
| `space/large-1` | 30px | Section gap |
| `space/large-2` | 36px | Large gap |
| `space/xlarge-1` | 40px | Page padding |
| `space/xlarge-2` | 48px | Section separation |
| `space/xlarge-3` | 60px | Large section separation |

---

### Border Radius Scale

| Token | Value | Usage |
|-------|-------|-------|
| `radius/xsmall` | 2px | Subtle rounding |
| `radius/small` | 4px | Tags, badges, inputs |
| `radius/medium` | 8px | Cards, dropdowns |
| `radius/large` | 12px | Modals, large cards |
| `radius/xlarge` | 20px | Pills, full rounding |

---

## Component Library

---

### 1. Menu

**Node ID:** `13105:4965` | **Figma name:** `main_menu__atomic`
**Page:** 탐색 > 메뉴

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Depth` | Variant | `0`, `1`, `2`, `3` |
| `State` | Variant | `default`, `hover`, `pressed`, `disabled` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Icon Left` | Boolean | `true` |
| `icon Right` | Boolean | `true` |
| `lable` | Text | `"main menu"` |
| `label` | Text | `"2Depth menu"` |
| `↳ Icon Left` | Instance Swap | — |
| `↳ Icon Right` | Instance Swap | — |
| `Slot` | Slot | — |

#### Usage Notes
- `Depth=0` — top-level navigation root
- `Depth=1` — primary menu item
- `Depth=2`, `Depth=3` — nested sub-items
- `State=pressed` — currently active/selected page
- `State=disabled` — unavailable menu item

---

### 2. Tab Item

**Node ID:** `13230:32` | **Figma name:** `Tab Item`
**Page:** 탐색 > 탭

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `Default`, `Hover`, `Active`, `Focus`, `Disabled` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Icon` | Boolean | `true` |
| `Badge` | Boolean | `false` |
| `Label` | Text | `"탭 레이블"` |

#### Visual Rules
| State | Text color | Bottom border |
|-------|-----------|--------------|
| Default | gray/50 `#999` | none |
| Hover | gray/80 `#404040` | 4px gray/30 |
| Active | gray/100 `#111` | 4px gray/80 |
| Focus | gray/50 | 2px gray/80 (outline) |
| Disabled | gray/30 | none, opacity 40% |

---

### 3. Tab Set

**Node ID:** `13230:90` | **Figma name:** `Tab Set`
**Page:** 탐색 > 탭

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Tabs` | Variant | `2`, `3`, `4` |

#### Usage Notes
- Contains Tab Item instances (one Active, rest Default)
- Has 1px bottom separator using gray/30 (`#cccccc`)
- For more than 4 tabs, use horizontal scroll pattern

---

### 4. Pagination

**Node ID:** `13192:3173` | **Figma name:** `pagination__atomic`
**Page:** 탐색 > 페이지네이션

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `hover`, `pressed`, `active`, `disabled` |
| `Type` | Variant | `number`, `pre`, `next`, `ellipsis` |

#### Usage Notes
- Build a pagination row with: `pre` → `number` (×N) → `next`
- Add `ellipsis` between page numbers when range is large
- `State=active` for the current page number
- `State=disabled` for `pre` on page 1 and `next` on last page

---

### 5. Button

**Node ID:** `13047:1363` | **Figma name:** `Button`
**Page:** 선택 > 버튼 (36 total variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `type` | Variant | `Primary`, `Line case`, `Ghost` |
| `Size` | Variant | `Small`, `Medium`, `Large` |
| `State` | Variant | `Default`, `hover`, `pressed`, `disabled` |

#### Usage Notes
- `Primary` — filled blue, main CTA (`color/button/primary-fill`)
- `Line case` — outlined, secondary action
- `Ghost` — text-only, tertiary action
- Pair Primary + Line case for confirm/cancel button groups

---

### 6. Radio Button — Item (Atomic)

**Node ID:** `13065:1859` | **Figma name:** `Radiobutton_Item`
**Page:** 선택 > 라디오 버튼

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `Default`, `Disabled` |
| `Size` | Variant | `Large`, `medium` |
| `Check` | Variant | `on`, `off` |

#### Usage Notes
- Use this for the radio circle indicator only
- Use `Radiobutton` (below) for the full labeled component

---

### 7. Radio Button — Group

**Node ID:** `13110:1428` | **Figma name:** `Radiobutton`
**Page:** 선택 > 라디오 버튼

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `size` | Variant | `Large`, `medium` |
| `check` | Variant | `on`, `off` |
| `State` | Variant | `default`, `disabled` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳help text` | Boolean | `true` |

---

### 8. Checkbox — Item (Atomic)

**Node ID:** `13111:1084` | **Figma name:** `chechbox_Item`
**Page:** 선택 > 체크박스 (13 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `check` | Variant | `off`, `on`, (indeterminate) |
| `State` | Variant | `Default`, `disabled` |
| `size` | Variant | `Large`, `medium` |

---

### 9. Checkbox — Group

**Node ID:** `13111:2226` | **Figma name:** `chechbox`
**Page:** 선택 > 체크박스 (12 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `check` | Variant | `off`, `on` |
| `size` | Variant | `Large`, `medium` |

#### Usage Notes
- Use `chechbox` (group) for checkbox + label together
- Use `chechbox_Item` for the checkbox indicator only

---

### 10. Select

**Node ID:** `13126:2759` | **Figma name:** `Select`
**Page:** 선택 > 셀렉트 (18 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `focused`, `completed`, `Error`, `Disabled`, `View(Read only)` |
| `Size` | Variant | `Large`, `Medium`, `Small` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"셀렉트"` |
| `Placeholder` | Text | `"필터입니다."` |
| `Alert` | Boolean | `false` |
| `Hint` | Boolean | `false` |
| `↳ Hint` | Text | hint message |

#### Usage Notes
- Show `Alert=true` + `State=Error` for validation errors
- `State=View(Read only)` for non-editable display
- `State=completed` after user has selected a value

---

### 11. Tag

**Node ID:** `13115:1940` | **Figma name:** `Tag`
**Page:** 선택 > 태그 (12 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `type` | Variant | `Filter`, `Action` |
| `Size` | Variant | `Large`, `Medium` |
| `State` | Variant | `Default`, `Hover`, `Pressed` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Delete` | Boolean | `true` |

#### Usage Notes
- `type=Filter` — toggleable filter chip
- `type=Action` — removable label (e.g., in search bar, form chip)
- `Delete=true` shows ✕ remove button

---

### 12. Toggle Switch

**Node ID:** `13123:4366` | **Figma name:** `Toggle Switch`
**Page:** 선택 > 토글 스위치 (8 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Select` | Variant | `on`, `off` |
| `Size` | Variant | `Large`, `medium` |
| `State` | Variant | `Default`, `Disabled` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Icon` | Boolean | `true` |
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"토글"` |

---

### 13. Text Input — Short

**Node ID:** `13137:1353` | **Figma name:** `Text input short`
**Page:** 입력 > 인풋 (18 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `focused`, `completed`, `Error`, `Disabled`, `View(Read only)` |
| `Size` | Variant | `Large`, `Medium`, `Small` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"텍스트"` |
| `Placeholder` | Text | `"내용을 입력하세요."` |
| `Alert` | Boolean | `false` |
| `Hint` | Boolean | `false` |
| `↳ Hint` | Text | helper text |
| `Icon` | Boolean | `false` |
| `↳ Alert Text` | Text | `"메시지를 입력해 주세요."` |

---

### 14. Search Input

**Node ID:** `13141:5329` | **Figma name:** `Search`
**Page:** 입력 > 인풋 (6 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `focused`, `completed`, `Error`, `Disabled`, `View(Read only)` |
| `Size` | Variant | `Large` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"검색"` |
| `Placeholder` | Text | `"내용을 입력하세요."` |
| `Mic` | Boolean | `true` |

---

### 15. Text Input — Long (Textarea)

**Node ID:** `13140:4666` | **Figma name:** `Text input long`
**Page:** 입력 > 인풋 (6 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `focused`, `completed`, `Error`, `Disabled`, `View(Read only)` |
| `Size` | Variant | `Large` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"텍스트"` |
| `Placeholder` | Text | `"내용을 입력하세요."` |
| `Alert` | Boolean | `false` |
| `Hint` | Boolean | `true` |
| `Counter` | Boolean | `true` |
| `↳ Alert Text` | Text | error message |

---

### 16. Date Picker

**Node ID:** `13133:1568` | **Figma name:** `Date`
**Page:** 입력 > 날짜 (18 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `State` | Variant | `default`, `focused`, `completed`, `Error`, `Disabled`, `View(Read only)` |
| `Size` | Variant | `Large`, `Medium`, `Small` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Boolean | `true` |
| `↳ Label` | Text | `"날짜"` |
| `Placeholder` | Text | `"YYYY.MM.DD."` |
| `Alert` | Boolean | `false` |
| `Hint` | Boolean | `false` |
| `Icon` | Boolean | `true` |

---

### 17. Date Unit

**Node ID:** `13136:1348` | **Figma name:** `Date unit`
**Page:** 입력 > 날짜

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Size` | Variant | `Large`, `Medium`, `Small` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Unit Label` | Boolean | `true` |
| `Message` | Boolean | `false` |

---

### 18. Date Period Unit

**Node ID:** `13136:8794` | **Figma name:** `Date period unit`
**Page:** 입력 > 날짜

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Size` | Variant | `Large`, `Medium`, `Small` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Unit Label` | Boolean | `true` |
| `Message` | Boolean | `false` |
| `↳ Unit Label` | Text | `"/"` |

#### Usage Notes
- Used for date range inputs (start date ~ end date)
- The `"/"` separator sits between two `Date unit` components

---

### 19. Table

**Node ID:** `13176:4702` | **Figma name:** `Table`
**Page:** 레이아웃 > 표

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Type` | Variant | `title`, `body`, `free` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `contents` | Text | `""` |
| `Slot` | Slot | — |

#### Usage Notes
- `Type=title` — header row (bold label)
- `Type=body` — standard data row
- `Type=free` — custom cell with `Slot` for any content
- Compose multiple Table rows in a vertical auto-layout frame

---

### 20. Modal

**Node ID:** `13183:8008` | **Figma name:** `modal`
**Page:** 레이아웃 > 모달

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Size` | Variant | `small`, `medium`, `large` |

#### Usage Notes
- `Size=small` — confirmation dialog (Yes/No)
- `Size=medium` — form modal
- `Size=large` — complex content, data tables inside modal
- Always add `alpha/black50` overlay behind the modal
- Center modal on the viewport

---

### 21. Badge — Dot

**Node ID:** `13142:3985` | **Figma name:** `badge__dot`
**Page:** 안내 > 뱃지

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Type` | Variant | `primary`, `new` |

#### Usage Notes
- Small circular indicator for unread/new states
- `Type=new` — red dot for notifications

---

### 22. Badge — Number

**Node ID:** `13142:3995` | **Figma name:** `badge__number`
**Page:** 안내 > 뱃지

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Type` | Variant | `primary`, `new` |
| `Number` | Variant | `0-9`, `10-999` |

#### Usage Notes
- `Number=0-9` — single digit (circular)
- `Number=10-999` — multi-digit (pill shape)

---

### 23. Badge — Label

**Node ID:** `13142:4011` | **Figma name:** `badge`
**Page:** 안내 > 뱃지 (54 total variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Type` | Variant | `outline`, `solid`, `solid-pastel` |
| `Color` | Variant | `primary`, `secondary`, `tertiary`, `point`, `danger`, `warning`, `success`, `info` |
| `State` | Variant | `default`, `disabled` |
| `Size` | Variant | `large`, `medium` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Label` | Text | `"Label"` |

#### Usage Notes
- `outline` — bordered, transparent background
- `solid` — filled with color
- `solid-pastel` — light pastel fill (subtle)
- Use `Color=danger` for error status, `Color=success` for success status

---

### 24. Infobox

**Node ID:** `13166:2141` | **Figma name:** `Infobox`
**Page:** 안내 > 인포박스

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Type` | Variant | `Primary`, `Secondary` |
| `Size` | Variant | `Default`, `Slim` |

#### Usage Notes
- `Type=Primary` — prominent info block (e.g., system notice)
- `Type=Secondary` — subtle supplemental info
- `Size=Slim` — compact inline message
- `Size=Default` — full-height with icon and title

---

### 25. Tooltip — Short

**Node ID:** `13147:381` | **Figma name:** `tooltip _ short`
**Page:** 안내 > 툴팁 (8 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Direction` | Variant | `top`, `bottom`, `Right`, `Left` |
| `Arrow` | Variant | `Left`, `Center`, `Right` |

#### Usage Notes
- Short tooltip for brief labels (1–2 lines)
- Position: set `Direction` relative to the trigger element
- `Arrow` aligns the pointer within the tooltip

---

### 26. Tooltip — Long

**Node ID:** `13147:985` | **Figma name:** `tooltip _ long`
**Page:** 안내 > 툴팁 (6 variants)

#### Variant Properties
| Property | Type | Options |
|----------|------|---------|
| `Direction` | Variant | `top`, `bottom` |
| `Arrow` | Variant | `Left`, `Center`, `Right` |

#### Component Properties
| Property | Type | Default |
|----------|------|---------|
| `Info icon` | Boolean | `true` |
| `Text` | Text | *(long description text)* |

#### Usage Notes
- Long tooltip for multi-line descriptions (up to ~150 characters)
- `Info icon=true` shows an ℹ️ icon beside the tooltip content
- Do not include interactive elements inside a tooltip

---

## Creating Figma Screens with Claude

### Claude's Standard Workflow

When asked to create a screen, Claude will:

1. Read this document for available components and tokens
2. Use the `use_figma` tool with `fileKey: "gKmHF8aUnBa30z5UnaJywq"`
3. Navigate to (or create) the target page
4. Instantiate components using their node IDs
5. Set variant and text properties on each instance
6. Apply auto-layout and spacing from the design token scale

### Code Pattern for Component Instances

```javascript
// 1. Get the component set
const compSet = figma.getNodeById('NODE_ID_HERE');

// 2. Find the correct variant
const variant = compSet.children.find(c =>
  c.name.includes('State=Default') && c.name.includes('Size=Large')
);
// Or use the first/default variant:
const variant = compSet.defaultVariant || compSet.children[0];

// 3. Create an instance
const instance = variant.createInstance();

// 4. Set properties (use property keys from componentPropertyDefinitions)
const defs = compSet.componentPropertyDefinitions;
const labelKey = Object.keys(defs).find(k => k.startsWith('Label'));
const stateKey = Object.keys(defs).find(k => k.startsWith('State'));
instance.setProperties({
  [labelKey]: 'My Custom Label',
  // [stateKey]: 'Active'  // only if overriding state
});

// 5. Add to a frame
myFrame.appendChild(instance);
```

### Color Values for Custom Elements

```javascript
const C = {
  // Gray scale
  gray100:  { r:17/255,  g:17/255,  b:17/255  }, // #111111
  gray80:   { r:64/255,  g:64/255,  b:64/255  }, // #404040
  gray50:   { r:153/255, g:153/255, b:153/255 }, // #999999
  gray30:   { r:204/255, g:204/255, b:204/255 }, // #cccccc
  gray10:   { r:238/255, g:238/255, b:238/255 }, // #eeeeee
  gray5:    { r:245/255, g:245/255, b:245/255 }, // #f5f5f5
  white:    { r:1,       g:1,       b:1       }, // #ffffff
  // Brand
  primary:  { r:37/255,  g:110/255, b:244/255 }, // #256ef4
  // Semantic
  danger:   { r:251/255, g:44/255,  b:54/255  }, // #fb2c36
  warning:  { r:255/255, g:105/255, b:0       }, // #ff6900
  success:  { r:0,       g:164/255, b:25/255  }, // #00a419
};

// Font
const FONT_BOLD    = { family: 'Pretendard', style: 'Bold' };
const FONT_REGULAR = { family: 'Pretendard', style: 'Regular' };
await figma.loadFontAsync(FONT_BOLD);
await figma.loadFontAsync(FONT_REGULAR);
```

### Layout Principles

- **Auto-layout** for all containers (VERTICAL or HORIZONTAL)
- **Page padding:** 40px desktop, 24px tablet, 16px mobile
- **Content max-width:** 1440px (full), 1200px (content area)
- **Card padding:** 24px
- **Section gap:** 32–48px
- **Component gap:** 8–16px

---

## Common Screen Patterns

### Form Page
```
Page Header (title + description)
  ↓ 40px gap
Form Section (card, padding 24px)
  ├── Text input short (label + field)
  ├── Select (dropdown)
  ├── Date picker
  ├── Text input long (textarea)
  └── Radio button group
  ↓ 24px gap
Button row (Primary + Line case, right-aligned)
```

### Data Table Page
```
Page Header + Tab Set (if multiple views)
  ↓ 24px gap
Filter Row (Search + Select + Tag chips)
  ↓ 16px gap
Table
  ├── Table (Type=title) — header
  ├── Table (Type=body) × N rows
  └── Badge/Toggle inside rows as needed
  ↓ 24px gap
Pagination row (pre + numbers + next)
```

### Dashboard Page
```
Left Sidebar: Menu (Depth=0 and Depth=1)
Main Content:
  ├── Tab Set (section navigation)
  ├── Data cards (with Badge number)
  ├── Table section
  └── Modal (triggered on row click, Size=medium)
Tooltips on icon buttons
```

---

## Layout Patterns — WMS Basic Table Page

> **Source frame:** `13176:4846` · Page: 패턴 · Canvas size: 1920 × 1080px
> This is the reference layout for any WMS-style data management page.
> All coordinates below are **relative to their parent container** unless labeled "(abs)".

### Visual Structure

```
┌─────────────────────────────────────────────────────────────────┐
│  Sidebar           │  Header                                     │
│  [0,0 · 300×1080]  │  [300,0 · 1620×52]           [User/Logout] │
│                    ├─────────────────────────────────────────────┤
│  main_menu__       │  Content Area [300,52 · 1620×1028]          │
│  dropdown          │                                             │
│                    │    Page Title  [40,40]                      │
│                    │                                             │
│                    │  ┌─ Table Card [40,128 · 1540×860] ────────┐│
│                    │  │  Toolbar [0,0 · 1540×48]               ││
│                    │  │  [Sel1][Sel2][Sel3][Search ──────] [CTA]││
│                    │  │                                         ││
│                    │  │  Table Header [0,68 · 1540×40]         ││
│                    │  │  Row × 13     [0,108 · 1540×48]        ││
│                    │  │  …                                      ││
│                    │  │                     Pagination [468,820] ││
│                    │  └──────────────────────────────────────────┘│
└────────────────────┴─────────────────────────────────────────────┘
```

### Zone-by-Zone Specs

#### Sidebar
| Property | Value |
|----------|-------|
| Component | Menu · `13105:4965` |
| Position | x=0, y=0 |
| Size | 300 × 1080px (fixed width, full height) |
| Variant | `Depth=0/1/2/3`, `State=default/pressed` |

#### Header Bar
| Property | Value |
|----------|-------|
| Position (abs) | x=300, y=0 |
| Size | 1620 × 52px |
| Background | white (`gray/0`) |
| Bottom border | 1px `gray/20` |
| User/logout area | right-aligned · x=1436 (within header), y=6, 144×40 |

#### Content Area
| Property | Value |
|----------|-------|
| Position (abs) | x=300, y=52 |
| Size | 1620 × 1028px |
| Padding left/right | 40px |
| Padding top | 40px |

**Page Title**
- Position within content: x=40, y=40
- Size: ~238 × 48px (auto-width)
- Text style: `heading/large` (32px Pretendard Medium)
- Color: `color/text/basic` = gray/100

#### Table Card
| Property | Value |
|----------|-------|
| Position within content | x=40, y=128 |
| Size | 1540 × 860px |
| Background | white |
| Border | 1px `gray/20`, radius 4px |

**Toolbar Row** (y=0 within table card, h=48)

| Slot | Component | x offset | Width | Notes |
|------|-----------|----------|-------|-------|
| Filter Select 1 | Select · `13126:2759` | 0 | 160px | `Size=Medium` |
| Filter Select 2 | Select · `13126:2759` | 172 | 160px | `Size=Medium` |
| Filter Select 3 | Select · `13126:2759` | 344 | 160px | `Size=Medium` |
| Search Input | Search · `13141:5329` | 503 | 300px | `Size=Medium` |
| CTA Button | Button · `13047:1363` | **1412 (right-align)** | 128px | `type=Primary, Size=Small` + 3dcube icon |

> **Right-align rule:** CTA button sits at x=1412 within the 1540px card (1540−128=1412).
> Gap between search and CTA is free space — do not fill with extra components.

**Table Area** (y=68 within table card)

| Zone | y offset | Height | Component |
|------|----------|--------|-----------|
| Column header row | 0 | 40px | Table · `Type=title` |
| Data row 1 | 40 | 48px | Table · `Type=body` |
| Data row 2–N | +48 each | 48px | Table · `Type=body` |
| (max visible rows) | — | ~13 rows | fills 712px total area |

**Pagination** (within table card)

| Property | Value |
|----------|-------|
| Position | x=468, y=820 |
| Size | 604 × 40px |
| Component | Pagination · `13192:3173` |
| Alignment | Horizontally centered: (1540 − 604) / 2 ≈ 468px from left |

### Exact Absolute Coordinates (from frame origin 0,0)

| Element | x | y | w | h |
|---------|---|---|---|---|
| Sidebar | 0 | 0 | 300 | 1080 |
| Header bar | 300 | 0 | 1620 | 52 |
| User/logout | 1736 | 6 | 144 | 40 |
| Content area | 300 | 52 | 1620 | 1028 |
| Page title | 340 | 92 | ~238 | 48 |
| Table card | 340 | 180 | 1540 | 860 |
| Toolbar row | 340 | 180 | 1540 | 48 |
| Filter Select 1 | 340 | 180 | 160 | 48 |
| Filter Select 2 | 512 | 180 | 160 | 48 |
| Filter Select 3 | 684 | 180 | 160 | 48 |
| Search input | 843 | 180 | 300 | 48 |
| CTA button | 1752 | 180 | 128 | 48 |
| Table header | 340 | 248 | 1540 | 40 |
| Table rows (×13) | 340 | 288 | 1540 | 48 each |
| Pagination | 808 | 1000 | 604 | 40 |

### use_figma Code Pattern

```javascript
// ── WMS Basic Table Page Layout ────────────────────────────────────────
const page = figma.currentPage;
const frame = figma.createFrame();
frame.name = '기본 테이블 페이지';
frame.resize(1920, 1080);
frame.fills = [{ type: 'SOLID', color: { r: 0.96, g: 0.96, b: 0.96 } }];

// 1. Sidebar
const menuSet = figma.getNodeById('13105:4965');
const menuVariant = menuSet.children.find(c => c.name.includes('Depth=0'));
const sidebar = menuVariant.createInstance();
sidebar.resize(300, 1080);
sidebar.x = 0; sidebar.y = 0;
frame.appendChild(sidebar);

// 2. Right panel frame (header + content)
const rightPanel = figma.createFrame();
rightPanel.resize(1620, 1080);
rightPanel.x = 300; rightPanel.y = 0;
rightPanel.fills = [];
frame.appendChild(rightPanel);

// 3. Header bar (52px tall)
const header = figma.createFrame();
header.resize(1620, 52);
header.x = 0; header.y = 0;
header.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
// add 1px bottom stroke: gray/20
rightPanel.appendChild(header);

// 4. Content area
const content = figma.createFrame();
content.resize(1620, 1028);
content.x = 0; content.y = 52;
content.fills = [];
rightPanel.appendChild(content);

// 5. Page title (text node)
await figma.loadFontAsync({ family: 'Pretendard', style: 'Medium' });
const title = figma.createText();
title.characters = '페이지 제목';
title.x = 40; title.y = 40;
content.appendChild(title);

// 6. Table card frame
const tableCard = figma.createFrame();
tableCard.resize(1540, 860);
tableCard.x = 40; tableCard.y = 128;
tableCard.fills = [{ type: 'SOLID', color: { r: 1, g: 1, b: 1 } }];
tableCard.cornerRadius = 4;
content.appendChild(tableCard);

// 7. Filter Selects (x=0, 172, 344) + Search (x=503) + CTA (x=1412)
const selectSet = figma.getNodeById('13126:2759');
const selectVariant = selectSet.children.find(c => c.name.includes('Medium'));
[0, 172, 344].forEach(xPos => {
  const sel = selectVariant.createInstance();
  sel.resize(160, 48);
  sel.x = xPos; sel.y = 0;
  tableCard.appendChild(sel);
});

const searchSet = figma.getNodeById('13141:5329');
const searchVariant = searchSet.children.find(c => c.name.includes('Medium'));
const searchInst = searchVariant.createInstance();
searchInst.resize(300, 48);
searchInst.x = 503; searchInst.y = 0;
tableCard.appendChild(searchInst);

const btnSet = figma.getNodeById('13047:1363');
const btnVariant = btnSet.children.find(c => c.name.includes('Primary') && c.name.includes('Small'));
const cta = btnVariant.createInstance();
cta.resize(128, 48);
cta.x = 1412; cta.y = 0;
tableCard.appendChild(cta);

// 8. Table rows
const tableSet = figma.getNodeById('13176:4702');
const tableTitle = tableSet.children.find(c => c.name.includes('title'));
const tableBody  = tableSet.children.find(c => c.name.includes('body'));
const headerRow = tableTitle.createInstance();
headerRow.resize(1540, 40);
headerRow.x = 0; headerRow.y = 68;
tableCard.appendChild(headerRow);
for (let i = 0; i < 13; i++) {
  const row = tableBody.createInstance();
  row.resize(1540, 48);
  row.x = 0; row.y = 108 + i * 48;
  tableCard.appendChild(row);
}

// 9. Pagination (centered: (1540-604)/2 = 468)
const pgSet = figma.getNodeById('13192:3173');
const pgVariant = pgSet.defaultVariant || pgSet.children[0];
const pg = pgVariant.createInstance();
pg.x = 468; pg.y = 820;
tableCard.appendChild(pg);
```

---

## Updating This Document

### When to Update
- A new component is added to the Figma file
- Variant options or component properties change
- Design tokens (colors, spacing, typography) are updated
- Layout rules or patterns change

### How to Update

**Update a specific component:**
> *"Rescan the Button component and update the DESIGN_SYSTEM.md"*

Claude will:
1. Call `use_figma` to get the latest variant data for that component
2. Update the relevant section in this file
3. Note what changed

**Full rescan:**
> *"Regenerate the full DESIGN_SYSTEM.md from Figma"*

Claude will rescan all 26 component sets and regenerate the entire document.

### Partial Update Example
If you changed the Tag component to add a new `Size=XSmall` variant:
1. Tell Claude: *"The Tag component now has a Size=XSmall variant. Update the doc."*
2. Claude rescans `13115:1940` and updates section 11.

---

*Generated: 2026-04-01*
*Figma File: `gKmHF8aUnBa30z5UnaJywq`*
*Components scanned: 26 component sets across 16 categories*
