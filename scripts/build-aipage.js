#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const rootDir = path.resolve(__dirname, '..');
const templatePath = path.join(rootDir, 'src', 'bomi-map.template.html');
const leafletCssPath = path.join(rootDir, 'src', 'vendor', 'leaflet', 'leaflet.css');
const leafletJsPath = path.join(rootDir, 'src', 'vendor', 'leaflet', 'leaflet.js');
const routesPath = path.join(rootDir, 'src', 'v7-routes.json');
const outPath = path.join(rootDir, 'dist', 'bomi-travel-map.html');
const docsOutPath = path.join(rootDir, 'docs', 'index.html');

const leafletCss = fs.readFileSync(leafletCssPath, 'utf8');
const leafletJs = fs.readFileSync(leafletJsPath, 'utf8').replace(/<\/script>/gi, '<\\/script>');
const routesJson = JSON.stringify(JSON.parse(fs.readFileSync(routesPath, 'utf8')));

const template = fs.readFileSync(templatePath, 'utf8');
const rendered = template
  .replace('/*__LEAFLET_CSS__*/', () => leafletCss)
  .replace('/*__LEAFLET_JS__*/', () => leafletJs)
  .replace('/*__TRIP_ROUTES_JSON__*/', () => routesJson);

fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, rendered, 'utf8');
fs.mkdirSync(path.dirname(docsOutPath), { recursive: true });
fs.writeFileSync(docsOutPath, rendered, 'utf8');
console.log(`Built ${outPath} & ${docsOutPath} (${Buffer.byteLength(rendered, 'utf8')} bytes)`);

