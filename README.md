# react-sandbox

A personal playground for experimenting with React, TypeScript, and Vite. No production goals here—just a place to try ideas, break things, and see how stuff works under the hood.

## What's Inside

* **Routing:** Basic setups and experiments with React Router.
* **State & Data:** Cart state management using Zustand and server-state fetching with TanStack Query.
* **Patterns:** Config-driven UI experiments and a custom event emitter built from scratch.
* **Notes:** Markdown files (`Tasks.md`, `codeSnippets.md`, `theory.md`) with quick JS/React theory notes (Promises, `this`, etc.) and code snippets I wanted to keep around.

## Git Workflow

I use a simple two-branch setup here to practice basic Git flow:

* `dev` — where features are built and things occasionally break.
* `main` — merged, working versions of those experiments.

## Running Locally

```bash
git clone https://github.com/frynn/react-sandbox.git
cd react-sandbox
npm install
npm run dev
```

## Why?

Mostly so I don't have to spin up a fresh Vite project every time I want to test a library, practice a pattern, or write down how a JS quirk works. Expect rough edges and half-finished ideas.
