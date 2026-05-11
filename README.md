# Alecto / take home

A small app that shows the progress of a conveyancing case, with an AI assistant the buyer can chat with about their
case.

<img src="screenshot_1.png" alt="Screenshot" width="480"/>

<img src="screenshot_2.png" alt="Screenshot" width="480"/>

## Get started

First, create your environment file:

```bash
cp .env.example .env
```

Then set `PROVIDER` to either `openai` or `anthropic` and fill in the matching API key.

> App uses either gpt-4o and claude-sonnet-4-6. They are defined in src/lib/ai/models.ts.

```bash
# run with docker compose
docker compose up

# or with npm
npm install
npm run dev
```

The application should be available at http://localhost:3000.

## What there is and how it works

### Case current status

Case is passing 6 stages: instruction -> finance -> checks -> contracts -> handover -> final_paperwork. There is a
progress stepper that visualises this process (despite being technically simple to add I believe it adds lots of clarity
for the end-user).

The main challenge is generating a "case status widget". Data for this widget is
AI-generated based on the case current stage context. Context includes:

* All tasks related to the stage
* All events that are related to the stage

Tasks are looked at by a category - it seems that it's always possible to map a task category to a stage.
See `filterTasksForStage`.

Events are trickier. I haven't found a single flag to map them to the stage,
but I built a simple waterfall logic - some events are detected by their types, others by relation to the task.
See `filterEventsForStage`.

Both tasks and events from the current stage are then fed into a prompt that
generates structural output with status headline and details.

### AI chat

The second major feature of the app is AI chat. It allows users to chat about their case.
It gets the same context about the current stage as the status prompt, plus it has context about the case itself.

AI chat is implemented as an agent. Agent has tools to load more data on demand (i.e. `lookupSellerSide` looks up
information about seller).

Chat initial state is AI-generated as well (based on current case stage and status). Initial chat state contains 2
parts:

* Welcome message
* Suggestions
  See `getChatInitialState`

## Trade-offs

* I decided not to create an "ingestion" mechanism for the data, so case status and chat welcome message are generated
  every page load :( This makes the page load pretty slow and eats tokens every time.
* Generally, every prompt gets a lot of context to generate the response. This ideally should be solved by organized
  memory files to feed aggregated blocks, not raw data (events).
* There is no "windowing" of chat messages, so the longer the chat - the more expensive it is :)
* Next.js itself feels like a trade-off. Vite + React + tRPC + Fastify feels like an easier solution.
* I wanted to make a UI design nice and friendly, which in some cases led to lots of conditions in stylings (i.e.
  case-status.tsx)
* Not a big one, but still - data loading uses force type casts for simplicity.

## Ideas
* Memory generation. There are many reasons why it would be great, the major ones:
    * it compresses the context
    * it helps with "live" data (currently app treats `data` as static snapshots)
* AI chat tooling - history data tools (i.e. "why that stage took so long" prompt)
* AI chat tooling - vector text search for better context loading
* Ingestion and caching. Generating everything on page load is pretty bad.
* Personalization of progress stepper. We can generate unique descriptions for the user (i.e. mention bank name, or
  something like that) - a nice UX touch.

## Technology stack

* TypeScript
* React
* **Next.js** (Note: I'm not a big fan of Next.js in real-world environments, but here it helped me to simplify
  backend <-> frontend communication)
* Tailwind CSS
* Vercel AI

## Project structure

```
/app                Next.js app router (only one page)
  /page.tsx         Application home (and only one) page
  /api/chat         Streaming chat API route for the chat agent

/components         React components

/lib/ai
  /agents           AI agents (chat agent)
  /context          context builders
    formatters.ts   shared formatters for rendering domain objects into prompt text
  /prompts          AI prompts
  /system-prompts   reusable system-prompt fragments
  /tools            tools for the agents

/lib/domain
  /data             loaders for the JSON fixtures in /data
  /queries          queries called from react server components in /app
  /utils            various helpers for domain models

/types.ts           application-level types that are used between frontend and backend
```
