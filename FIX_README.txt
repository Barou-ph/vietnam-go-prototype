VIETNAM GO - FIX MISSING IMAGE IMPORT

1. Stop the dev server with Ctrl+C.
2. Extract this ZIP into the project root (the folder containing package.json).
3. Allow Windows to replace app/page.tsx.
4. Run: npm run dev
5. Open http://localhost:3000 (or the port printed by Next.js).

Fix: adds `import Image from 'next/image';` to app/page.tsx.
No other project files are changed.
