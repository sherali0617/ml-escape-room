# ML Escape Room

A browser game your team builds together. Each room is one small machine learning puzzle from the course. Solving a room shows a code word. Typing the code word under the room opens the next one. After the last room, the game lists the topics and facts your team covered.

The project uses plain HTML, CSS and JavaScript. There is no build step, no server and no library to install.

## Open it

Double-click `index.html`. It runs from your disk. The "Example room" link opens `rooms/demo/`, a finished room to copy from.

## Who edits what

| Person | Edits | Does not edit |
| --- | --- | --- |
| Lead | `team.js` (team name, slots), once, on `main`, before anyone creates a branch. Merges pull requests. | Rooms of other people |
| Room Author | Only `rooms/<your slot>/`, on a branch named `room/<topic>` | Everything else, including other rooms |

A room folder holds two files: `index.html` (the puzzle) and `room.js` (title, topic, code word, fact). Set `status: "ready"` in `room.js` when the room works. The shell skips rooms that are still `"todo"`, so the game works with any number of finished rooms.

Rules for agents are in `AGENTS.md`. Roles, the room interface and the review checklist are in `TEAM_CONTRACT.md`. Topic cards are in `TOPICS.md`.

## Publish on GitHub Pages

1. Open the repository on GitHub, then **Settings**, then **Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Pick branch `main` and folder `/ (root)`, then **Save**.
4. Wait a minute or two and reload the Pages settings. The link appears at the top, in the form `<user>.github.io/<repository>`.

## Check your rooms

Open `check.html`. Each slot gets PASS or FAIL for: `room.js` found, status, code format (letters and digits, 4 to 12 characters), lesson, fact and fact source filled, and `factChecked`. The last line says how many rooms are ready to play.
