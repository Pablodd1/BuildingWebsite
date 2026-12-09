const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
let failures = 0;

function fail(msg) {
  console.error('FAIL:', msg);
  failures += 1;
}

function pass(msg) {
  console.log('PASS:', msg);
}

// 1. Check no wrong hyphenated chatbot URL exists anywhere in code/data
function walk(dir, exts, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['node_modules', '.next', '.git', '.vercel'].includes(entry.name)) continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, exts, out);
    else if (exts.some((e) => entry.name.endsWith(e))) out.push(full);
  }
  return out;
}

const codeFiles = walk(ROOT, ['.js', '.jsx', '.mjs', '.json']);
const badChatbotRefs = [];
const badUrl = 'uni-' + 'tec-front-desk.vercel.app';
for (const f of codeFiles) {
  const txt = fs.readFileSync(f, 'utf8');
  if (txt.includes(badUrl)) {
    badChatbotRefs.push(path.relative(ROOT, f));
  }
}
if (badChatbotRefs.length > 0) fail(`Wrong chatbot URL found in: ${badChatbotRefs.join(', ')}`);
else pass('Zero occurrences of wrong hyphenated chatbot URL');

// 2. Check no basePrice or CartDrawer rendered in catalog or global chrome
const forbiddenCatalogPaths = [
  path.join(ROOT, 'app', 'catalogo'),
  path.join(ROOT, 'components', 'bi'),
  path.join(ROOT, 'app', 'layout-client.js'),
  path.join(ROOT, 'components', 'navbar', 'main.js'),
];
const priceOrCartLeaks = [];
for (const p of forbiddenCatalogPaths) {
  const files = fs.statSync(p).isDirectory() ? walk(p, ['.js', '.jsx']) : [p];
  for (const f of files) {
    const txt = fs.readFileSync(f, 'utf8');
    if (/\bbasePrice\b|\bCartDrawer\b|\bCartInit\b/.test(txt)) {
      priceOrCartLeaks.push(path.relative(ROOT, f));
    }
  }
}
if (priceOrCartLeaks.length > 0) fail(`Price/Cart leakage found in: ${priceOrCartLeaks.join(', ')}`);
else pass('Zero basePrice/CartDrawer/CartInit leakage in catalog & global layout');

// 3. Check biDictionary ES vs EN key parity
const dictSrc = fs.readFileSync(path.join(ROOT, 'utils', 'i18n', 'biDictionary.js'), 'utf8');
// Strip trailing helper export so we can evaluate object cleanly
const objMatch = dictSrc.match(/export const biDictionary = (\{[\s\S]*?\n\});/);
if (!objMatch) {
  fail('Could not parse biDictionary object');
} else {
  const biDictionary = new Function(`return (${objMatch[1]});`)();
  function collectKeys(obj, prefix = '') {
    let keys = [];
    if (Array.isArray(obj)) {
      keys.push(`${prefix}[length=${obj.length}]`);
      if (obj[0] && typeof obj[0] === 'object') {
        keys = keys.concat(collectKeys(obj[0], `${prefix}[]`));
      }
      return keys;
    }
    if (obj && typeof obj === 'object') {
      for (const k of Object.keys(obj)) {
        keys = keys.concat(collectKeys(obj[k], prefix ? `${prefix}.${k}` : k));
      }
      return keys;
    }
    keys.push(prefix);
    return keys;
  }
  const esKeys = new Set(collectKeys(biDictionary.es));
  const enKeys = new Set(collectKeys(biDictionary.en));
  const missingInEn = [...esKeys].filter((k) => !enKeys.has(k));
  const missingInEs = [...enKeys].filter((k) => !esKeys.has(k));
  if (missingInEn.length || missingInEs.length) {
    fail(`Dictionary parity mismatch. Missing EN: ${missingInEn.join(', ')} | Missing ES: ${missingInEs.join(', ')}`);
  } else {
    pass(`100% ES/EN dictionary key & array-length parity (${esKeys.size} keys)`);
  }
}

// 4. Verify critical local public assets exist on disk and ZERO UNITEC image paths remain
const requiredAssets = [
  'public/logo.png',
  'public/videos/bi-home-hero.mp4',
  'public/videos/bi-materials-hero.mp4',
  'public/videos/bi-ia-hero.mp4',
  'public/catalogs/catalogo-building-latam-es.pdf',
  'public/catalogs/product-catalog-usa-en.pdf',
  'static_data/americas_countries.json',
  'public/raster/bi/bi-home-hero-showcase.webp',
  'public/raster/bi/bi-ia-hero-studio.webp',
  'public/raster/bi/bi-upvc-roofing.webp',
  'public/raster/bi/bi-marble-feature-wall.webp',
  'public/raster/bi/bi-wpc-fluted-interior.webp',
  'public/raster/bi/bi-building-ai-visualizer.webp',
  'public/raster/bi/bi-wpc-outdoor-deck.webp',
  'public/raster/bi/bi-marble-bathroom.webp',
  'public/raster/bi/bi-marble-hospitality.webp',
  'public/raster/bi/bi-wpc-living-ceiling.webp',
  'public/raster/bi/bi-wpc-office-lobby.webp',
  'public/raster/bi/bi-home-ai-studio.webp',
  'public/raster/bi/bi-home-ai-device.webp',
  'public/raster/bi/bi-units-materials-hero.webp',
  'public/raster/bi/bi-units-ai-hero.webp',
  'public/raster/bi/bi-kitchen-marble-island.webp',
  'public/raster/bi/bi-acoustic-studio-wall.webp',
  'public/raster/bi/bi-3d-sculpted-wall.webp',
  'public/raster/bi/bi-hotel-shower-suite.webp',
  'public/raster/bi/bi-botanical-patio-wall.webp',
  'public/raster/bi/bi-rooftop-terrace-lounge.webp',
  'public/raster/bi/bi-ai-concierge-desk.webp',
];
const missingAssets = requiredAssets.filter((rel) => !fs.existsSync(path.join(ROOT, rel)));
if (missingAssets.length) fail(`Missing local assets: ${missingAssets.join(', ')}`);
else pass(`All ${requiredAssets.length} required local media/PDF assets verified on disk`);

const blogsData = JSON.parse(fs.readFileSync(path.join(ROOT, 'static_data', 'blogs_es.json'), 'utf8'));
const blogImgSet = new Set(blogsData.map((b) => b.image));
if (blogImgSet.size !== blogsData.length) {
  fail(`Duplicate images detected across blog articles (${blogImgSet.size}/${blogsData.length} unique)`);
} else {
  pass(`All ${blogsData.length} blog articles have unique non-repeating images`);
}

// 5. Verify Daniel review rules on active components, routes, blog, settings, llms
const biReviewTargets = [
  ...walk(path.join(ROOT, 'components', 'bi'), ['.js', '.jsx']),
  ...walk(path.join(ROOT, 'components', 'ui'), ['.js', '.jsx']),
  ...walk(path.join(ROOT, 'components', 'navbar'), ['.js', '.jsx']),
  ...walk(path.join(ROOT, 'components', 'footer'), ['.js', '.jsx']),
  path.join(ROOT, 'app', 'layout.js'),
  path.join(ROOT, 'app', 'policies', 'page.js'),
  path.join(ROOT, 'app', 'terms', 'page.js'),
  path.join(ROOT, 'app', 'unidades', 'page.js'),
  path.join(ROOT, 'app', 'unidades', 'building-tech', 'page.js'),
  path.join(ROOT, 'app', 'blog', 'page.js'),
  path.join(ROOT, 'static_data', 'blogs_es.json'),
  path.join(ROOT, 'static_data', 'site_settings.json'),
  path.join(ROOT, 'static_data', 'seo_overrides.json'),
  path.join(ROOT, 'utils', 'i18n', 'biDictionary.js'),
  path.join(ROOT, 'utils', 'seoMetadata.js'),
  path.join(ROOT, 'public', 'llms.txt'),
  path.join(ROOT, 'public', 'llm.txt'),
  path.join(ROOT, 'public', 'llms-full.txt'),
];
const badTermLeaks = [];
for (const f of biReviewTargets) {
  const txt = fs.readFileSync(f, 'utf8');
  const hits = [];
  if (/\bBuilding AI\b/.test(txt)) hits.push('Building AI');
  if (/Building AI App|Building IA App/.test(txt)) hits.push('Building AI/IA App');
  if (/Building Tech/i.test(txt)) hits.push('Building Tech');
  if (/Medell[ií]n/i.test(txt)) hits.push('Medellin');
  if (/Google Play|google_play/i.test(txt)) hits.push('Google Play');
  if (/ISO 9001 CERTIFIED QUALITY/i.test(txt)) hits.push('ISO 9001 CERTIFIED QUALITY');
  if (/hero-video\.mp4|\/raster\/top\.jpg|\/raster\/containers\.webp|\/raster\/interior\.webp/i.test(txt)) {
    hits.push('legacy unitec media');
  }
  if (hits.length) badTermLeaks.push(`${path.relative(ROOT, f)} (${hits.join(', ')})`);
}
if (badTermLeaks.length) {
  fail(`Review regressions found in:\n  ${badTermLeaks.join('\n  ')}`);
} else {
  pass('Zero Building AI / Building Tech / Medellin / Google Play / legacy media regressions');
}

const unitecImgLeaks = [];
for (const f of walk(path.join(ROOT, 'components'), ['.js', '.jsx']).concat([
  path.join(ROOT, 'static_data', 'blogs_es.json'),
  path.join(ROOT, 'utils', 'catalogHelpers.js'),
  path.join(ROOT, 'utils', 'i18n', 'biDictionary.js'),
])) {
  const txt = fs.readFileSync(f, 'utf8');
  if (/unitec-logo\.png|-unitec\.webp/i.test(txt)) {
    unitecImgLeaks.push(path.relative(ROOT, f));
  }
}
if (unitecImgLeaks.length) fail(`UNITEC image references found in: ${unitecImgLeaks.join(', ')}`);
else pass('Zero UNITEC logo/image references in Building Innovation components & blog data');

if (failures > 0) {
  console.error(`\nVerification FAILED with ${failures} issue(s).`);
  process.exit(1);
}
console.log('\nALL VERIFICATION CHECKS PASSED!');
