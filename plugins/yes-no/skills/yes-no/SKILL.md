---
name: yes-no
description: Walk through a decision as small yes/no questions, one at a time, and act on each yes.
disable-model-invocation: true
---

# Decide by yes and no

The user faces more decisions than they have head space for, such as actions you could take or a topic they need
to get through. Turn the decisions into a **list** of small **yes/no questions** and put them to the user one at a
time, so each answer costs them a second's thought.

## Build the list

List every decision on the table: each action you could offer to do, each choice the topic hangs on. Split any
decision with more than two outcomes into yes/no questions: "Which database?" becomes "Use Postgres?", and a `No`
opens "Use SQLite?". Look up facts yourself in the code, the files, or the tools. The user only makes the calls.

Order the list so a question whose answer changes or removes later ones comes first.

## Ask

Ask one question per `AskUserQuestion` call, with exactly two options, `Yes` and `No`, and no recommendation.
Write the question so it stands alone: one short sentence that names the thing being decided, readable by someone
who has not followed the thread.

After each answer, update the list. A `No` can make later questions moot and a `Yes` can open new ones, so reorder
what is left. When the user writes their own answer instead of picking one, follow what it says, then go on.

## Act

Carry out a `Yes` you can finish in a minute before you ask the next question. Hold a `Yes` that takes longer for
the end.

The session is done when every question in the list has an answer. Then carry out every held `Yes` in the order
the user said yes to them, and finish with one line per action saying what you did.
