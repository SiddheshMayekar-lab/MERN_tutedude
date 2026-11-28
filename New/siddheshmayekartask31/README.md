# Task 31 - Simple Node.js Web Server
FreshFold is a demonstration laundry website served using the built-in Node.js HTTP module. No external packages are required.

## Run locally
Install Node.js 20 or newer. Open the project folder in a terminal and run `npm start`. Visit http://localhost:3000/home.

## Routes
- `/` and `/home`: Home (200)
- `/about`: About (200)
- `/contact`: Contact (200)
- `/services`: Services (200)
- `/style.css`: CSS (200)
- Unknown paths: custom 404 page
- Unsupported methods: 405
- File read failures: 500

## Implementation
The route object maps URLs to HTML files. The asynchronous fs.readFile function loads files without blocking the event loop. The request handler is exported for testing and deployment. CSS is shared across pages. Contact content is informational only.

## Testing
Run `npm test` to verify response status and content. See test-logs.txt for the recorded automated test run. Manually open each route in a browser to verify appearance.

## Deployment
Push this folder to GitHub, import the repository in Vercel, select Other as the framework preset, and deploy using the included vercel.json. No build command or output directory is required. Verify all routes on the deployed URL. Deployment has not been verified.
