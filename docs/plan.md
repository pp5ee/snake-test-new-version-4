# React Snake Game with Multi-Snake Arena

## Goal Description

Build a high-quality React-based Snake game with modern visual effects, local score persistence with history, snake type selection, pause/start controls, and a multi-snake arena mechanic where the player can eat AI snakes (larger snakes kill the player, smaller snakes are eaten for points).

## Acceptance Criteria

Following TDD philosophy, each criterion includes positive and negative tests for deterministic verification.

- AC-1: Game renders and is playable
  - Positive Tests (expected to PASS):
    - Game canvas displays on page load
    - Snake responds to keyboard arrow controls
    - Food appears on the grid
  - Negative Tests (expected to FAIL):
    - Game does not start without user interaction (prevents auto-play)
    - Invalid key inputs are ignored
  - AC-1.1: Basic movement mechanics
    - Positive: Snake moves continuously in current direction
    - Negative: Snake cannot reverse direction directly (180-degree turn prevention)

- AC-2: Score system with localStorage persistence
  - Positive Tests:
    - Score increases when eating food
    - Score persists after page refresh
    - Score history shows last 10 games
  - Negative Tests:
    - Score resets to 0 on new game
    - Empty history shows "No records yet" message

- AC-3: Snake type selection
  - Positive Tests:
    - Left panel displays at least 3 snake types
    - Selected snake type changes snake appearance in game
    - Selection persists during session
  - Negative Tests:
    - Cannot select invalid snake types

- AC-4: Pause/Start controls
  - Positive Tests:
    - Pause button pauses game movement
    - Resume button continues from paused state
    - Start button begins new game
  - Negative Tests:
    - Cannot move snake while paused

- AC-5: Multi-snake arena mechanic
  - Positive Tests:
    - AI snakes move autonomously on grid
    - Player snake grows when eating smaller AI snake
    - Player dies when colliding with larger AI snake
    - Score increases when eating smaller snakes
  - Negative Tests:
    - Equal-sized snake collision results in player death
    - Cannot eat snake that is same size or larger

- AC-6: Visual effects
  - Positive Tests:
    - Smooth snake movement animation
    - Food blink effect
    - Death animation plays on game over
    - Score increment visual feedback
  - Negative Tests:
    - No visual glitches during gameplay

- AC-7: README documentation
  - Positive Tests:
    - README.md exists at project root
    - Contains project title and description
    - Includes installation steps
    - Provides usage examples
  - Negative Tests:
    - Missing required sections cause validation failure

## Path Boundaries

Path boundaries define the acceptable range of implementation quality and choices.

### Upper Bound (Maximum Acceptable Scope)
The implementation includes: React-based game with Canvas rendering, 3+ snake types with distinct visual styles, full localStorage score history (10+ records), smooth CSS animations, pause/resume/start controls, 2-3 AI snakes in arena, basic collision detection, game over screen with replay option, and comprehensive README.md.

### Lower Bound (Minimum Acceptable Scope)
The implementation includes: React game with basic Canvas rendering, 1 snake type, localStorage score saving, pause/start buttons, 1 AI snake in arena, simple movement mechanics, and basic README.md.

### Allowed Choices
- Can use: React 18+, Canvas API for game rendering, localStorage for persistence, CSS animations, keyboard controls
- Cannot use: Backend services, external APIs for score storage, canvas frameworks (raw Canvas only)

> **Note on Deterministic Designs**: The draft specifies React and localStorage as required technologies, so these choices are fixed and cannot be substituted.

## Feasibility Hints and Suggestions

> **Note**: This section is for reference and understanding only. These are conceptual suggestions, not prescriptive requirements.

### Conceptual Approach
Use React with Canvas for game rendering (not DOM elements) for better performance:
1. Create React app with Vite for fast development
2. Use `useRef` for Canvas element and game state
3. Use `requestAnimationFrame` for smooth 60fps game loop
4. Implement separate AI snake behavior (simple random movement with boundary checking)
5. Store scores as JSON array in localStorage under key "snake-game-scores"

```
// Core game state structure
{
  player: { x, y, direction, body: [{x,y}], length, type },
  aiSnakes: [{ x, y, direction, body, length, type }],
  food: { x, y },
  score: number,
  gameStatus: 'idle' | 'playing' | 'paused' | 'gameover'
}
```

### Relevant References
- `snake.html` - Existing vanilla JS implementation for reference (same game logic)
- Canvas 2D API - MDN Canvas tutorial for rendering techniques
- localStorage API - For score persistence

## Dependencies and Sequence

### Milestones
1. **Milestone 1**: Project Setup and Core Game
   - Initialize React project with Vite
   - Set up Canvas component and game loop
   - Implement basic snake movement and food eating

2. **Milestone 2**: Enhanced Features
   - Add snake type selection UI
   - Implement pause/start controls
   - Add score system with localStorage

3. **Milestone 3**: Multi-Snake Arena
   - Add AI snake generation and movement
   - Implement collision detection (eat smaller, die to larger)
   - Add visual effects and animations

4. **Milestone 4**: Polish and Documentation
   - Add visual effects and polish
   - Create README.md
   - Test and verify all features

## Task Breakdown

Each task must include exactly one routing tag:
- `coding`: implemented by Claude
- `analyze`: executed via Codex (`/humanize:ask-codex`)

| Task ID | Description | Target AC | Tag (`coding`/`analyze`) | Depends On |
|---------|-------------|-----------|----------------------------|------------|
| task1 | Initialize React project with Vite | AC-1 | coding | - |
| task2 | Create Canvas game component and rendering | AC-1 | coding | task1 |
| task3 | Implement basic snake movement | AC-1.1 | coding | task2 |
| task4 | Add food generation and eating logic | AC-1 | coding | task3 |
| task5 | Build score system with localStorage | AC-2 | coding | task4 |
| task6 | Create snake type selection UI | AC-3 | coding | task5 |
| task7 | Implement pause/start controls | AC-4 | coding | task6 |
| task8 | Add AI snakes and arena mechanics | AC-5 | coding | task7 |
| task9 | Add visual effects and animations | AC-6 | coding | task8 |
| task10 | Create README.md documentation | AC-7 | coding | task9 |
| task11 | Final testing and verification | AC-1 to AC-7 | analyze | task10 |

## Claude-Codex Deliberation

### Agreements
- React with Canvas is the correct approach for performance (Codex recommended React + Canvas Hybrid)
- localStorage is appropriate for score persistence (no backend needed)
- Canvas provides better performance than DOM-based rendering for real-time games

### Resolved Disagreements
- Initial scope discussion: Claude suggested starting simpler, but user explicitly requested "高端" (high-end) with multi-snake feature - accepted user's requirements as primary directive

### Convergence Status
- Final Status: `partially_converged` (direct mode - no convergence rounds executed)

## Pending User Decisions

- DEC-1: Number of AI snakes in arena
  - Claude Position: 2-3 AI snakes for engaging gameplay
  - Codex Position: Start with 1 AI snake for simplicity
  - Tradeoff Summary: More snakes = harder difficulty, more fun; fewer = easier to implement and test
  - Decision Status: `PENDING`

- DEC-2: Snake types to implement
  - Claude Position: 4 types (Classic, Neon, Pixel, Gradient)
  - Codex Position: 3 types minimum
  - Tradeoff Summary: More types add visual variety but increase implementation time
  - Decision Status: `PENDING`

## Implementation Notes

### Code Style Requirements
- Implementation code and comments must NOT contain plan-specific terminology such as "AC-", "Milestone", "Step", "Phase", or similar workflow markers
- These terms are for plan documentation only, not for the resulting codebase
- Use descriptive, domain-appropriate naming in code instead

## Output File Convention

This template is used to produce the main output file (e.g., `plan.md`).

### Translated Language Variant

When `alternative_plan_language` resolves to a supported language name through merged config loading, a translated variant of the output file is also written after the main file. Humanize loads config from merged layers in this order: default config, optional user config, then optional project config; `alternative_plan_language` may be set at any of those layers. The variant filename is constructed by inserting `_<code>` (the ISO 639-1 code from the built-in mapping table) immediately before the file extension:

- `plan.md` becomes `plan_<code>.md` (e.g. `plan_zh.md` for Chinese, `plan_ko.md` for Korean)
- `docs/my-plan.md` becomes `docs/my-plan_<code>.md`
- `output` (no extension) becomes `output_<code>`

The translated variant file contains a full translation of the main plan file's current content in the configured language. All identifiers (`AC-*`, task IDs, file paths, API names, command flags) remain unchanged, as they are language-neutral.

When `alternative_plan_language` is empty, absent, set to `"English"`, or set to an unsupported language, no translated variant is written. Humanize does not auto-create `.humanize/config.json` when no project config file is present.

--- Original Design Draft Start ---

# Requirement

帮我写一个简单的贪吃蛇网页吧

简单一点就行，像素风游戏

你为什么不用rlrcl模式呢

现在我想写一个贪吃蛇的游戏，页面要高端一些，不能太简单，支持分数记录（页面本地），下一次打开还能看到自己的分数记录历史记录；需要多一些动态效果，贪吃蛇左侧可以选择蛇的类型；支持暂停，开始，支持吃其他蛇，如果比自己大就死亡，如果比自己小就获得分数；只需要前端即可，没有后端；使用react

---

## Standard Deliverables (mandatory for every project)

- **README.md** — must be included at the project root with: project title & description, prerequisites, installation steps, usage examples with code snippets, configuration options, and project structure overview.
- **Git commits** — use conventional commit prefix `feat:` for all commits.

--- Original Design Draft End ---
