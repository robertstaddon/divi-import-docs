#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const VERSION = '5.0.0-public-beta.1';
const out = path.resolve(__dirname, '..', 'examples', 'landing-page.json');

function serializeAttrs(attrs) {
  return JSON.stringify(attrs)
    .replaceAll('--', '\\u002d\\u002d')
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026');
}

function attrs(value = {}) {
  return { ...value, builderVersion: VERSION, modulePreset: ['default'] };
}

function open(name, value = {}) {
  return `<!-- wp:${name} ${serializeAttrs(attrs(value))} -->`;
}

function close(name) {
  return `<!-- /wp:${name} -->`;
}

function leaf(name, value = {}) {
  return `<!-- wp:${name} ${serializeAttrs(attrs(value))} /-->`;
}

function column(type, children) {
  return [
    open('divi/column', {
      module: {
        advanced: { type: { desktop: { value: type } } },
        decoration: { layout: { desktop: { value: { display: 'block' } } } },
      },
    }),
    ...children,
    close('divi/column'),
  ];
}

function heading(text, options = {}) {
  const font = {
    headingLevel: options.level || 'h2',
    color: options.color || '#172B4D',
    size: options.size || '40px',
    lineHeight: options.lineHeight || '1.2em',
    textAlign: options.align || 'left',
  };
  return leaf('divi/heading', {
    module: {
      decoration: {
        spacing: {
          desktop: {
            value: {
              margin: {
                top: '',
                right: '',
                bottom: options.marginBottom || '16px',
                left: '',
                syncVertical: 'off',
                syncHorizontal: 'off',
              },
            },
          },
        },
        layout: { desktop: { value: { display: 'block' } } },
      },
    },
    title: {
      decoration: { font: { font: { desktop: { value: font } } } },
      innerContent: { desktop: { value: text } },
    },
  });
}

function text(html, options = {}) {
  return leaf('divi/text', {
    module: {
      decoration: {
        layout: { desktop: { value: { display: 'block' } } },
        spacing: options.marginBottom
          ? {
              desktop: {
                value: {
                  margin: {
                    top: '',
                    right: '',
                    bottom: options.marginBottom,
                    left: '',
                    syncVertical: 'off',
                    syncHorizontal: 'off',
                  },
                },
              },
            }
          : undefined,
      },
    },
    content: {
      innerContent: { desktop: { value: html } },
      decoration: {
        bodyFont: {
          body: {
            desktop: {
              value: {
                color: options.color || '#425466',
                size: options.size || '18px',
                lineHeight: options.lineHeight || '1.7em',
                textAlign: options.align || 'left',
              },
            },
          },
        },
      },
    },
  });
}

function button(label, url) {
  return leaf('divi/button', {
    module: {
      advanced: { alignment: { desktop: { value: 'left' } } },
      decoration: { layout: { desktop: { value: { display: 'block' } } } },
    },
    button: {
      innerContent: {
        desktop: { value: { text: label, linkUrl: url, linkTarget: '_self', id: 0 } },
      },
      decoration: {
        background: { desktop: { value: { color: '#FF4F64' } } },
        font: {
          font: {
            desktop: {
              value: {
                family: 'Arial',
                weight: '700',
                color: '#FFFFFF',
                size: '17px',
              },
            },
          },
        },
        border: {
          desktop: {
            value: {
              radius: {
                sync: 'on',
                topLeft: '8px',
                topRight: '8px',
                bottomRight: '8px',
                bottomLeft: '8px',
              },
            },
          },
        },
        spacing: {
          desktop: {
            value: {
              padding: {
                top: '14px',
                right: '24px',
                bottom: '14px',
                left: '24px',
                syncVertical: 'on',
                syncHorizontal: 'on',
              },
            },
          },
        },
      },
    },
  });
}

const blocks = [
  '<!-- wp:divi/placeholder -->',
  open('divi/section', {
    module: {
      decoration: {
        background: {
          desktop: {
            value: {
              color: '#0B1F33',
              gradient: {
                enabled: 'on',
                type: 'linear',
                direction: '135deg',
                stops: [
                  { color: '#0B1F33', position: '0' },
                  { color: '#193F5F', position: '100' },
                ],
              },
            },
          },
        },
        spacing: {
          desktop: {
            value: {
              padding: {
                top: '120px',
                right: '0px',
                bottom: '120px',
                left: '0px',
                syncVertical: 'on',
                syncHorizontal: 'on',
              },
            },
          },
          tablet: {
            value: {
              padding: { top: '80px', bottom: '80px', syncVertical: 'on' },
            },
          },
          phone: {
            value: {
              padding: { top: '56px', bottom: '56px', syncVertical: 'on' },
            },
          },
        },
        layout: { desktop: { value: { display: 'block' } } },
      },
      meta: { adminLabel: { desktop: { value: 'Hero' } } },
    },
  }),
  open('divi/row', {
    module: {
      decoration: {
        sizing: { desktop: { value: { width: '90%', maxWidth: '1180px' } } },
        layout: { desktop: { value: { display: 'block' } } },
      },
    },
  }),
  ...column('4_4', [
    heading('Build landing pages with native Divi 5 modules', {
      level: 'h1',
      color: '#FFFFFF',
      size: '64px',
      lineHeight: '1.08em',
      marginBottom: '24px',
    }),
    text(
      '<p>This import demonstrates a portable hero, responsive feature grid, and call to action expressed entirely as Divi 5 blocks.</p>',
      { color: '#D8E6F0', size: '21px', lineHeight: '1.6em', marginBottom: '28px' },
    ),
    button('Start Building', '#features'),
  ]),
  close('divi/row'),
  close('divi/section'),

  open('divi/section', {
    module: {
      decoration: {
        background: { desktop: { value: { color: '#F5F8FB' } } },
        spacing: {
          desktop: {
            value: {
              padding: {
                top: '96px',
                right: '0px',
                bottom: '96px',
                left: '0px',
                syncVertical: 'on',
                syncHorizontal: 'on',
              },
            },
          },
        },
        attributes: {
          desktop: {
            value: {
              attributes: [
                {
                  id: 'features-section',
                  name: 'id',
                  value: 'features',
                  adminLabel: 'CSS ID',
                  targetElement: '',
                },
              ],
            },
          },
        },
        layout: { desktop: { value: { display: 'block' } } },
      },
      meta: { adminLabel: { desktop: { value: 'Features' } } },
    },
  }),
  open('divi/row', {
    module: {
      decoration: {
        sizing: { desktop: { value: { width: '90%', maxWidth: '1180px' } } },
        layout: {
          desktop: { value: { display: 'flex', columnGap: '32px' } },
          phone: { value: { flexDirection: 'column', rowGap: '24px' } },
        },
      },
    },
  }),
  ...column('1_3', [
    heading('Native structure', { level: 'h3', size: '26px', marginBottom: '12px' }),
    text('<p>Sections, rows, columns, headings, text, and buttons remain editable in the Visual Builder.</p>', { size: '16px' }),
  ]),
  ...column('1_3', [
    heading('Responsive values', { level: 'h3', size: '26px', marginBottom: '12px' }),
    text('<p>Desktop, tablet, and phone values are stored on the exact Divi attribute paths.</p>', { size: '16px' }),
  ]),
  ...column('1_3', [
    heading('Portable JSON', { level: 'h3', size: '26px', marginBottom: '12px' }),
    text('<p>The complete block tree is wrapped in the standard et_builder portability envelope.</p>', { size: '16px' }),
  ]),
  close('divi/row'),
  close('divi/section'),

  open('divi/section', {
    module: {
      decoration: {
        background: { desktop: { value: { color: '#FF4F64' } } },
        spacing: {
          desktop: {
            value: {
              padding: {
                top: '72px',
                right: '0px',
                bottom: '72px',
                left: '0px',
                syncVertical: 'on',
                syncHorizontal: 'on',
              },
            },
          },
        },
        layout: { desktop: { value: { display: 'block' } } },
      },
      meta: { adminLabel: { desktop: { value: 'CTA' } } },
    },
  }),
  open('divi/row', {
    module: {
      decoration: {
        sizing: { desktop: { value: { width: '90%', maxWidth: '900px' } } },
        layout: { desktop: { value: { display: 'block' } } },
      },
    },
  }),
  ...column('4_4', [
    heading('Ready for a Divi 5 import', {
      level: 'h2',
      color: '#FFFFFF',
      size: '42px',
      align: 'center',
    }),
    text('<p>Validate the file, import it, then compare the result at desktop, tablet, and phone widths.</p>', {
      color: '#FFFFFF',
      size: '18px',
      align: 'center',
    }),
  ]),
  close('divi/row'),
  close('divi/section'),
  '<!-- /wp:divi/placeholder -->',
];

const document = {
  context: 'et_builder',
  data: { 1: blocks.join('\n') },
  presets: {},
  global_colors: [],
  global_variables: [],
  page_settings_meta: null,
  canvases: { local: [], global: [] },
  images: {},
  thumbnails: [],
};

fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, `${JSON.stringify(document, null, 2)}\n`);
console.log(`Wrote ${out}`);
