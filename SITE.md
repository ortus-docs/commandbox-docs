# commandbox.boxlang.io (site source)

The CommandBox website, built with [bx-sites](https://github.com/ortus-boxlang/bx-sites) and published to GitHub Pages.

```text
├── bxsites.yaml         site config, including the latestVersion variable
└── src/                 content root (source: src)
    ├── index.md         home page (layout: home)
    ├── get-started/     install guide
    ├── course/          the 15 lesson course
    ├── releases/        latest release and downloads
    ├── data/courses.yaml
    ├── assets/          logos, favicon, social image
    └── .overrides/bootstrap/
        ├── home.bxm            the home page layout
        └── assets/             home.css, commandbox.css, commandbox.js
```

## Build locally

You need BoxLang 1.18 or newer.

```bash
bx-module install bx-sites
bxSites build && bxSites serve
```

`bxSites serve` builds the site and serves it locally with live reload. The social cards are drawn with `bx-image`, so if a build stops with `Function [imageNew] not found`, also run `bx-module install bx-image`.

## Release version

The latest CommandBox version is one variable in `bxsites.yaml`:

```yaml
variables:
  latestVersion: "7.0.0"
```

Pages read it as `{{ latestVersion }}`, and the home page template reads it from the site config. Change it once and every page, the install steps, the FAQ and the Releases page pick it up on the next build.

## Publishing

`.github/workflows/site.yml` builds the site on every pull request that touches `src/` or `bxsites.yaml`, and publishes it to the `gh-pages` branch when the default branch changes. In the repository settings, set Pages to deploy from the `gh-pages` branch and the custom domain to `commandbox.boxlang.io`.

The rest of this repository is the GitBook source for https://commandbox.ortusbooks.com. The site content root is `src/`, so nothing in the GitBook files is read or changed by the site build.
