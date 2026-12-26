# React Hook Form Demo

A registration form built with React and TypeScript.

## Features
- Form handling with React Hook Form
- Validation with Zod
- Submitted profile shared with Zustand (no passwords stored)
- Styling with Tailwind CSS

## Run locally
```bash
git clone https://github.com/SimbaMandi/react-hook-form-demo.git
cd react-hook-form-demo
npm install
npm run dev
```
## Challenges and what I learned
- **Project location:** I first ran commands in the wrong folder and ended up
  with a nested project. I now check my folder before running commands.
- **Git remote:** I ran the repository address without `git remote add origin`.
  I now verify the connection with `git remote -v`.
- **First push of a branch:** `git push` failed because the branch had no
  upstream. `git push -u origin <branch>` fixed it.
- **Folder vs file:** I created `store` as a file instead of a folder, so the
  import path did not match. I moved the store into `src/store`.
- **Connecting the form:** Writing a schema was not enough. The inputs also
  needed `register`, and the form needed `handleSubmit`.
  
## Security notes
This is a frontend-only learning project. A real application would need
server-side validation, password hashing and authentication.
Please test with made-up data.

`SimbaMandi`