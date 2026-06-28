const ARTICLE_CATEGORIES = ['Fall Collection', 'Style', 'Casual Wear', 'Fashion', 'Office Attire', 'Trends'];

export function getCategory(index: number): string {
  return ARTICLE_CATEGORIES[index % ARTICLE_CATEGORIES.length];
}

export { ARTICLE_CATEGORIES };
