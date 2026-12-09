// Reports which town pages already have their extra local blocks (`city-blocks.ts`).
// The enrichment is progressive: this script says what is left, it never fails the build.
// Run with: npm run check:cities
//
// It reads the two data modules directly (no `@/` alias, no Astro involved): Node strips the
// TypeScript types on its own.
import { cityFacts } from '../src/content/city-facts.ts';
import { cityBlocks } from '../src/content/city-blocks.ts';

const counts = cityFacts.map((city) => ({
  city,
  blocks: cityBlocks[city.slug]?.length ?? 0,
}));
const missing = counts.filter((c) => c.blocks < 2);

console.log(`Town pages with 2+ local blocks: ${counts.length - missing.length}/${counts.length}`);
if (missing.length > 0) {
  console.log(`\nStill to write (${missing.length}):`);
  for (const { city, blocks } of missing) {
    console.log(
      `  - ${city.slug} (${city.name}) — ${blocks === 0 ? 'no block' : `${blocks} block`}`,
    );
  }
}
