# Portfolio Site

Simple static portfolio page: name banner + clickable project cards.

## Add a project

Open `data.js` and add an object to the `projects` array:

```js
{
  title: "Project Name",
  description: "One-line description.",
  url: "https://link-to-project"
}
```

## Add a link (GitHub, LinkedIn, resume, etc.)

Open `data.js` and add an object to the `links` array:

```js
{ label: "GitHub", url: "https://github.com/yourusername" }
```

## Preview locally

```
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy (GitHub Pages)

1. Create a GitHub repo (e.g. `<username>.github.io` for a root-level URL, or any name for a `/reponame` URL).
2. Push this folder's contents to the `main` branch.
3. In the repo's Settings → Pages, set the source to the `main` branch, root folder.
4. Site goes live at `https://<username>.github.io` (or `https://<username>.github.io/<reponame>`).
