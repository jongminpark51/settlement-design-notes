# Settlement Design Notes

An illustrative ledger for refunds, fees, allocation, and reconciliation. Every number is fictional.

[Try the demo](https://jongminpark51.github.io/settlement-design-notes/)

## Run locally

Requires Python 3 to serve the static files; Node.js 18+ to run the tests. No package installation is needed.

```sh
python -m http.server 8000
# Open http://localhost:8000
node --test
```

## Scope

This is a new, standalone demonstration of general workflow ideas. All people, documents, amounts, rates, and routes are fictional. It is not a copy of a production system and does not demonstrate production results.

No login, analytics, API calls, uploads, or persistent storage. Refreshing the page resets the demo. The only external link is the GitHub profile in the footer.

`core.js` contains the example rules, `app.js` connects them to the UI, and `core.test.js` checks the important behavior. The UI and core logic were written with AI assistance and reviewed through tests and browser checks.

The repository starts with new history. No private repository files, credentials, or business records are included.
