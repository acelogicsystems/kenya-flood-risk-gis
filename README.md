# Kenya flood Risk & Critical Infrastructure web-GIS

[https://github.com/acelogicsystems/kenya-flood-risk-gis/actions/workflows/ci.yml/badge.svg]

An interactive web-GIS dashboard built with **Next.js, TypeScript, Leaflet and Recharts**, backed by a full **CI/CD pipeline** with automated testing, Geojson spatial validation, security audits and continuous deployment on vercel.

**Live Demo:** https://kenya-flood-risk-gis.vercel.app

## Features
- Layered GeoJSON critical facilities (points) and flood hazard zones (polygons)
- Built-in Leaflet layer switcher and clickable attribute popups
- Interactive risk filtering (`All`/ `High` / `Medium` / `Low`)
- Live KPI ssummary cards and Recharts risk distribution bar chart 
- Filtered CSV  export for Excel, LibreOffice Calc or QGIS

## CI/CD Pipeline
Every Pull Request targeting `master` automatically runs:
1. Next.js route type generation (`next typegen`)
2. TypeScript type-checking (`tsc --noEmit`)
3. Production security audit (`npm audit --omit=dev --audit-level=high`)
4. Eslint code quality checks (`npm run lint`)
5. Vitest unit tests (`npm test`)
6. GeoJSON bounding-box & closed-ring validation (`node gis/scripts/validate-geojson.mjs`)
7. Next.js production build (`npm run build`)
8. Automatic Vercel **Preview Deployment** (promoted to production on merge)