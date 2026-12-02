export interface PRODUCT {
    id: number,
    title: string,
    price: number
}

export interface PRODUCTS {
    products: Array<PRODUCT>,
    total: number,
    skip: number,
    limit: number
}

export interface PRODUCTS_PAGE_PROPS {
    searchParams: Promise<{
      limit?: string;
      skip?: string;
      sortBy?: string;
      order?: string;
      category?: string;
      q?: string;
    }>;
  }