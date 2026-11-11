HSL Map Site
====================

### Development

Requires Node 24 (see `engines` in `package.json`).

Install dependencies:

```
npm install
```

Start server:
```
npm start
```

Open [http://localhost:4000/](http://localhost:4000/)

Lint and test (what CI runs):
```
npm run check-and-build
```

### Running in Docker

```
docker build --target production -t hsl-map-site .
docker run -d -p 4000:4000 hsl-map-site
```

### CI/CD and releases

CI uses the shared `ci-cd-typescript.yml` workflow from `HSLdevcom/transitdata-shared-workflows`.
Pushes to `main` publish `hsldevcom/hsl-map-site:edge`. To release, run `npm version <x.y.z>`
and `git push --follow-tags`; the `v*` tag publishes `X.Y.Z` and `X.Y` image tags (plus `X` from 1.0.0 on).
