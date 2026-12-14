# IMDB-Vue

This template should help get you started developing with Vue 3 in Vite.

## Recommended IDE Setup

[VSCode](https://code.visualstudio.com/) + [Volar](https://marketplace.visualstudio.com/items?itemName=Vue.volar) (and disable Vetur).

## Customize configuration

See [Vite Configuration Reference](https://vitejs.dev/config/).

## API key

This app uses the [OMDb API](https://www.omdbapi.com/). The key is not stored in the code.

1. Copy `.env.example` to `.env.local`.
2. Set `VITE_OMDB_API_KEY` to your own OMDb key.

`.env.local` is ignored by git, so the key stays on your machine. Note that Vite puts `VITE_` variables into the built JavaScript, so anyone visiting a deployed copy can still see the key. Use a key with a low request limit, or call OMDb through a small server-side proxy if that matters.

## Project Setup

```sh
npm install
```

### Compile and Hot-Reload for Development

```sh
npm run dev
```

### Compile and Minify for Production

```sh
npm run build
```
