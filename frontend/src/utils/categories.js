import categoriesData from '../data/categories.json';

export const getParentCategoryName = (p) => {
  const slug = (p['URL Slug'] || '').toLowerCase();
  const cat = (p['Category'] || '').toLowerCase();
  const name = (p['Product Name'] || '').toLowerCase();

  // 1. If slug contains a slash (new structured products)
  if (slug.includes('/')) {
    const catSlug = slug.split('/')[0];
    const matchedCategory = categoriesData.find(c => c['Category Slug'] === catSlug);
    if (matchedCategory) {
      return matchedCategory['Parent Category'];
    }
  }

  // 2. Direct Category match if matches any Parent Category in categoriesData
  const directMatch = categoriesData.find(c => c['Parent Category'].toLowerCase() === cat.trim());
  if (directMatch) {
    return directMatch['Parent Category'];
  }

  // 3. Fallback classification logic for original products
  if (cat.includes('electropolish') || slug.includes('electropolish') || name.includes('electropolished')) {
    if (name.includes('fitting') || cat.includes('fitting')) {
      return 'Electropolished Pipe Fittings';
    }
    return 'Electropolished Pipes';
  }
  if (cat.includes('seamless') || slug.includes('seamless') || name.includes('seamless')) {
    return 'Seamless Pipes';
  }
  // Angles follow ASTM A276 (bars and shapes), like the round bars
  if (cat.includes('round bar') || slug.includes('round-bar') || name.includes('round bar') || name.includes('bright bar') || cat.includes('angle')) {
    return 'Round Bars';
  }
  if (cat.includes('flange') || slug.includes('flange') || name.includes('flange')) {
    return 'Flanges';
  }
  if (cat.includes('dairy') || slug.includes('dairy') || name.includes('dairy') || name.includes('tri-clover') || name.includes('union')) {
    return 'Dairy & Sanitary Fittings';
  }
  if (cat.includes('fastener') || slug.includes('fastener') || name.includes('bolt') || name.includes('nut') || name.includes('stud') || name.includes('washer')) {
    return 'Fasteners';
  }
  if (cat.includes('electropolish') || slug.includes('electropolish') || name.includes('electropolished')) {
    if (name.includes('fitting') || cat.includes('fitting')) {
      return 'Electropolished Pipe Fittings';
    }
    return 'Electropolished Pipes';
  }
  if (cat.includes('forged')) {
    return 'Forged Fittings';
  }
  // "tee" as a whole word: every steel product has the letters "tee" in its name
  if (name.includes('elbow') || /\btees?\b/.test(name) || name.includes('reducer') || name.includes('cap') || name.includes('stub end') || name.includes('bend') || name.includes('cross') || cat === 'ss fittings' || slug.includes('elbow') || slug.includes('bend') || slug.includes('fitting')) {
    return 'Buttweld Pipe Fittings';
  }
  if (name.includes('socket weld') || name.includes('threaded') || slug.includes('socket-weld') || slug.includes('threaded')) {
    return 'Forged Fittings';
  }
  if (cat.includes('pipe') || cat.includes('tube') || slug.includes('pipe') || slug.includes('tube') || name.includes('pipe') || name.includes('tube')) {
    return 'Stainless Steel Pipes & Tubes';
  }
  if (cat.includes('shim') || cat.includes('coil') || slug.includes('shim') || slug.includes('coil') || name.includes('plate') || name.includes('sheet') || name.includes('coil') || slug.includes('plate') || slug.includes('sheet')) {
    return 'Sheets, Plates & Coils';
  }

  return 'Other';
};

// The breadcrumb step between Home and a product, used on the page and in its BreadcrumbList:
// the category page that lists the product. An old category label ("SS Flanges") stays the link text.
export const productCategoryCrumb = (p) => {
  const prefix = (p['URL Slug'] || '').split('/')[0];
  const label = (p['Category'] || '').trim();
  const bySlug = categoriesData.find((c) => c['Category Slug'] === prefix);
  const category = bySlug || categoriesData.find((c) => c['Parent Category'] === getParentCategoryName(p));
  if (!category) return { name: label || 'Products', url: '/products/' };
  const name = category['Parent Category'];
  const keepLabel = !bySlug && label && label.toLowerCase() !== name.toLowerCase();
  return { name: keepLabel ? label : name, url: `/${category['Category Slug']}/` };
};
