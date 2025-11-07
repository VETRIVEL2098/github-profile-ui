# Angular GitHub Profile - Complete

This project recreates the GitHub profile page and is pre-wired to fetch data for **shreeramk**. using Angular 17

## How to run
1. `npm install`
2. (Optional) Add a GitHub personal access token in `src/environments/environment.ts` to increase GraphQL rate limits.
3. `npm start` or `ng serve`
4. Open http://localhost:4200

## Notes
- Contributions are fetched via GitHub GraphQL `contributionsCollection` (may require token for higher rate limits).
- Profile and repos are fetched via GitHub REST API (`/users/:username`, `/users/:username/repos`).