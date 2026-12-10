import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import test from 'node:test';
import assert from 'node:assert/strict';
import {
  OFFICIAL_PHONE_E164,
  OFFICIAL_PHONE_LOCAL,
  OFFICIAL_WHATSAPP_DIGITS,
  getPhoneCallHref,
  getWhatsAppHref,
} from '../config/contact';
import {
  CATALOG_PRODUCTS,
  CATEGORY_GROUP_FILTERS,
  OFFICIAL_CATEGORIES,
  auditCatalog,
  filterCatalogProducts,
  filterCategorySummariesByGroup,
  getCategorySummaries,
} from './catalog';
import { CATEGORY_TABS, PRODUCTS, filterProducts } from './products';
import { parseTabFromHash } from '../types/navigation';

test('PRODUCTS catalog contains unique IDs, unique names, unique images, and valid non-empty image files on disk', () => {
  assert.ok(PRODUCTS.length >= 669, `Expected at least 669 products, got ${PRODUCTS.length}`);
  const uniqueIds = new Set(PRODUCTS.map((p) => p.id));
  const uniqueNames = new Set(PRODUCTS.map((p) => p.name));
  const uniqueImages = new Set(PRODUCTS.map((p) => p.image));
  assert.equal(uniqueIds.size, PRODUCTS.length);
  assert.equal(uniqueNames.size, PRODUCTS.length);
  assert.equal(uniqueImages.size, PRODUCTS.length);
  for (const product of PRODUCTS) {
    const relPath = product.image.replace(/^\//, '');
    const fullPath = relPath.startsWith('src/')
      ? join(process.cwd(), relPath)
      : join(process.cwd(), 'public', relPath);
    assert.ok(existsSync(fullPath), `Missing image file for ${product.id}: ${product.image}`);
    const stat = statSync(fullPath);
    assert.ok(
      stat.size >= 2000,
      `Suspiciously small image (${stat.size}B) for ${product.id}: ${product.image}`
    );
  }
});

test('every category tab except Todos has at least one product', () => {
  for (const tab of CATEGORY_TABS) {
    const filtered = filterProducts(PRODUCTS, '', tab);
    assert.ok(filtered.length > 0, `Category ${tab} should have products`);
  }
});

test('CATALOG_PRODUCTS maintains the exact 17 official categories in strict order with 100% product coverage', () => {
  assert.deepEqual(
    [...OFFICIAL_CATEGORIES],
    [
      'VITAMINAS',
      'AFTÁMICOS',
      'ANTI CONCEPCIONAIS',
      'ANTI DIABÉTICOS',
      'ANTI TÚSSICOS',
      'ANTIBIÓTICOS',
      'ÁREA SEXUAL',
      'BRINQUEDOS E ACESSÓRIOS INFANTIS',
      'SAÚDE ORAL',
      'GASTRITE',
      'HIGIENE FEMININA',
      'INJECTÁVEL',
      'HIPERTENSOS',
      'LEITE INFANTIL',
      'SUPLEMENTOS',
      'CUIDADOS DA PELE',
      'ORTOPEDIA',
    ]
  );

  const audit = auditCatalog(CATALOG_PRODUCTS);
  assert.equal(audit.categoryCount, 17);
  assert.equal(audit.categoriesInExactOrder, true);
  assert.equal(audit.totalCatalogedProducts, audit.totalOriginalProducts);
  assert.deepEqual(audit.unmappedProductIds, []);
  assert.deepEqual(audit.duplicateProductIds, []);
  assert.deepEqual(audit.emptyCategories, []);
});

test('every official category has non-empty subcategories without generic Outros buckets or Unisexo tags', () => {
  const summaries = getCategorySummaries(CATALOG_PRODUCTS);
  assert.equal(summaries.length, 17);
  for (const summary of summaries) {
    assert.ok(summary.subcategories.length > 0, `${summary.name} needs subcategories`);
    assert.equal(/unisexo/i.test(summary.name), false);
    const subSum = summary.subcategories.reduce((acc, s) => acc + s.count, 0);
    assert.equal(subSum, summary.totalCount, `Sum mismatch in ${summary.name}`);
    for (const sub of summary.subcategories) {
      assert.ok(sub.count > 0, `Empty subcategory ${sub.name} in ${summary.name}`);
      assert.equal(
        /^outr[oa]s\b/i.test(sub.name),
        false,
        `Avoid generic "Outros" subcategory name: ${sub.name}`
      );
      assert.equal(/unisexo/i.test(sub.name), false, `Forbidden Unisexo label: ${sub.name}`);
    }
  }
});

test('reclassification aligns physical-pharmacy categories accurately', () => {
  const byId = new Map(CATALOG_PRODUCTS.map((p) => [p.id, p]));
  assert.equal(byId.get('kepilev-100')?.officialCategory, 'INJECTÁVEL');
  assert.equal(byId.get('rom-knee-brace')?.officialCategory, 'ORTOPEDIA');
  assert.equal(byId.get('mustela-gel-lavante-500ml')?.officialCategory, 'CUIDADOS DA PELE');
  assert.equal(
    byId.get('chicco-benessere-vetro')?.officialCategory,
    'BRINQUEDOS E ACESSÓRIOS INFANTIS'
  );
  assert.equal(byId.get('nutriben-sem-lactose')?.officialCategory, 'LEITE INFANTIL');
  assert.equal(byId.get('gaviscon-liquido-200ml')?.officialCategory, 'GASTRITE');
  assert.equal(byId.get('ph-sabonete-intimo')?.officialCategory, 'HIGIENE FEMININA');
  assert.equal(byId.get('gino-canesten-500')?.officialCategory, 'HIGIENE FEMININA');
  assert.equal(byId.get('metrogyl-250-lvl')?.needsReview, true);
  assert.equal(byId.get('prednisolona-provets-5mg')?.needsReview, true);
});

test('filterCatalogProducts supports category, subcategory, multi-word, accent-insensitive, and minor-typo search', () => {
  const vitC = filterCatalogProducts(CATALOG_PRODUCTS, {
    category: 'VITAMINAS',
    subcategory: 'Vitamina C',
  });
  assert.equal(vitC.length, 12);

  const gaviscon = filterCatalogProducts(CATALOG_PRODUCTS, {
    query: 'gaviscon',
  });
  assert.equal(gaviscon.length, 2);
  assert.equal(
    gaviscon.every((p) => p.officialCategory === 'GASTRITE'),
    true
  );

  // Accent-insensitive + multi-word token match
  const stroller = filterCatalogProducts(CATALOG_PRODUCTS, {
    query: 'carrinho menta',
  });
  assert.equal(stroller.some((p) => p.id === 'carrinho-verde-menta'), true);

  // Minor typo tolerance (missing 'a' in paracetamol)
  const typoSearch = filterCatalogProducts(CATALOG_PRODUCTS, {
    query: 'paracetmol',
  });
  assert.ok(typoSearch.some((p) => p.id === 'paracetamol-500mg'));

  const reviewItems = filterCatalogProducts(CATALOG_PRODUCTS, {
    onlyReview: true,
  });
  assert.ok(reviewItems.length > 0);
  assert.equal(reviewItems.every((p) => p.needsReview), true);
});

test('parseTabFromHash resolves valid tabs and falls back to inicio', () => {
  assert.equal(parseTabFromHash('#produtos'), 'produtos');
  assert.equal(parseTabFromHash('#sobre'), 'sobre');
  assert.equal(parseTabFromHash('#contactos'), 'contactos');
  assert.equal(parseTabFromHash('#unknown'), 'inicio');
  assert.equal(parseTabFromHash(''), 'inicio');
});

test('no product in PRODUCTS or CATALOG_PRODUCTS exposes a price property or Kz currency text', () => {
  for (const product of PRODUCTS) {
    assert.equal('price' in product, false, `${product.id} must not have price`);
    const serialized = JSON.stringify(product);
    assert.equal(
      /\b\d[\d.]*\s*kz\b/i.test(serialized),
      false,
      `${product.id} must not contain Kz currency`
    );
  }
  for (const item of CATALOG_PRODUCTS) {
    assert.equal('price' in item, false, `${item.id} must not have price`);
  }
});

test('CATEGORY_GROUP_FILTERS cleanly partition all 17 official categories', () => {
  const summaries = getCategorySummaries(CATALOG_PRODUCTS);
  assert.equal(filterCategorySummariesByGroup(summaries, 'all').length, 17);

  const nonAllGroups = CATEGORY_GROUP_FILTERS.filter((g) => g.id !== 'all');
  const combinedNames = nonAllGroups.flatMap((g) =>
    filterCategorySummariesByGroup(summaries, g.id).map((s) => s.name)
  );
  assert.equal(combinedNames.length, 17);
  assert.equal(new Set(combinedNames).size, 17);
});

test('SAÚDE ORAL category retains all 25 oral-health products and matches both saude oral and dentario searches', () => {
  const oralHealth = filterCatalogProducts(CATALOG_PRODUCTS, {
    category: 'SAÚDE ORAL',
  });
  assert.equal(oralHealth.length, 25);

  const byLegacyTerm = filterCatalogProducts(CATALOG_PRODUCTS, {
    query: 'dentario',
  });
  assert.ok(byLegacyTerm.some((p) => p.officialCategory === 'SAÚDE ORAL'));
});

test('official phone number 939220382 is the only phone/WhatsApp number in the codebase', () => {
  assert.equal(OFFICIAL_PHONE_LOCAL, '939220382');
  assert.equal(OFFICIAL_PHONE_E164, '+244939220382');
  assert.equal(OFFICIAL_WHATSAPP_DIGITS, '244939220382');
  assert.equal(getPhoneCallHref(), 'tel:+244939220382');
  assert.equal(getWhatsAppHref(), 'https://wa.me/244939220382');
  assert.equal(
    getWhatsAppHref('Olá'),
    'https://wa.me/244939220382?text=Ol%C3%A1'
  );

  const collectSourceFiles = (dir: string): string[] => {
    const out: string[] = [];
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) {
        out.push(...collectSourceFiles(full));
      } else if (/\.(ts|tsx)$/.test(entry.name) && !entry.name.endsWith('.test.ts')) {
        out.push(full);
      }
    }
    return out;
  };

  for (const file of collectSourceFiles(join(process.cwd(), 'src'))) {
    const content = readFileSync(file, 'utf8');
    assert.equal(
      /923\s*456\s*789|244923456789|\+244\s*923/.test(content),
      false,
      `Legacy phone number still present in ${file}`
    );
  }
});
