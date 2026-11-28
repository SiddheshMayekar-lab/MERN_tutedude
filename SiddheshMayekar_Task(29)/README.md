# Task 29 - useFetch learning example

This AI-assisted reference demonstrates a custom React hook for fetching users from JSONPlaceholder. It is intended for study, not submission as independent work.

## How it works
- useState stores data, loading and error.
- useEffect runs the request when the URL changes.
- fetch requests the API; response.json converts the response into JavaScript data.
- The hook returns all three states to App, which displays the appropriate result.
- The cleanup flag prevents an outdated request from updating state.

## How to run
Install Node.js, open this folder in VS Code, and run:

```sh
npm install
npm run dev
```
Open the local URL printed in the terminal.

## Design decisions
The example uses a single user list and basic CSS to focus on the hook rather than visual design. The original API and Vite setup are retained.

## Practice and testing
Try changing the API URL to an invalid endpoint, observe the error, then restore it. Use browser network throttling to observe loading. Explain each state in your own words and implement your own version.

Browser testing and build verification have not been performed on this revised example.
