# Adrian Covaciu's portfolio

This is a static Astro site. Its content is maintained in
[`src/data/profile.ts`](src/data/profile.ts); it does not fetch projects or
certifications automatically.

The homepage includes About, Experience, Certifications & Training, Skills,
Projects, and Contact sections.

## Before publishing

Edit `src/data/profile.ts` and review the following:

- **Profile:** confirm `name`, `role`, `tagline`, and the grouped `skills` lists.
- **Animated roles:** review `roleTitles`; the first entry is shown without animation for visitors who prefer reduced motion.
- **Contact:** confirm `socials.email` and `socials.homepage`; add a LinkedIn
  profile URL if desired.
- **GitHub:** confirm `socials.github` and the `platform-live-state` repository URL.
- **Certifications and training:** review the names. Dates and issuers are not
  listed in the CV; add them only when verified. Set `badgeUrl` for each
  certification with a credential page. Training icons are stored in
  [`public/icons`](public/icons); the Red Hat and Python icons are from
  [Simple Icons](https://simpleicons.org/) (CC0).
- **Projects:** confirm the repository URLs, descriptions, and technology tags.
  Add or remove project entries as appropriate.
- **Experience:** verify the roles, companies, periods, summaries, and
  `technologies` lists against your records before publishing.

Empty project links appear on the page as a reminder rather than directing
visitors to a placeholder address.

The page title is built from `name` and `role`, and the description for search
engines comes from `tagline`. The favicon is
[`public/favicon.svg`](public/favicon.svg); replace it if you change the
initials or want your own branding.

## Running and publishing

The project requires the Node.js version specified in `package.json`. From this
directory, install dependencies with `npm install`, start a local server with
`npm run dev`, and create the static site with `npm run build`. The generated
site is in `dist/`; upload that directory to a static hosting provider or
configure the provider to run the build and publish `dist/`.

### Docker

From this directory, build and run the production image:

```bash
docker build -t density-debris .
docker run --rm -p 127.0.0.1:8080:8080 density-debris
```

Open `http://localhost:8080`. The build stage generates the static site; the
runtime stage serves it with unprivileged Nginx on port 8080. For deployment,
publish the image to a registry and configure your ingress or reverse proxy to
forward to port 8080 and terminate HTTPS.

Choose a domain and configure it with your hosting provider if you want a
custom address. No hosting provider, domain, or deployment pipeline is
configured by this project. If publishing under a URL subpath rather than the
domain root, configure Astro's `base` in
[`astro.config.mjs`](astro.config.mjs) to match that subpath.
