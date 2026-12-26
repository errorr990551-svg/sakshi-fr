// The FAQs a product page actually displays, so FAQPage schema always matches the page
export function visibleProductFaqs(product) {
  return Array.isArray(product?.FAQs) ? product.FAQs : [];
}
