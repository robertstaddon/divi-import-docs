#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

// Resolve the installed Divi source without hardcoding a personal path.
// Order: DIVI_SOURCE env -> git-ignored `.divi-source` pointer file -> sibling `../Divi`.
function resolveDefaultDivi() {
  if (process.env.DIVI_SOURCE) return path.resolve(process.env.DIVI_SOURCE);
  const pointer = path.join(ROOT, '.divi-source');
  if (fs.existsSync(pointer)) {
    const p = fs.readFileSync(pointer, 'utf8').trim();
    if (p) return path.resolve(ROOT, p);
  }
  return path.resolve(ROOT, '..', 'Divi');
}
const DEFAULT_DIVI = resolveDefaultDivi();
const DEEP_MODULES = new Set([
  'section', 'row', 'row-inner', 'column', 'column-inner', 'group',
  'text', 'heading', 'image', 'button', 'blurb', 'cta', 'divider', 'icon',
  'icon-list', 'icon-list-item', 'accordion', 'accordion-item', 'toggle',
  'tabs', 'tab', 'slider', 'slide', 'testimonial', 'team-member',
  'pricing-tables', 'pricing-table', 'number-counter', 'circle-counter',
  'counters', 'counter', 'countdown-timer', 'contact-form', 'contact-field',
  'signup', 'video', 'gallery', 'menu', 'code', 'social-media-follow',
  'social-media-follow-network', 'blog', 'fullwidth-header', 'fullwidth-image',
  'fullwidth-slider', 'fullwidth-menu',
]);

function parseArgs(argv) {
  const out = { divi: DEFAULT_DIVI };
  for (let i = 0; i < argv.length; i += 1) {
    if (argv[i] === '--divi') out.divi = path.resolve(argv[++i]);
    else if (argv[i] === '--validate') out.validate = path.resolve(argv[++i]);
    else if (argv[i] === '--help') out.help = true;
    else throw new Error(`Unknown argument: ${argv[i]}`);
  }
  return out;
}

function readJson(file) {
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}

function writeJson(file, value) {
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, `${JSON.stringify(value, null, 2)}\n`);
}

function clean(value) {
  if (Array.isArray(value)) return value.map(clean);
  if (!value || typeof value !== 'object') return value;
  const result = {};
  for (const [key, item] of Object.entries(value)) {
    if (item !== undefined) result[key] = clean(item);
  }
  return result;
}

function fieldFromNode(node, traversalPath) {
  if (!node || typeof node !== 'object' || Array.isArray(node) || !node.attrName) return null;
  const component = node.component || {};
  const props = component.props || {};
  const options = props.options && typeof props.options === 'object'
    ? Object.keys(props.options)
    : undefined;
  return clean({
    path: node.subName ? `${node.attrName}.${node.subName}` : node.attrName,
    attrName: node.attrName,
    subName: node.subName,
    traversalPath: traversalPath.join('.'),
    label: node.label,
    description: node.description,
    category: node.category,
    groupSlug: node.groupSlug,
    groupType: node.groupType,
    component: component.name,
    componentType: component.type,
    options,
    features: node.features,
    default: node.default,
    render: node.render,
    priority: node.priority,
  });
}

function collectFields(value, traversalPath = [], fields = [], seen = new Set()) {
  if (!value || typeof value !== 'object') return fields;
  if (Array.isArray(value)) {
    value.forEach((item, index) => collectFields(item, [...traversalPath, String(index)], fields, seen));
    return fields;
  }
  const field = fieldFromNode(value, traversalPath);
  if (field) {
    const key = `${field.path}|${field.label || ''}|${field.component || ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      fields.push(field);
    }
  }
  for (const [key, child] of Object.entries(value)) {
    collectFields(child, [...traversalPath, key], fields, seen);
  }
  return fields;
}

function collectGroups(moduleJson) {
  const groups = [];
  for (const [elementName, element] of Object.entries(moduleJson.attributes || {})) {
    for (const area of ['innerContent', 'advanced', 'decoration', 'meta']) {
      const settings = element && element.settings && element.settings[area];
      if (!settings || typeof settings !== 'object') continue;
      for (const [groupName, definition] of Object.entries(settings)) {
        groups.push(clean({
          path: `${elementName}.${area}.${groupName}`,
          element: elementName,
          area,
          group: groupName,
          groupType: definition && definition.groupType,
          component: definition && definition.component && definition.component.name,
        }));
      }
    }
  }
  return groups;
}

function loadModule(moduleFile, componentsRoot) {
  const dir = path.dirname(moduleFile);
  const source = readJson(moduleFile);
  const renderDefaultsFile = path.join(dir, 'module-default-render-attributes.json');
  const styleDefaultsFile = path.join(dir, 'module-default-printed-style-attributes.json');
  return clean({
    schemaVersion: 1,
    source: path.relative(componentsRoot, moduleFile).replaceAll('\\', '/'),
    name: source.name,
    slug: source.name.replace(/^divi\//, ''),
    title: source.title,
    titles: source.titles,
    category: source.category,
    d4Shortcode: source.d4Shortcode,
    parentName: source.parentName,
    childrenName: source.childrenName || [],
    moduleClassName: source.moduleClassName,
    elements: Object.keys(source.attributes || {}),
    groups: collectGroups(source),
    fields: collectFields(source.attributes || {}).sort((a, b) => a.path.localeCompare(b.path)),
    attributeDefinitions: source.attributes || {},
    defaults: {
      render: fs.existsSync(renderDefaultsFile) ? readJson(renderDefaultsFile) : {},
      printedStyle: fs.existsSync(styleDefaultsFile) ? readJson(styleDefaultsFile) : {},
    },
  });
}

function escapeTable(value) {
  if (value === undefined || value === null) return '';
  return String(value).replaceAll('|', '\\|').replaceAll('\n', ' ');
}

function moduleMarkdown(module) {
  const rows = module.fields.map((field) => {
    const states = field.features
      ? [
          field.features.responsive === false ? '' : 'R',
          field.features.hover === false ? '' : 'H',
          field.features.sticky === false ? '' : 'S',
        ].filter(Boolean).join('')
      : '';
    const allowed = field.options ? field.options.join(', ') : field.component || '';
    return `| \`${escapeTable(field.path)}\` | ${escapeTable(field.label)} | ${escapeTable(allowed)} | ${states} |`;
  });
  return [
    `# ${module.title} (\`${module.name}\`)`,
    '',
    '> Generated from the installed Divi 5 `module.json`. Do not edit manually. Shared design value shapes are in `../../schema/decoration-groups.json`.',
    '',
    `- D4 shortcode: \`${module.d4Shortcode || 'none'}\``,
    `- Category: \`${module.category || ''}\``,
    `- Parent: \`${module.parentName || 'none'}\``,
    `- Children: ${(module.childrenName || []).map((v) => `\`${v}\``).join(', ') || 'none'}`,
    `- Elements: ${module.elements.map((v) => `\`${v}\``).join(', ')}`,
    '',
    '## Field paths',
    '',
    '`R` = responsive; `H` = hover; `S` = sticky. Absence means unsupported or unspecified.',
    '',
    '| Attribute path | Label | Component / allowed values | States |',
    '|---|---|---|---|',
    ...(rows.length ? rows : ['| — | No explicit fields | — | — |']),
    '',
    '## Group paths',
    '',
    ...module.groups.map((group) => `- \`${group.path}\`${group.component ? ` — \`${group.component}\`` : ''}`),
    '',
    '## Default attributes',
    '',
    '```json',
    JSON.stringify(module.defaults, null, 2),
    '```',
    '',
  ].join('\n');
}

function indexMarkdown(modules) {
  return [
    '# Divi 5 module index',
    '',
    '> Generated. For exact field metadata use `../../schema/modules-index.json` and `../../schema/modules/<slug>.json`.',
    '',
    '| Block | Title | Category | Parent | Children | Deep reference |',
    '|---|---|---|---|---|---|',
    ...modules.map((module) => {
      const deep = DEEP_MODULES.has(module.slug) ? `[open](./${module.slug}.md)` : 'schema only';
      return `| \`${module.name}\` | ${escapeTable(module.title)} | ${escapeTable(module.category)} | ${escapeTable(module.parentName)} | ${(module.childrenName || []).map((v) => `\`${v}\``).join(', ')} | ${deep} |`;
    }),
    '',
  ].join('\n');
}

function findModuleFiles(directory) {
  const files = [];
  for (const entry of fs.readdirSync(directory, { withFileTypes: true })) {
    const item = path.join(directory, entry.name);
    if (entry.isDirectory()) files.push(...findModuleFiles(item));
    else if (entry.isFile() && entry.name === 'module.json') files.push(item);
  }
  return files;
}

function generate(diviRoot) {
  const components = path.join(
    diviRoot,
    'includes', 'builder-5', 'visual-builder', 'packages',
    'module-library', 'src', 'components',
  );
  if (!fs.existsSync(components)) {
    throw new Error(`Divi module component directory not found: ${components}`);
  }
  const modules = findModuleFiles(components)
    .map((moduleFile) => loadModule(moduleFile, components))
    .sort((a, b) => a.name.localeCompare(b.name));

  const schemaDir = path.join(ROOT, 'schema', 'modules');
  const docsDir = path.join(ROOT, 'reference', 'modules');
  fs.mkdirSync(schemaDir, { recursive: true });
  fs.mkdirSync(docsDir, { recursive: true });

  for (const old of fs.readdirSync(schemaDir).filter((name) => name.endsWith('.json'))) {
    fs.unlinkSync(path.join(schemaDir, old));
  }
  for (const old of fs.readdirSync(docsDir).filter((name) => name.endsWith('.md'))) {
    fs.unlinkSync(path.join(docsDir, old));
  }

  modules.forEach((module) => writeJson(path.join(schemaDir, `${module.slug}.json`), module));
  writeJson(path.join(ROOT, 'schema', 'modules-index.json'), {
    schemaVersion: 1,
    generatedFrom: 'includes/builder-5/visual-builder/packages/module-library/src/components',
    count: modules.length,
    modules: modules.map(({ name, slug, title, titles, category, d4Shortcode, parentName, childrenName, elements }) =>
      clean({ name, slug, title, titles, category, d4Shortcode, parentName, childrenName, elements })),
  });

  const deepModules = modules.filter((module) => DEEP_MODULES.has(module.slug));
  deepModules.forEach((module) => {
    fs.writeFileSync(path.join(docsDir, `${module.slug}.md`), moduleMarkdown(module));
  });
  fs.writeFileSync(path.join(docsDir, 'INDEX.md'), indexMarkdown(modules));
  console.log(`Generated ${modules.length} module schemas and ${deepModules.length} deep references.`);
}

function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Usage: node scripts/generate.js [--divi <Divi theme root>] [--validate <layout.json>]');
    return;
  }
  generate(path.resolve(args.divi));
  if (args.validate) {
    require('./validate.js').validateFile(args.validate);
  }
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(error.stack || error.message);
    process.exitCode = 1;
  }
}

module.exports = { generate };
