"use client";

import { usePathname, useSearchParams, useRouter } from "next/navigation";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
}
export default function Pagination({
  currentPage,
  totalPages,
}: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const path = usePathname();
  const handlePageChange = (page: number) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("page", page.toString());
    router.push(`${path}?${params.toString()}`);
  };
  return (
    <div className="mt-10 flex items-center justify-center gap-2">
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-50"
        disabled={currentPage === 1}
      >
        Previous
      </button>
      {Array.from({ length: totalPages }).map((_, index) => {
        const page = index + 1;
        return (
          <button
            onClick={() => handlePageChange(page)}
            className={`h-10 w-10 rounded-lg border ${currentPage === page ? "bg-black text-white" : "bg-white hover:bg-gray-100"}`}
            key={page}
          >
            {page}
          </button>
        );
      })}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        className="rounded-lg border px-4 py-2 disabled:opacity-50"
        disabled={currentPage === totalPages}
      >
        Next
      </button>
    </div>
  );
}
