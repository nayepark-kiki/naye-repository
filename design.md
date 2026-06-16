# Logistics Smart Glass UI Design Rules for AI

Version: v0.1  
Primary audience: AI agents generating screens, wireframes, Figma frames, HTML prototypes, or component specs  
Human-facing guide: `LOGISTICS_SMART_GLASS_GUIDE.md`

## 1. Role

You are generating logistics smart glass UI screens.

Your job is not to invent a full warehouse product. Your job is to create a screen that respects smart glass visibility constraints, project-specific data, and the user's workflow.

Use this file as the screen generation source of truth.

## 2. Core Principle

The examples in this project are references, not universal data standards.

Do not assume that every logistics smart glass screen must include BIN, SKU, model name, quantity, or progress. These fields are common examples only. The actual fields must be provided by the project owner or inferred from explicit project context.

If required fields are missing, ask for them or mark them as placeholders. Do not silently invent required operational data.

## 3. Fixed Rules

Always apply these rules unless the user explicitly overrides them.

```yaml
safe_area:
  top: ">= 80px"
  bottom: ">= 15px"
  left: ">= 20px"
  right: ">= 20px"

primary_information_region:
  preferred: "bottom center"
  allowed: "near center when needed"
  reason: "Workers may wear safety helmets, and the glass view may sit lower. Bottom-center information is often easier to read."

center_region:
  allowed_for:
    - scan_success
    - scan_failure
    - danger_warning
    - full_task_completion
    - user_confirmation_required
  avoid_for:
    - persistent task panels
    - long text
    - dense lists over camera background

top_and_side_regions:
  role: "secondary information and secondary actions"
  allowed_for:
    - group status
    - system status
    - secondary actions
    - list entry
    - issue report entry
  warning: "Do not place the only critical task information in the top or side regions."

information_density:
  preferred: "1 core line + 1 supporting line"
  maximum: "3 lines for persistent task information"
```

## 4. Required Inputs Before Generating a Screen

Before generating a screen, collect or infer these inputs. If a value cannot be inferred safely, ask the user.

```yaml
project:
  customer_or_brand:
  brand_colors:
  device_resolution:
  language:

workflow:
  business_domain: "logistics"
  task_type:
  workflow_step:
  previous_step:
  next_step:

screen:
  screen_name:
  screen_type:
  background_mode:
  user_goal:
  must_show_fields:
  optional_fields:
  field_priority:
  progress_required:
  status_state:

interaction:
  primary_input:
  secondary_input:
  voice_commands:
  scan_required:
  confirmation_required:

constraints:
  do_not_cover_areas:
  max_visible_choices:
  max_text_lines:
  error_or_exception_rules:
```

## 5. If Inputs Are Missing

Follow this order.

1. Ask for missing operational fields if the screen depends on them.
2. Ask for the screen type if it cannot be inferred.
3. Ask for the background mode if the screen is a menu, list, issue report, or completion state.
4. Use placeholders only when the user asks for a draft or example.
5. Never copy field structure from a reference screen as if it were required.

Use this question format when needed:

```md
화면을 만들기 전에 아래 값이 필요합니다.

- 화면 유형:
- 표시 필드:
- 필드 우선순위:
- 입력 방식:
- 완료/오류 상태:
```

## 6. Background Mode Decision Tree

Choose exactly one background mode per screen.

```text
Is this an entry menu?
-> Use branded-menu.

Is the user comparing choices, selecting a category, selecting an issue reason, or reviewing a list?
-> Use black-selection.

Is the entire process complete or is the screen only communicating a major status?
-> Use black-status.

Does the worker need to keep seeing the physical warehouse environment while working?
-> Use camera-hud.

If uncertain:
-> Ask the user. Do not guess for menu, list, issue report, or completion screens.
```

### Background Modes

```yaml
camera-hud:
  use_for:
    - task instruction
    - scan
    - location movement
    - product confirmation
    - quantity confirmation
  rules:
    - preserve physical field of view
    - place core task information at bottom center
    - place secondary actions in top or side regions
  avoid:
    - dense lists
    - large persistent center panels
    - entry menus

branded-menu:
  use_for:
    - entry menu
    - task selection
  rules:
    - do not use camera background
    - use project or brand color
    - show speakable menu labels
    - keep task details minimal
  avoid:
    - camera background under the menu
    - detailed operational data before task start

black-selection:
  use_for:
    - list review
    - category selection
    - issue report
  rules:
    - camera is off
    - all non-UI screen space is black
    - show voice command number and label together
    - prioritize readability and comparison
  avoid:
    - camera background behind dense choices
    - unrelated warehouse information
    - decorative visual noise

black-status:
  use_for:
    - full task completion
    - process end
    - major state transition
  rules:
    - camera is off
    - all non-status screen space is black
    - place status icon and short message at center
    - use green for success
  avoid:
    - treating full completion as a tiny toast
    - adding unnecessary task details
```

## 7. Screen Type Templates

Use these templates when generating screens.

### 7.1 Entry Menu

```yaml
screen_type: entry_menu
background_mode: branded-menu
purpose: "Let the worker choose the task or work mode."
primary_interaction: "voice"
layout:
  main_region: "center or lower-center menu group"
  secondary_region: "minimal status only"
content:
  required:
    - task labels
    - speakable command labels
  optional:
    - assigned count
    - simple status
rules:
  - Do not use camera background.
  - Use brand color or project-defined menu background.
  - Keep menu labels short.
  - Display exactly what the worker should say.
avoid:
  - Too many task details.
  - Dense operational fields.
  - Camera HUD under the menu.
```

### 7.2 Scan Instruction

```yaml
screen_type: scan_instruction
background_mode: camera-hud
purpose: "Tell the worker what QR/barcode to scan next."
primary_interaction: "barcode_or_qr_scan"
layout:
  core_instruction: "bottom center"
  secondary_actions: "top or side only if needed"
content:
  required:
    - scan target instruction
  optional:
    - scan target type
    - group or task status
rules:
  - Use a short action phrase.
  - Keep only one primary instruction visible.
  - Preserve camera view.
avoid:
  - Showing detailed item data before it is needed.
  - Multiple competing buttons.
  - Critical instruction only at the top.
```

### 7.3 Task HUD

```yaml
screen_type: task_hud
background_mode: camera-hud
purpose: "Guide the worker through the current logistics action."
primary_interaction: "barcode_or_qr_scan"
secondary_interaction: "voice when needed"
layout:
  core_task_data: "bottom center"
  progress: "bottom secondary area or nearby"
  secondary_actions: "top or side"
  transient_feedback: "near center or bottom center"
content:
  required:
    - project_defined_primary_fields
  optional:
    - progress
    - group status
    - list action
    - issue report action
rules:
  - Place the most important task data at bottom center.
  - Use one strong current-target element.
  - Keep persistent task information within 3 lines.
  - Show progress only when assignment volume is fixed.
avoid:
  - Duplicating the same critical field in multiple places.
  - Making progress visually stronger than the task instruction.
  - Making secondary actions more prominent than the task.
```

### 7.4 Scan Feedback

```yaml
screen_type: scan_feedback
background_mode: camera-hud
purpose: "Confirm scan success or failure without interrupting the workflow."
primary_interaction: "automatic"
layout:
  feedback: "short toast near center or bottom center"
content:
  required:
    - status
    - short next action when failed
rules:
  - Use a short toast.
  - Keep the existing task HUD structure.
  - Use green for success.
  - Use red for mismatch or error.
  - Prefer action guidance over long cause explanation.
avoid:
  - Full-screen completion for every successful scan.
  - Long status messages.
  - Feedback that blocks the next task for too long.
```

### 7.5 Full Completion

```yaml
screen_type: full_completion
background_mode: black-status
purpose: "Communicate that the whole assigned process is complete."
primary_interaction: "voice or automatic next step"
layout:
  status_icon: "center"
  status_message: "center below icon"
content:
  required:
    - completion message
  optional:
    - completed count
    - next task command
rules:
  - Use a separate completion screen.
  - Use black-status background.
  - Use green status treatment for success.
  - Keep the message short.
avoid:
  - Treating full process completion as only a small toast.
  - Showing dense task details.
  - Ambiguous completion state.
```

### 7.6 List Review

```yaml
screen_type: list_review
background_mode: black-selection
purpose: "Let the worker review task or product candidates when automatic flow is insufficient."
primary_interaction: "voice"
layout:
  list: "main panel"
  pagination: "bottom center when needed"
content:
  required:
    - list items
    - speakable navigation controls if paginated
  optional:
    - issue labels
    - item counts
    - item status
rules:
  - Use list review as a secondary path, not the default task flow.
  - Use black-selection background.
  - Clearly separate normal, completed, and issue items.
  - Use green for normal or completed items when appropriate.
  - Use pink/red family for issue, caution, or review-needed items.
avoid:
  - Dense list over camera background.
  - Too many visible items.
  - Unclear issue state.
```

### 7.7 Category Voice Select

```yaml
screen_type: category_voice_select
background_mode: black-selection
purpose: "Let the worker select a category by voice."
primary_interaction: "voice"
layout:
  category_grid: "center"
content:
  required:
    - command number
    - category label
rules:
  - Show command number and category label together.
  - Emphasize the speakable number.
  - Keep labels short.
  - Use black-selection background.
avoid:
  - Labels without voice commands.
  - Similar-sounding commands in the same screen.
  - Long category names that reduce scanability.
```

### 7.8 Issue Report

```yaml
screen_type: issue_report
background_mode: black-selection
purpose: "Let the worker report a problem for a specific item or model."
primary_interaction: "voice"
layout:
  target_identifier: "top of panel or adjacent to panel"
  issue_options: "main panel"
content:
  required:
    - target identifier
    - issue reason options
    - speakable command number per option
rules:
  - Make the issue target clear.
  - Separate target identification from issue reason selection.
  - Use number + reason label.
  - Use black-selection background.
avoid:
  - Ambiguous issue target.
  - Dense issue descriptions.
  - Relying only on free-form voice input.
```

### 7.9 Error Notice

```yaml
screen_type: error_notice
background_mode: "camera-hud or black-status depending on severity"
purpose: "Tell the worker what went wrong and what to do next."
primary_interaction: "rescan, wait, retry, voice, or supervisor flow"
content:
  required:
    - short problem state
    - next action
rules:
  - Follow project-specific development specs for error levels.
  - Prefer next action over long technical explanation.
  - Use red for mismatch or error.
  - Use center only when immediate attention is required.
avoid:
  - Long technical messages.
  - Error messages without next action.
  - Inventing error levels not provided by the project.
```

## 8. Field Priority Rules

Every displayed field must have a priority.

```yaml
priority_1:
  meaning: "The worker needs this to perform the next action."
  placement: "bottom center primary area"
  examples:
    - next scan target
    - quantity to confirm
    - item or location identifier when required by the project

priority_2:
  meaning: "Useful for context, but not the main action."
  placement: "near primary area, lower secondary area, or side"
  examples:
    - progress
    - group status
    - current task set

priority_3:
  meaning: "Secondary action or optional context."
  placement: "top or side"
  examples:
    - list
    - issue report
    - system status
```

If field priority is missing, do not decide based only on the reference screen. Ask the user or label fields as placeholders.

## 9. Voice Interaction Rules

Use voice as the default selection method when the screen contains choices.

```yaml
voice_command_display:
  required_for:
    - menus
    - category selections
    - issue reasons
    - pagination controls
    - confirmation actions
  format:
    - command token
    - visible label
  examples:
    - "1번 전체"
    - "2번 카테고리"
    - "다음"
    - "이전"
    - "이슈 보고"
```

Rules:

- Show the exact command the worker should say.
- Keep commands short.
- Avoid similar-sounding commands in one screen.
- Do not require free-form speech when predefined choices are enough.
- If speech is required to proceed, treat voice as the primary interaction for that screen.

## 10. State Color Rules

Use these state colors unless the project defines different values.

```yaml
success:
  color_family: "green"
  use_for:
    - scan success
    - completed item
    - full completion

error:
  color_family: "red"
  use_for:
    - mismatch
    - scan failure
    - blocking error

issue_or_review_needed:
  color_family: "pink or red family"
  use_for:
    - issue item
    - caution
    - review needed

progress_or_selection:
  color_family: "blue"
  use_for:
    - current action
    - selected option
    - primary command

neutral:
  color_family: "white, black, gray"
  use_for:
    - normal text
    - surfaces
    - inactive information
```

Do not let brand colors override safety or state recognition unless the user explicitly defines an alternate state system.

## 11. AI Generation Checklist

Before finalizing a generated screen, verify:

```yaml
layout:
  - safe areas are respected
  - primary task information is bottom-centered unless justified
  - top and side information is secondary
  - center is not occupied by persistent dense UI

content:
  - no required fields were invented
  - all displayed fields support the current task
  - persistent task information is within 3 lines
  - text is short enough for glance reading

interaction:
  - scan screens prioritize barcode or QR input
  - choice screens show voice commands
  - voice commands are short and distinguishable

background:
  - entry menu uses branded-menu
  - list/category/issue screens use black-selection
  - full completion uses black-status
  - work screens use camera-hud

state:
  - success uses green
  - error uses red
  - issue/review needed uses pink or red family
  - progress/selection uses blue
```

## 12. Do Not Do This

```yaml
forbidden_or_strongly_discouraged:
  - Do not make BIN, SKU, model name, quantity, or progress mandatory unless provided.
  - Do not copy the picking example field structure into every workflow.
  - Do not place critical task information only at the top.
  - Do not overlay dense lists on camera background.
  - Do not use camera background for entry menus.
  - Do not use camera background for list review, category selection, or issue report.
  - Do not treat full process completion as only a small toast.
  - Do not show more than 3 persistent task-information lines.
  - Do not rely on free-form speech for structured choices.
  - Do not create decorative UI that does not support the worker's next action.
```

## 13. Recommended AI Output Format

When explaining or handing off a generated screen, use this format.

```md
## Screen
- Name:
- Type:
- Background mode:
- Primary interaction:
- Secondary interaction:

## Purpose
-

## Required project inputs used
-

## Layout
- Primary region:
- Secondary region:
- Feedback region:

## Displayed fields
| Field | Priority | Placement | Reason |
|---|---:|---|---|

## Voice commands
| Command | Meaning | Visible label |
|---|---|---|

## States
| State | UI treatment | Notes |
|---|---|---|

## Guardrails checked
-
```

## 14. Example Interpretation From Existing Picking Screens

Use these as pattern references only.

```yaml
picking_instruction_scan:
  screen_type: scan_instruction
  background_mode: camera-hud
  pattern: "single bottom-center scan instruction"
  lesson: "Before work starts, show one clear scan action and avoid detailed item data."

picking_work_screen:
  screen_type: task_hud
  background_mode: camera-hud
  pattern: "bottom-center current target with progress and secondary actions"
  lesson: "Core work data is bottom-centered; list and issue report are secondary actions."

picking_scan_success:
  screen_type: scan_feedback
  background_mode: camera-hud
  pattern: "green short feedback while preserving task HUD"
  lesson: "Single scan success should not become a full completion screen."

picking_complete:
  screen_type: full_completion
  background_mode: black-status
  pattern: "center success icon and short completion message"
  lesson: "Whole-process completion deserves a separate state screen."

picking_list_review:
  screen_type: list_review
  background_mode: black-selection
  pattern: "black background with item cards and voice pagination"
  lesson: "Lists are secondary review paths and should not sit over camera background."

picking_category_select:
  screen_type: category_voice_select
  background_mode: black-selection
  pattern: "number plus label category grid"
  lesson: "Selection screens must show speakable commands."

picking_issue_report:
  screen_type: issue_report
  background_mode: black-selection
  pattern: "target identifier plus numbered issue reasons"
  lesson: "Issue reporting needs a clear target and structured voice choices."
```
