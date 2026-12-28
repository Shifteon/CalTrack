# CalTrack

This is a [Next.js](https://nextjs.org) project

## Getting Started

First, install dependencies

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Formatting

This project uses prettier to format files. Use `npm run format` or install the prettier extension in VS Code.

There is also a husky pre-commit hook that will format all staged files on commit.

For the best experience configure VS Code to format on save. Click `ctrl/cmd + shift + p` then Type "Preferences: Open User Settings (JSON)", press enter and add the following lines (or update)

```json
"[typescript]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.tabSize": 2,
    "editor.formatOnSave": true
},

"[typescriptreact]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode",
    "editor.tabSize": 2,
    "editor.formatOnSave": true
},
```

## Node.js Version

This project requires **Node.js 24 or newer** (pinned in `.node-version`) to run Next.js and Vitest.

### Setup with `fnm`

1. Install [fnm](https://github.com):
   - **macOS:** `brew install fnm`
   - **Windows:** `winget install Schniz.fnm`
2. Enable automatic version switching in your shell config (then restart your terminal):
   - **macOS (`~/.zshrc`):**
     ```bash
     eval "$(fnm env --use-on-cd)"
     ```
   - **Windows PowerShell (`$PROFILE`):**
     ```powershell
     fnm env --use-on-cd | Out-String | Invoke-Expression
     ```
   - **Windows Git Bash (`~/.bashrc`, sourced from `~/.bash_profile`):**
     ```bash
     FNM_PATH="$HOME/AppData/Local/Microsoft/WinGet/Packages/Schniz.fnm_Microsoft.Winget.Source_8wekyb3d8bbwe"
     [ -d "$FNM_PATH" ] && export PATH="$FNM_PATH:$PATH"
     eval "$(fnm env --use-on-cd --shell bash)"
     ```
3. Install and activate the pinned version from the project root:
   ```bash
   fnm install
   fnm use
   node --version
   ```

> **Windows note:** If `fnm` reports a symlink permission error (`os error 5`), enable **Developer Mode** in **Settings → System → For developers**.

### Running Supabase CLI

1. Prerequisites:
   must have a local container runtime installed, Docker Desktop on Windows/Linux, or OrbStack/Docker on macOS.
2. Run the local Supabase Studio

```bash
npx supabase start
```

3. Check Supabase status and local information

```bash
npx supabase status
```

4. Stop the local Supabase

```bash
npx supabase stop
```

### Database Migrations

Drizzle Kit owns running migrations,
do not mix with supabase migration up against the same database

1. Create/update the .env.local file to contain the correct
   credentials in the format of .env.example.

2. Edit the schema in src/app/schema.ts.

3. Generate the database migration SQL:

   ```bash
   npm run db:generate
   ```

4. Review the generated SQL.

5. Migrate the generated SQL to the Database:
   ```bash
   npm run db:migrate
   ```
