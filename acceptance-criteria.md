# Acceptance Criteria

### Feature: PC Specification Input
US1: As a gamer, I want to enter my PC parts in the web browser so that I can check compatibility without an account or installing anything.

- AC1.1: Given I am on the home page, when I click Spec Checker, then I see fields for CPU, GPU, RAM, and Storage, and I am not asked to log in or install anything.

- AC1.2: Given all fields are filled, when I click "See my results", then I am taken to my results.

- AC1.3: Given a field is blank, when I click "See my results", then I am asked to fill it in.

### Feature: Game Requirements Display
US2: As a gamer, I want to look up the minimum and recommended system requirements for a game so that I know the exact PC parts needed before downloading or buying it.

- AC2.1: Given I am on the Games page, when I click "Check specs" on a game, then I see its minimum and recommended requirements.

- AC2.2: Given I am on the Games page, when I type a title and click Search, then I see only the matching games .

- AC2.3: Given no game matches my search, when I click Search, then I see "No games match your current filter or search."

### Feature: Compatibility Checker and Result Dashboard
US3: As a gamer, I want my PC parts compared against a game's requirements so that I know whether I can run it before buying it.

- AC3.1: Given I picked a game and filled in my parts, when I click "See my results", then I see each part marked "Recommended met", "Minimum met", or "Below minimum", and one overall status.

- AC3.2: Given one of my parts is below the minimum, when I click "See my results", then the overall status says "Below minimum requirements".

- AC3.3: Given I am viewing my results, when I click "Check another game", then I am taken back to the Spec Checker page.