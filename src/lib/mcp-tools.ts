import type { McpToolDef } from '@mf/core/mcp';
import { SITE } from '../config/site';
import { HANDHELDS, compareHandhelds, getHandheld, getScreenDimensionsMm, mmToIn, gToOz } from '../data/handhelds';

export const SITE_MCP_QUERIES: string[] = [
  'Compare Nintendo Switch 2 dimensions and weight against Steam Deck OLED',
  'Get exact millimeter dimensions, screen size, and weight for handheld gaming consoles',
];

export const SITE_MCP_TOOLS: McpToolDef[] = [
  {
    name: 'compare_handheld_sizes',
    description:
      'Compare exact physical dimensions (width, height, thickness in mm/in), weight (g/oz), and screen area of any two handheld gaming consoles (e.g. switch-2 vs steam-deck-oled).',
    inputSchema: {
      type: 'object',
      properties: {
        consoleA: {
          type: 'string',
          description: 'Slug of the first handheld (default: switch-2). Available: ' + HANDHELDS.map((h) => h.slug).join(', '),
        },
        consoleB: {
          type: 'string',
          description: 'Slug of the second handheld (default: steam-deck-oled).',
        },
      },
      required: ['consoleA', 'consoleB'],
    },
    handler: async (args: Record<string, unknown>) => {
      const a = getHandheld(String(args.consoleA || 'switch-2')) || HANDHELDS[0];
      const b = getHandheld(String(args.consoleB || 'steam-deck-oled')) || HANDHELDS[1];
      const delta = compareHandhelds(a, b);
      return {
        consoleA: {
          name: a.name,
          widthMm: a.widthMm,
          heightMm: a.heightMm,
          bodyThickMm: a.bodyThickMm,
          maxThickMm: a.maxThickMm,
          weightG: a.weightG,
          screenIn: a.screenIn,
          resolution: a.resolution,
          refreshHz: a.refreshHz,
        },
        consoleB: {
          name: b.name,
          widthMm: b.widthMm,
          heightMm: b.heightMm,
          bodyThickMm: b.bodyThickMm,
          maxThickMm: b.maxThickMm,
          weightG: b.weightG,
          screenIn: b.screenIn,
          resolution: b.resolution,
          refreshHz: b.refreshHz,
        },
        delta: {
          widthDiffMm: delta.widthDiffMm,
          heightDiffMm: delta.heightDiffMm,
          maxThickDiffMm: delta.maxThickDiffMm,
          weightDiffG: delta.weightDiffG,
          screenAreaPct: delta.screenAreaPct,
          morePortable: delta.morePortable.name,
          biggerScreen: delta.biggerScreen.name,
          verdict: delta.headlineVerdict,
        },
        interactiveUrl: `${SITE.url}/?a=${a.slug}&b=${b.slug}`,
      };
    },
  },
  {
    name: 'get_handheld_specs',
    description: 'Return exact physical dimensions, weight, display specs, and travel case fit notes for a handheld gaming console.',
    inputSchema: {
      type: 'object',
      properties: {
        slug: {
          type: 'string',
          description: 'Handheld slug (e.g. switch-2, steam-deck-oled, rog-ally-x, legion-go, switch-oled, switch-lite, playstation-portal).',
        },
      },
      required: ['slug'],
    },
    handler: async (args: Record<string, unknown>) => {
      const h = getHandheld(String(args.slug || 'switch-2'));
      if (!h) {
        return {
          error: 'Unknown handheld slug',
          availableSlugs: HANDHELDS.map((x) => x.slug),
        };
      }
      const scr = getScreenDimensionsMm(h);
      return {
        ...h,
        widthIn: mmToIn(h.widthMm),
        heightIn: mmToIn(h.heightMm),
        maxThickIn: mmToIn(h.maxThickMm),
        weightOz: gToOz(h.weightG),
        screenWidthMm: scr.wMm,
        screenHeightMm: scr.hMm,
        screenAreaCm2: scr.areaCm2,
        pageUrl: `${SITE.url}/devices/${h.slug}/`,
      };
    },
  },
];
