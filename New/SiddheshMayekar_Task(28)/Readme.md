# React Router DOM - Task 27

A simple React project demonstrating navigation between Home, Dashboard, Login and Signup.

## Setup
1. Open the project folder in VS Code.
2. Run `npm install`.
3. Run `npm run dev` and open the local URL shown in the terminal.

## Design decisions
- BrowserRouter manages browser navigation.
- Routes and Route connect URLs to page components.
- NavLink highlights the current page and Link enables navigation without a full page reload.
- A common navigation bar and simple responsive CSS keep the layout consistent.
- Login and Signup are demonstration forms only, without a backend or authentication.

## Browser test checklist
- Open each of the four navigation links.
- Check browser Back and Forward buttons and active navigation highlighting.
- Try submitting the forms with valid and invalid inputs.
- Open an unknown URL to check the fallback page.
- Resize the browser to check the mobile layout.

Browser testing has not been performed in the generation environment. Complete the checklist locally before submission.
