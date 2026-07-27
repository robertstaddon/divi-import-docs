#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');

function issue(list, code, message, context = {}) {
  list.push({ code, message, ...context });
}

function parseBlocks(content, errors, warnings) {
  const tokenPattern = /<!--\s*(\/?)wp:(divi\/[a-z0-9-]+)([\s\S]*?)-->/gi;
  const stack = [];
  const blocks = [];
  let match;

  while ((match = tokenPattern.exec(content)) !== null) {
    const closing = match[1] === '/';
    const name = match[2].toLowerCase();
    let tail = match[3].trim();
    const selfClosing = !closing && tail.endsWith('/');
    if (selfClosing) tail = tail.slice(0, -1).trim();

    if (closing) {
      const open = stack.pop();
      if (!open || open.name !== name) {
        issue(errors, 'BLOCK_CLOSE_MISMATCH', `Closing ${name} does not match the current open block.`, {
          offset: match.index,
          expected: open && open.name,
        });
      }
      continue;
    }

    let attrs = {};
    if (tail) {
      try {
        attrs = JSON.parse(tail);
      } catch (error) {
        issue(errors, 'BLOCK_ATTRS_JSON', `Invalid attributes JSON for ${name}: ${error.message}`, {
          offset: match.index,
        });
      }
    }

    const block = {
      name,
      attrs,
      selfClosing,
      parent: stack.length ? stack[stack.length - 1].name : null,
      offset: match.index,
    };
    blocks.push(block);

    if (name !== 'divi/placeholder') {
      if (!Object.hasOwn(attrs, 'builderVersion')) {
        issue(warnings, 'NO_BUILDER_VERSION', `${name} has no builderVersion; Divi accepts this but real exports include it.`, {
          offset: match.index,
        });
      }
      if (!Object.hasOwn(attrs, 'modulePreset')) {
        issue(warnings, 'NO_MODULE_PRESET', `${name} has no modulePreset; use ["default"] unless deliberately omitted.`, {
          offset: match.index,
        });
      } else if (!Array.isArray(attrs.modulePreset) && typeof attrs.modulePreset !== 'string') {
        issue(errors, 'MODULE_PRESET_TYPE', `${name}.modulePreset must be a preset ID string or an array of preset IDs.`, {
          offset: match.index,
        });
      }
    }

    if (!selfClosing) stack.push(block);
  }

  stack.forEach((block) => {
    issue(errors, 'BLOCK_UNCLOSED', `${block.name} is not closed.`, { offset: block.offset });
  });
  return blocks;
}

function validateNesting(blocks, moduleIndex, errors, warnings) {
  const known = new Set((moduleIndex.modules || []).map((module) => module.name));
  known.add('divi/placeholder');
  const fullwidth = new Set((moduleIndex.modules || [])
    .filter((module) => module.category === 'fullwidth-module')
    .map((module) => module.name));
  const structural = new Set([
    'divi/placeholder', 'divi/section', 'divi/row', 'divi/row-inner',
    'divi/column', 'divi/column-inner', 'divi/group',
  ]);
  const indexByName = Object.fromEntries((moduleIndex.modules || []).map((module) => [module.name, module]));
  // module.json only declares childrenName on the parent; derive child -> allowed parents.
  const parentsByChild = {};
  for (const module of moduleIndex.modules || []) {
    for (const child of module.childrenName || []) {
      (parentsByChild[child] = parentsByChild[child] || []).push(module.name);
    }
  }

  for (const block of blocks) {
    if (!known.has(block.name)) {
      issue(warnings, 'UNKNOWN_MODULE', `${block.name} is not present in the generated Divi module catalog.`, {
        offset: block.offset,
      });
    }
    const parent = block.parent;
    let valid = true;
    if (block.name === 'divi/placeholder') valid = parent === null;
    else if (block.name === 'divi/section') valid = parent === 'divi/placeholder';
    else if (block.name === 'divi/row') valid = parent === 'divi/section';
    else if (block.name === 'divi/column') valid = parent === 'divi/row';
    else if (block.name === 'divi/row-inner') valid = parent === 'divi/column' || parent === 'divi/group';
    else if (block.name === 'divi/column-inner') valid = parent === 'divi/row-inner';
    // Group is a general column/group child; group-carousel also lists it in childrenName —
    // do not restrict group to carousel-only via the derived parentsByChild map.
    else if (block.name === 'divi/group') {
      valid = parent === 'divi/column' || parent === 'divi/column-inner' || parent === 'divi/group'
        || parent === 'divi/group-carousel';
    }
    else if (fullwidth.has(block.name)) valid = parent === 'divi/section';
    else {
      const definition = indexByName[block.name];
      const declaredParents = (definition && definition.parentName)
        ? [definition.parentName]
        : parentsByChild[block.name];
      if (declaredParents && declaredParents.length) {
        valid = declaredParents.includes(parent);
      } else {
        valid = parent === 'divi/column' || parent === 'divi/column-inner' || parent === 'divi/group';
      }
    }
    if (!valid) {
      issue(errors, 'INVALID_NESTING', `${block.name} cannot be nested directly in ${parent || 'the document root'}.`, {
        offset: block.offset,
      });
    }
    if (block.selfClosing && structural.has(block.name)) {
      issue(errors, 'STRUCTURE_SELF_CLOSING', `${block.name} is structural and must use paired delimiters.`, {
        offset: block.offset,
      });
    }
  }
}

const IMAGE_EXT_URL = /https?:\/\/[^\s"'\\<>]+\.(?:png|jpe?g|gif|webp|svg|avif|bmp|ico)(?:\?[^"'\\\s]*)?/gi;
const ATTR_SRC_OR_URL = /"(?:src|url)"\s*:\s*"(https?:\/\/[^"\\]+)"/gi;
const WP_SIZE_VARIANT = /^(https?:\/\/.+)-\d+x\d+(\.[a-z0-9]+)(\?.*)?$/i;

function isImageUrl(url) {
  return /\.(?:png|jpe?g|gif|webp|svg|avif|bmp|ico)(?:\?|$)/i.test(url);
}

function imageIsEmbedded(url, images) {
  const record = images[url];
  if (record && typeof record === 'object' && typeof record.encoded === 'string' && record.encoded.length) {
    return true;
  }
  // Native exports often reference WP intermediate sizes while embedding only the full file.
  const sized = url.match(WP_SIZE_VARIANT);
  if (sized) {
    const base = `${sized[1]}${sized[2]}${sized[3] || ''}`;
    const baseRecord = images[base];
    if (baseRecord && typeof baseRecord === 'object' && typeof baseRecord.encoded === 'string' && baseRecord.encoded.length) {
      return true;
    }
  }
  return false;
}

function collectReferencedImageUrls(document) {
  const urls = new Set();
  if (!document.data || typeof document.data !== 'object') return urls;
  for (const value of Object.values(document.data)) {
    const content = typeof value === 'string'
      ? value
      : value && typeof value.post_content === 'string'
        ? value.post_content
        : '';
    if (!content) continue;
    let match;
    IMAGE_EXT_URL.lastIndex = 0;
    while ((match = IMAGE_EXT_URL.exec(content)) !== null) {
      urls.add(match[0].replace(/[),.;]+$/, ''));
    }
    ATTR_SRC_OR_URL.lastIndex = 0;
    while ((match = ATTR_SRC_OR_URL.exec(content)) !== null) {
      if (isImageUrl(match[1])) urls.add(match[1]);
    }
  }
  return urls;
}

function validatePortableData(document, errors, warnings) {
  const colorIds = new Set();
  if (Array.isArray(document.global_colors)) {
    document.global_colors.forEach((entry, index) => {
      if (!Array.isArray(entry) || entry.length !== 2 || typeof entry[0] !== 'string' || !entry[0].startsWith('gcid-')) {
        issue(errors, 'GLOBAL_COLOR_SHAPE', `global_colors[${index}] must be [\"gcid-...\", {color,status,label}].`);
        return;
      }
      if (colorIds.has(entry[0])) issue(errors, 'GLOBAL_COLOR_DUPLICATE', `Duplicate global color ID ${entry[0]}.`);
      colorIds.add(entry[0]);
      const value = entry[1];
      if (!value || typeof value !== 'object' || typeof value.color !== 'string') {
        issue(errors, 'GLOBAL_COLOR_VALUE', `global_colors[${index}][1] must contain a string color.`);
      }
    });
  }

  const images = (document.images && typeof document.images === 'object' && !Array.isArray(document.images))
    ? document.images
    : {};

  for (const [url, image] of Object.entries(images)) {
    if (!/^https?:\/\//i.test(url)) {
      issue(warnings, 'IMAGE_KEY_URL', `Image map key is not an absolute HTTP(S) URL: ${url}.`);
    }
    if (!image || typeof image !== 'object' || typeof image.encoded !== 'string' || typeof image.url !== 'string') {
      issue(errors, 'IMAGE_SHAPE', `images[${JSON.stringify(url)}] must contain encoded, url, and id.`);
      continue;
    }
    if (!image.encoded.length) {
      issue(errors, 'IMAGE_EMPTY_ENCODED', `images[${JSON.stringify(url)}].encoded is empty; Divi skips malformed image payloads.`);
    }
    if (!Object.hasOwn(image, 'id')) {
      issue(warnings, 'IMAGE_MISSING_ID', `images[${JSON.stringify(url)}] should include id (use 0 when unknown).`);
    }
    if (image.url !== url) {
      issue(warnings, 'IMAGE_URL_MISMATCH', `Image key and image.url differ for ${url}.`);
    }
  }

  for (const url of collectReferencedImageUrls(document)) {
    if (!imageIsEmbedded(url, images)) {
      issue(warnings, 'IMAGE_NOT_EMBEDDED', `Content references ${url} with no matching non-empty images[] record; import will hot-link and skip Media Library upload.`);
    }
  }
}

function validateModuleAttrs(blocks, warnings) {
  for (const block of blocks) {
    if (block.name === 'divi/placeholder') continue;
    const slug = block.name.replace(/^divi\//, '');
    const schemaFile = path.join(ROOT, 'schema', 'modules', `${slug}.json`);
    if (!fs.existsSync(schemaFile)) continue;
    const schema = JSON.parse(fs.readFileSync(schemaFile, 'utf8'));
    // Keys observed in native exports that are not always present in module.json attributes.
    const exportOnly = {
      'divi/video': ['thumbnail'],
    };
    const allowed = new Set([
      ...schema.elements,
      ...Object.keys((schema.defaults && schema.defaults.render) || {}).filter((key) => key !== '_comment'),
      ...Object.keys((schema.defaults && schema.defaults.printedStyle) || {}).filter((key) => key !== '_comment'),
      ...(exportOnly[block.name] || []),
      'builderVersion', 'modulePreset', 'locked', 'globalModule',
    ]);
    for (const key of Object.keys(block.attrs)) {
      if (!allowed.has(key)) {
        issue(warnings, 'UNKNOWN_TOP_LEVEL_ATTR', `${block.name} has uncataloged top-level attr "${key}".`, {
          offset: block.offset,
        });
      }
    }
  }
}

function validateDocument(document, source = '<memory>') {
  const errors = [];
  const warnings = [];
  const required = ['context', 'data', 'presets', 'global_colors', 'global_variables', 'page_settings_meta', 'canvases', 'images', 'thumbnails'];

  if (!document || typeof document !== 'object' || Array.isArray(document)) {
    issue(errors, 'ROOT_TYPE', 'The JSON root must be an object.');
    return { source, valid: false, errors, warnings, stats: {} };
  }
  if (document.context !== 'et_builder') {
    issue(errors, 'CONTEXT', 'Visual Builder imports require context "et_builder".', {
      actual: document.context,
    });
  }
  required.filter((key) => !Object.hasOwn(document, key)).forEach((key) => {
    issue(warnings, 'MISSING_EXPORT_KEY', `Real Divi exports include top-level key "${key}".`);
  });
  if (!document.data || typeof document.data !== 'object' || Array.isArray(document.data)) {
    issue(errors, 'DATA_TYPE', 'data must be an object keyed by an arbitrary post/layout ID.');
  }
  if (document.presets !== undefined && (!document.presets || typeof document.presets !== 'object' || Array.isArray(document.presets))) {
    issue(errors, 'PRESETS_TYPE', 'presets must be an object.');
  }
  if (document.global_colors !== undefined && !Array.isArray(document.global_colors)) {
    issue(errors, 'GLOBAL_COLORS_TYPE', 'global_colors must be an array.');
  }
  if (document.images !== undefined && (!document.images || typeof document.images !== 'object' || Array.isArray(document.images))) {
    issue(errors, 'IMAGES_TYPE', 'images must be an object keyed by source URL.');
  }
  validatePortableData(document, errors, warnings);

  const moduleIndexFile = path.join(ROOT, 'schema', 'modules-index.json');
  const moduleIndex = fs.existsSync(moduleIndexFile)
    ? JSON.parse(fs.readFileSync(moduleIndexFile, 'utf8'))
    : { modules: [] };
  let blocks = [];

  if (document.data && typeof document.data === 'object' && !Array.isArray(document.data)) {
    for (const [id, content] of Object.entries(document.data)) {
      const blockContent = typeof content === 'string'
        ? content
        : content && typeof content.post_content === 'string'
          ? content.post_content
          : null;
      if (blockContent === null) {
        issue(errors, 'DATA_CONTENT_TYPE', `data.${id} must be a block-content string for context et_builder.`);
        continue;
      }
      const parsed = parseBlocks(blockContent, errors, warnings);
      if (!parsed.length) {
        issue(errors, 'NO_BLOCKS', `data.${id} contains no Divi blocks.`);
      } else {
        const placeholders = parsed.filter((block) => block.name === 'divi/placeholder');
        if (placeholders.length !== 1 || parsed[0].name !== 'divi/placeholder') {
          issue(errors, 'PLACEHOLDER', `data.${id} must contain exactly one outer divi/placeholder block.`);
        }
      }
      validateNesting(parsed, moduleIndex, errors, warnings);
      validateModuleAttrs(parsed, warnings);
      blocks = blocks.concat(parsed);
    }
  }

  return {
    source,
    valid: errors.length === 0,
    errors,
    warnings,
    stats: {
      layouts: document.data && typeof document.data === 'object' ? Object.keys(document.data).length : 0,
      blocks: blocks.length,
      modules: [...new Set(blocks.map((block) => block.name))].sort(),
      images: document.images && typeof document.images === 'object' ? Object.keys(document.images).length : 0,
      globalColors: Array.isArray(document.global_colors) ? document.global_colors.length : 0,
    },
  };
}

function validateFile(file) {
  let document;
  try {
    document = JSON.parse(fs.readFileSync(file, 'utf8'));
  } catch (error) {
    const result = {
      source: file,
      valid: false,
      errors: [{ code: 'JSON_PARSE', message: error.message }],
      warnings: [],
      stats: {},
    };
    console.log(JSON.stringify(result, null, 2));
    process.exitCode = 1;
    return result;
  }
  const result = validateDocument(document, file);
  console.log(JSON.stringify(result, null, 2));
  if (!result.valid) process.exitCode = 1;
  return result;
}

if (require.main === module) {
  const file = process.argv[2];
  if (!file) {
    console.error('Usage: node scripts/validate.js <layout.json>');
    process.exitCode = 2;
  } else {
    validateFile(path.resolve(file));
  }
}

module.exports = { parseBlocks, validateDocument, validateFile };
