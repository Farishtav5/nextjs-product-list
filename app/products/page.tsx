import { PRODUCTS, PRODUCTS_PAGE_PROPS } from "@/types/products";
import Pagination from "@/components/Pagination";
import Link from "next/link"
import Sorting from "@/components/Sorting";
import CategoryFilter from "@/components/CategoryFilter";
import ClearFilters from "@/components/ClearFilter";

const PRODUCTS_URL = "https://dummyjson.com/products";


const getProductList = async (limit: number, skip: number, sortBy: string, order: string, category?: string): Promise<PRODUCTS> => {
    // To make the endpoint category-specific
    const endpoint = category
        ? `${PRODUCTS_URL}/category/${encodeURIComponent(category)}`
        : PRODUCTS_URL;

    const query = new URLSearchParams({
        limit: String(limit),
        skip: String(skip),
        sortBy,
        order,
    });

    const response = await fetch(`${endpoint}?${query}`);
    if (!response.ok) {
        throw new Error("Failed to fetch");
    }
    return response.json();
}

// useSearchParams() is a Client Component hook
// that's why using searchParams prop
const Products = async ({ searchParams }: PRODUCTS_PAGE_PROPS) => {
    // const [products, setProducts] = useState([]);
    const params = await searchParams;
    const limit = Number(params.limit ?? 20);
    const skip = Number(params.skip ?? 0);

    const sortBy = params.sortBy ?? 'id';
    const order = params.order ?? 'asc';

    const data = await getProductList(limit, skip, sortBy, order, params.category);

    return (
        <>
            <div className="flex justify-between">
                <h1 className="text-md">Products List</h1>
                <Sorting />
                <CategoryFilter />
                <ClearFilters />
            </div>

            {data.products.map(product => {
                return <Link href={`/products/${product.id}`} className="pb-1 text-sm flex" key={product.id}>ID: {product.id} Title: {product.title} : ${product.price}</Link>
            })
            }

            <Pagination total={data.total} skip={skip} limit={limit} ></Pagination>
        </>
    )
}

export default Products;