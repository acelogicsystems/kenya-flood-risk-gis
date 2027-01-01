import fs from "node:fs";
import path from "node:path";

const DATA_DIR = path.join("web", "public", "data");

// Approximate bounding box for Kenya (WGS84 / EPSG:4326)
const KENYA_BOUNDS = {
    minLng: 33.9,
    maxLng: 41.9,
    minLat: -4.7,
    maxLat: 5.1,
};

function checkCoord(coord, label, errors) {
    const [lng, lat] = coord;
    if (
        lng < KENYA_BOUNDS.minLng ||
        lng > KENYA_BOUNDS.maxLng ||
        lat < KENYA_BOUNDS.minLat ||
        lat > KENYA_BOUNDS.maxLat 
    ) {
        errors.push(`${label}: coordinate [${lng}, ${lat}] is outside Kenya`);
    }
}

const files = fs.readdirSync(DATA_DIR).filter((f) => f.endsWith(".geojson"));
const errors = [];

for (const file of files) {
    const fullPath = path.join(DATA_DIR, file);
    const data = JSON.parse(fs.readFileSync(fullPath, "utf8"));

    if (data.type !== "FeatureCollection" || !Array.isArray(data.features)) {
        errors.push(`${file}: must be a GeoJSON FeatureCollection`);
        continue;
    }

    for (const [i, feature] of data.features.entries()) {
        const geom = feature.geometry;
        const label = `${file} feature #${i + 1}`;

        if (geom.type === "Point") {
            checkCoord(geom.coordinates, label, errors);
        } else if (geom.type === "Polygon") {
            const ring = geom.coordinates[0];
            const first = ring[0];
            const last = ring[ring.length - 1];
            if (first[0] !== last[0] || first[1] !== last[1]) {
                errors.push(`${label}: Polygon ring is not closed`);
            }
            for (const coord of ring) {
            checkCoord(coord,  label, errors);
          }
        
        }
    }
}

if (errors.length > 0) {
    console.error("GeoJSON validation failed:");
    for (const err of errors) console.error(" -", err);
    process.exit(1);
}

console.log(`GeoJSON validation passed (${files.length} files checked).`);