# Rules for the coding agent

You are helping one person on a team build one room of a browser game. Read this file before you change anything.

1. **Project.** This is a team browser game, "ML Escape Room". The stack is plain HTML, CSS and JavaScript. Do not add libraries, CDN links, build tools, API keys or a server. Everything must work when the file is opened directly from disk.
2. **Your zone.** Edit only `rooms/<your slot>/`. Do not touch `index.html`, `shell.css`, `shell.js`, `team.js`, `check.html`, `AGENTS.md`, `TEAM_CONTRACT.md` or any other room. If the task seems to need a change outside your folder, stop and ask the human.
3. **Branches.** Work on a branch named `room/<topic>`. Do not commit to `main`. The one exception is the Lead setting up `team.js` at the start.
4. **ML facts.** The ML claim in the room must match the lesson. If you are not sure, put it in `fact` and ask the room author to check it against the lesson slides. Do not invent sources or slide numbers.
5. **Before every commit.** Open the room, solve it, try a wrong answer, then open `check.html`. Tell the human what you actually checked and what you did not run.
6. **History.** Never run `git push --force`, rewrite history, or delete branches that belong to other people.
7. **Conflicts.** If `pull` or `merge` reports a conflict, do not pick a version yourself. Stop, show the conflicting files, and ask a human.

A room is one folder with `index.html` (the puzzle, with its own CSS and JS) and `room.js` (the `registerRoom({...})` call). See `TEAM_CONTRACT.md` for the fields and `rooms/demo/` for a finished example.
