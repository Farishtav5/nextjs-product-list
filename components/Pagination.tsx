'use client';

import { useRouter, useSearchParams } from "next/navigation";

interface PaginationProps {
    total: number,
    skip: number,
    limit: number
}

const Pagination = ({ total, skip, limit }: PaginationProps) => {
    const router = useRouter();
    const searchParams = useSearchParams();

    const currentPage = Math.floor((Number(skip) / Number(limit))) + 1;

    const totalPages = Math.ceil(total / limit);

    const updateCurrentPage = (page: number) => {
        const params = new URLSearchParams(searchParams.toString());
        params.set('limit', String(limit));
        params.set('skip', String((page - 1) * limit));

        router.push(`/products?${params.toString()}`);
    }
    return (

        <div className="mt-3 flex gap-2 border border-black-1 w-fit px-2 items-center">
            {/* I'm using arrow otherwise the function executes immediately during rendering, rather than waiting for the click. */}
            <button
                className="cursor-pointer disabled:cursor-not-allowed"
                disabled={currentPage === 1}
                onClick={() => updateCurrentPage(currentPage - 1)}
            >
                Prev
            </button>
            <span>{currentPage}</span>
            <button
                className="cursor-pointer disabled:cursor-not-allowed"
                disabled={currentPage >= totalPages}
                onClick={() => updateCurrentPage(currentPage + 1)}
            >
                Next
            </button>
        </div>
    )
}

export default Pagination;