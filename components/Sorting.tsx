'use client'

import { useRouter, useSearchParams } from "next/navigation"
// next/router ->Pages Router used  -> pages/ directory
// next/navigation -> App Router -> app/ directory

const Sorting = () => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const sortProducts = (type: string, order: string) => {
        const params = new URLSearchParams(searchParams.toString());

        params.set('sortBy', type);
        params.set('order', order);

        // Reset pagination, always set skip = 0 so that list can strat from beginning 
        params.set('skip', '0');

        router.push(`/products?${params.toString()}`)
        // router.push(`/products?sortBy=${type}&order=${order}&skip=0&limit=20`);
    }
    return (
        <>
        {/* In future we can expand this based on the sort parameter */}
        <button onClick={() => sortProducts('price', 'asc')}>Price: Low to High</button>
        <button onClick={() => sortProducts('price', 'desc')}>Price: High to Low</button>
        </>
    )
}

export default Sorting