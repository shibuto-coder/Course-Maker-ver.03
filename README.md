# README

This README would normally document whatever steps are necessary to get the
application up and running.

Repository management
---------------------

This project is managed on GitHub. Branching strategy and key decisions are documented in `DECISIONS.md`.

Please see `DECISIONS.md` for the chosen branching strategy, PR rules, and next steps for creating the remote repository.

Things you may want to cover:

* Ruby version

* System dependencies

* Configuration

* Database creation

* Database initialization

* How to run the test suite

* Services (job queues, cache servers, search engines, etc.)

* Deployment instructions

* ...

Quick local run (static site)
------------------------------

1. Copy `.env.example` to `.env` and set your Google Maps API key.
2. Serve the directory. Example using Python 3 built-in server:

```bash
cd /Users/shibukuratoko/Desktop/coursemaker
python3 -m http.server 8000
# Open http://localhost:8000 in your browser
```

Or using a simple npm server:

```bash
npm install -g serve
serve -s .
```

