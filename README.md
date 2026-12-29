# Afiq: Senior Network and Security Engineer

A personal site: a minimal dark portfolio with a work list, case studies, a 3D explorations space and an information page. It is plain HTML, CSS and JavaScript, with no build step. It runs on Cloudflare.

## Put it online

1. Sign in at [dash.cloudflare.com](https://dash.cloudflare.com) and open **Workers & Pages**.
2. Select **Create application**, then **GitHub**, and allow access to this repository if asked.
3. Choose `test1` and keep `test1` as the project name. Leave the build command empty and the deploy command as `npx wrangler deploy`.
4. Select **Save and Deploy**, wait for it to finish, then open the `workers.dev` address it shows.

After that, every push to `main` updates the site.

## Make it yours

- **Change the content:** edit `site/content.js`. Anything marked "Sample" is an example to replace.
- **Add pictures:** put them in `site/images/` and set their paths in `site/content.js`, for example `images/me.jpg`.
- **View it on your computer:** open `site/index.html`. A custom portrait photo only shows on the live site or with `npx wrangler dev` (needs Node.js).

Font: Instrument Sans, under the SIL Open Font License (`site/fonts/LICENSE.txt`).
