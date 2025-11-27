// Pagination.jsx
function Pagination({ currentPage, totalPages, onPageChange }) {
    return (
        <div className="flex justify-center flex-wrap mt-6 gap-2">
            {/* Prev Button */}
            <button
                onClick={() => onPageChange(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-3 py-1 rounded-md bg-white/50 border border-white/40 hover:bg-white/70 disabled:opacity-50"
            >
                Prev
            </button>

            {/* Page Numbers */}
            {[...Array(totalPages)].map((_, index) => (
                <button
                    key={index + 1}
                    onClick={() => onPageChange(index + 1)}
                    className={`px-3 py-1 rounded-md border border-white/40 ${currentPage === index + 1
                        ? "bg-white text-gray-900 font-semibold"
                        : "bg-white/50 hover:bg-white/70"
                        }`}
                >
                    {index + 1}
                </button>
            ))}

            {/* Next Button */}
            <button
                onClick={() => onPageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-3 py-1 rounded-md bg-white/50 border border-white/40 hover:bg-white/70 disabled:opacity-50"
            >
                Next
            </button>
        </div >
    );
}

export default Pagination;
