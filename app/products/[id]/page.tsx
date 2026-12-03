import { API_ENDPOINTS } from "@/utils/constants/api"

interface ProductDetailsProps {
    params: Promise<{
        id: number
    }>
}

const fetchProductDetails = async (id: number) => {
    const response = await fetch(`${API_ENDPOINTS.PRODUCTS}/${id}`);
    if (!response.ok) {
        throw new Error("Failed to fetch");
    } 
    return response.json();
}

const ProductDetailsPage = async ({params}: ProductDetailsProps) => {
    
    const {id} = await params;
    const product = await fetchProductDetails(id);
    
    return (
        <>
        <h1>{product.title}</h1>
        <div className="grid grid-cols-3">
            <img className="w-30 h-30" src={product.thumbnail} alt={product.title} />
            <div className="col-2">
                <p>{product.description}</p>
                <h2>${product.price}</h2>
            </div>
        </div>    
        </>
    )
}

export default ProductDetailsPage