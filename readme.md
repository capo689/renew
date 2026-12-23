# RENEW Bend

[Visit the event site](https://www.renewbend.com/) · Next.js and TypeScript · Client project

I built the event website and the checks that keep its content consistent. The site separates the event copy and asset manifest from the components that render them. That gives a reviewer a way to check the material before approving a release.

## Follow a change

1. Inspect [the content module](content/copy.ts) and [asset manifest](content/renew-asset-manifest.json).
2. Follow the data through [the routes](app) and [shared components](components).
3. Run [content validation](scripts/validate-content.mjs) before reviewing the rendered page.

## Local review

Use a current Node.js LTS release with npm. From the repository root, run the following in order.

```sh
npm ci
npm test
npm run lint
npm run build
npm run dev
```

Open the local URL printed by Next.js. Check navigation and event information at phone and desktop widths. Confirm that linked destinations match the approved content. Stop the server with Ctrl+C.

`npm test` runs content validation and TypeScript checks. It does not exercise the browser or confirm third-party delivery. The production build is a separate step.

## Ownership

This repository documents my implementation for RENEW Bend. Publication and production configuration belong to the project maintainers. Coordinate changes with the event team before deployment. Keep local settings private and use synthetic data for testing. Client photographs, branding and copy require separate permission for reuse.
