# Personal Portfolio

Source for [anarayan.dev](https://anarayan.dev/): one page of text, two subpages, and an ASCII drawing. Built with **Next.js**, **TypeScript** and **Tailwind CSS**, and shipped as a fully static export with no server runtime.

## Running it

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Where things live

- **`src/data/content.ts`** is everything written on the site. Editing the copy means editing this file and nothing else.
- **`src/data/ascii.ts`** is the character grid behind the header drawing, one colour band per cell.
- **`src/components/`** holds the pieces the pages are assembled from.
- **`src/app/`** holds the routes, metadata and global styles.

## Building

```bash
npm run build
```

That writes a static site to `out/`, which is what gets deployed. `npm run preview` serves the same directory locally so you can check the built output before shipping it.

## Type

**Source Code Pro**, self-hosted from `public/fonts` and licensed under the SIL Open Font License.
