# KINEMIX — starter website

A responsive Next.js foundation for Kinemix, a mechatronics learning and community platform.

## What's included
- Dark futuristic Kinemix landing page
- Responsive navigation
- Searchable mechatronics domain directory
- KIN AI mentor introduction (integration not yet connected)
- Learning pathway, lab concept, community sections

## Run locally
1. Install Node.js 20 or later: https://nodejs.org/
2. Install Visual Studio Code: https://code.visualstudio.com/
3. Extract this project folder.
4. Open the folder in VS Code.
5. Open Terminal → New Terminal and run:

   ```bash
   npm install
   npm run dev
   ```

6. Open http://localhost:3000 in your browser.

## Before public launch
This is the first frontend milestone, not the complete platform. The following are not yet implemented: authentication, database, AI mentor API, user-generated content, moderation, simulations, games, file uploads, and production security configuration.

Next planned integrations:
- Supabase: authentication, database, storage, row-level security
- Gemini API: server-side KIN mentor endpoint; store the API key in environment variables only
- GitHub: source control
- Vercel: deployment and custom domain

Never commit API keys or `.env` files to GitHub.
