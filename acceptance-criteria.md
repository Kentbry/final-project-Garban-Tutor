# Acceptance Criteria

### Feature: PC Specification Input

US1: As a gamer, I want to enter my computer's parts directly into the web browser without logging in or downloading extra software, so that I can prepare my PC details for a compatibility check.

- AC1.1: Given I open the PC specification input page in a web browser, when the page loads, then the input form displays immediately without asking me to create an account, log in, or install extra software.

- AC1.2: Given I am on the PC specification input form, when I view the form fields, then I see clearly labeled fields for CPU, GPU, RAM, and Storage.

- AC1.3: Given I have filled in all required parts, when I submit the form, then the system starts the compatibility check; if any required field is left blank, the system stops the submission and displays a reminder to fill it in.

### Feature: Game Requirements Display

US2:As a gamer, I want to view the minimum and recommended system requirements for a selected game, so that I know the exact PC parts needed before downloading or buying it.

- AC2.1: Given I have selected a game, when the game details load, then two distinct, clearly labeled sections are displayed: Minimum Requirements and Recommended Requirements.

- AC2.2: Given I am viewing a game's requirements, when I check each tier, then both Minimum Requirements and Recommended Requirements list the specific parts needed for CPU, GPU, RAM, and Storage.

- AC2.3: Given I am browsing the site, when I look for a game, then I can find and select it through the Games option in the main menu, from the Popular Games section on the home page, or by typing a title into the search bar and clicking the search button.

### Feature: Compatibility Checker & Result Dashboard

US3:As a gamer, I want the system to compare my PC parts against a game's requirements and display the results with an option to check another game, so that I know if my computer can run the game without lag or crashing.

- AC3.1: Given I have submitted my PC parts for a selected game, when the compatibility check runs, then the system compares my CPU, GPU, RAM, and Storage against both the minimum and recommended requirements of that game.

- AC3.2: Given the compatibility check is complete, when I view the results dashboard, then it displays a clear status showing whether my PC fails to meet minimum specs, meets minimum specs, or meets recommended specs.

- AC3.3:  Given I am viewing my compatibility results on the dashboard, when I click the visible Check Another button, then I am taken back to select a new game or re-enter my PC parts.

