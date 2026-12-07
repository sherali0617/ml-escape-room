# Team contract

## Roles

- **Lead / Integrator.** Sets the team name and slots in `team.js` once, on `main`, before anyone branches. Invites the team, enables GitHub Pages, merges pull requests after a review is approved, and checks `check.html` after each merge.
- **Room Author.** Owns one slot, `rooms/<slot>/`. Works on a branch `room/<topic>` and opens a pull request into `main`.
- **Reviewer.** Everyone reviews one teammate's pull request, in a ring: A reviews B, B reviews C, C reviews A. In a team of two the ring is a pair: each reviews the other.
- **Team size 2–4.** Team of 2: the Lead also builds a small room on their own topic and merges it only after the partner approves. Team of 3: the Lead builds a normal room or a boss room. Team of 4: the Lead does not have to build a room. The Lead removes unused slots from `team.js`.

## Room interface

**`rooms/<slot>/room.js`** contains one call and nothing else:

```js
registerRoom({
  slot: "room-1",                  // same as the folder name
  status: "todo",                  // "todo" or "ready"
  title: "The Threshold Vault",
  topic: "Logistic regression: decision threshold",
  lesson: "M4C2",                  // lesson the topic comes from
  author: "Name",
  code: "SIGMOID",                 // code word: letters A-Z and digits, 4 to 12 characters
  fact: "Raising the threshold never increases the number of Yes predictions.",
  factSource: "M4C2 slides, slide N",  // where the author checked the fact
  factChecked: false               // the author sets true after checking; the reviewer verifies
});
```

**`rooms/<slot>/index.html`** is a standalone page with its own CSS and JS in the same folder. It does not use shared JS.

- The player solves one interactive ML puzzle.
- After a correct solution, the page shows the code word in an element with `id="exit-code"` and calls `parent.postMessage({type: "room-solved", slot: "room-N", code: "..."}, "*")`. Outside the shell this call does nothing.
- After a wrong answer, the page gives a clear hint and lets the player try again.
- The last line of the page reads "Lesson link: ..." and names the fact and the lesson.

The shell does not read the code word from the page. The player types it under the room.

## Definition of Done for a room

- The room can be solved, and the correct code opens the lock in the shell.
- A wrong answer gives a hint and allows another try.
- The pull request diff touches only `rooms/<slot>/`.
- `fact` is checked against the lesson slide, `factSource` is filled, and `factChecked` is `true`.
- `check.html` shows PASS for the slot.

## Reviewer checklist

- [ ] The diff touches only `rooms/<slot>/`.
- [ ] I played the room to the end and got the code word.
- [ ] I typed the code in the shell and the door opened.
- [ ] I tried a wrong answer and got a useful hint.
- [ ] The fact matches the lesson slide named in `factSource`.
- [ ] `factChecked` is `true`, and `check.html` shows PASS for the slot.

Approve only when every box is ticked. Otherwise request changes and say which box failed.

## When Git reports a conflict

Stop. Do not choose a version by yourself and do not let the agent choose. Show the conflicting files to the Lead or the mentor.
