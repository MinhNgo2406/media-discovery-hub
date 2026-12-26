# Media Discovery Hub

Browse this week's trending movies, search by title, and save a watchlist that stays in your browser between visits.

**React 19 · TypeScript · React Router · Tailwind CSS · Vite**

<img src="docs/preview.png" width="100%" alt="Watchlist before the first movie is saved">

## Follow a search through the app

1. [HomePage](src/pages/HomePage.tsx) shows weekly trends when the search field is empty. The [debounce hook](src/hooks/useDebounce.ts) waits for a 500 ms pause in typing before updating the query.
2. The page requests matching movies from TMDB, shows [loading placeholders](src/components/MovieSkeleton.tsx), and displays an error if the request fails.
3. Open a card to visit the [movie detail page](src/pages/MovieDetailPage.tsx). The [watchlist provider](src/context/WatchlistContext.tsx) shares saved movies across routes and writes changes to localStorage. The list is specific to this browser.

## Run locally

Use Node.js and npm (tested with Node.js 26). From the project root, run `npm ci`.

Create a file named `.env.local` in the project root with your TMDB API key.

```dotenv
VITE_TMDB_API_KEY=replace_with_your_tmdb_api_key
```

Run `npm run dev` and open the local URL printed by Vite. Restart the server after changing the key. Vite includes this value in the browser bundle, so keep private credentials out of it.

## Check the app

- Run `npm run lint` for ESLint and `npm run build` for TypeScript checks and a production bundle.
- Run `npm run preview` after building. Search for a movie, save it, open `/watchlist`, and reload. The movie should still be there.
- Clear the search field on the home page to return to weekly trends.

Movie data and images come from [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB.
