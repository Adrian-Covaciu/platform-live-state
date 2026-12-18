# Adrian Covaciu's portfolio

This is a static Astro site. Its content is maintained in
[`src/data/profile.ts`](src/data/profile.ts); it does not fetch projects or
certifications automatically.

The homepage includes About, Experience, Education & Certifications, Skills,
Projects, Blog, and Contact sections. Certification entries are shown under
Education & Certifications because no separate education records are currently
defined. Blog displays an empty state until posts are added.

## Before publishing

Edit `src/data/profile.ts` and review the following:

- **Profile:** confirm `name`, `role`, `tagline`, and the `skills` list.
- **Animated roles:** review `roleTitles`; the first entry is shown without animation for visitors who prefer reduced motion.
- **LinkedIn:** set `socials.linkedin` to your full profile URL.
- **GitHub:** confirm `socials.github` and the `platform-live-state` repository URL.
- **Credly:** set `socials.credly` to your profile URL. Set each certification's
  `badgeUrl` to its individual badge URL.
- **Certifications:** verify the names, issuers, and dates. These are currently
  example details; set `placeholder` to `false` on each entry only after
  confirming it, or remove the entry.
- **Projects:** add the actual Hivebox repository URL, or remove that entry.
  Review both descriptions and technology tags. Add or remove project entries
  as appropriate.
- **Experience:** replace the example roles, companies, periods, and summaries
  with your own. Set `placeholder` to `false` on each completed entry, or remove
  the entry.

Empty links appear on the page as a reminder rather than directing visitors to a
placeholder address. Entries marked `placeholder: true` remain visible with a
notice until you update them.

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

Choose a domain and configure it with your hosting provider if you want a
custom address. No hosting provider, domain, or deployment pipeline is
configured by this project. If publishing under a URL subpath rather than the
domain root, configure Astro's `base` in
[`astro.config.mjs`](astro.config.mjs) to match that subpath.
