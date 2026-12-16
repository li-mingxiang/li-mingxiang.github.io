# Mingxiang Li · Academic Homepage

Personal academic site at https://li-mingxiang.github.io/ built with [PRISM](https://github.com/xyjoey/PRISM). English is the default. Edit the matching files in `content/` and `content_zh/` together. Public contact details live in `content/config.toml`.

## Local development

Use Node.js 22. Run `npm ci` followed by `npm run dev` for development. For the production preview, run the following from the repository root.

```sh
npm run build
node check-export.mjs
node preview.mjs
```

Open http://127.0.0.1:4173/ after stopping any previous preview on that port. The preview serves only the static export. When updating publications or affiliations, review the content assertions in `check-export.mjs` and structured data in `src/app/layout.tsx`.

## Deployment

Select **GitHub Actions** under **Settings → Pages → Build and deployment → Source**. The Pages workflow runs on pushes to `main` or manual dispatch on that branch in `li-mingxiang/li-mingxiang.github.io`. It publishes `out/` at the domain root. Do not commit generated files.

Optional repository variables `GOOGLE_SITE_VERIFICATION` and `BING_SITE_VERIFICATION` take only the verification meta tag content values. After deployment check the canonical URL, robots.txt and sitemap.xml.

## Licenses

See [PRISM MIT license](LICENSE) and [original AcadHomepage MIT license](LICENSE.AcadHomepage).
