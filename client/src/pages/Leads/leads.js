import React, { useEffect, useState } from "react";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { getLeads } from "../../service/leadsService";

const Leads = () => {
    const [leads, setLeads] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);
    const [totalLeads, setTotalLeads] = useState(0);
    const [isLoading, setIsLoading] = useState(true);

    const fetchLeads = async (page = 1) => {
        setIsLoading(true);
        try {
            const response = await getLeads(
                // Only pass page if not searching
                searchTerm ? undefined : page, 
                4, // Always limit to 4 leads
                searchTerm
            );
    
            if (response.success) {
                setLeads(response.leads);
                
                // Only set pagination if not searching
                if (!searchTerm) {
                    setTotalPages(response.totalPages);
                    setTotalLeads(response.totalLeads);
                } else {
                    // Reset pagination when searching
                    setTotalPages(1);
                    setTotalLeads(response.leads.length);
                }
            } else {
                toast.error(response.message || "Failed to fetch leads");
            }
        } catch (error) {
            toast.error("Failed to fetch leads");
            console.error("Error fetching leads:", error);
        }
        setIsLoading(false);
    };

    // Reset to first page when search term changes
    useEffect(() => {
        setCurrentPage(1);
        fetchLeads();
    }, [searchTerm]);

    // Fetch leads when page changes
    useEffect(() => {
        if (!searchTerm) {
            fetchLeads(currentPage);
        }
    }, [currentPage]);

    // Render pagination
    const renderPagination = () => {
        // Only render pagination when not searching and there are multiple pages
        if (searchTerm || totalPages <= 1) return null;

        return (
            <div className="flex items-center justify-between border-t border-gray-200 bg-white px-4 py-3 sm:px-6">
                <div className="hidden sm:flex sm:flex-1 sm:items-center sm:justify-between">
                    <p className="text-sm text-gray-700">
                        Showing <span className="font-medium">{leads.length}</span> of{" "}
                        <span className="font-medium">{totalLeads}</span> results
                    </p>
                    <nav className="isolate inline-flex -space-x-px rounded-md shadow-sm" aria-label="Pagination">
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                onClick={() => setCurrentPage(page)}
                                className={`relative inline-flex items-center px-4 py-2 text-sm font-semibold ${
                                    currentPage === page
                                        ? "z-10 bg-indigo-600 text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                                        : "text-gray-900 ring-1 ring-inset ring-gray-300 hover:bg-gray-50 focus:outline-offset-0"
                                }`}
                            >
                                {page}
                            </button>
                        ))}
                    </nav>
                </div>
            </div>
        );
    };

    return (
        <div className="p-4">
            <ToastContainer />
            <div className="bg-white dark:bg-gray-800 relative shadow-md sm:rounded-lg overflow-hidden">
                <div className="flex flex-col md:flex-row items-center justify-between space-y-3 md:space-y-0 md:space-x-4 p-4">
                    <div className="w-full md:w-1/2">
                        <form className="flex items-center">
                            <div className="relative w-full">
                                <input
                                    type="text"
                                    className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-primary-500 focus:border-primary-500 block w-full pl-10 p-2 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-primary-500 dark:focus:border-primary-500"
                                    placeholder="Search leads"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                />
                            </div>
                        </form>
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                        <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                            <tr>
                                <th scope="col" className="px-4 py-4">#</th>
                                <th scope="col" className="px-4 py-4">Name</th>
                                <th scope="col" className="px-4 py-4">Email</th>
                                <th scope="col" className="px-4 py-4">Phone</th>
                                <th scope="col" className="px-4 py-4">Address</th>
                                <th scope="col" className="px-4 py-4">Message</th>
                                <th scope="col" className="px-4 py-4">Date</th>
                            </tr>
                        </thead>
                        <tbody>
                            {isLoading ? (
                                <tr>
                                    <td colSpan="7" className="text-center py-4">Loading...</td>
                                </tr>
                            ) : leads.map((lead, index) => (
                                <tr 
                                    key={lead._id} 
                                    className="border-b dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600"
                                >
                                    <td className="px-4 py-3">
                                        {(currentPage - 1) * 4 + index + 1}
                                    </td>
                                    <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap dark:text-white">
                                        {`${lead.firstName} ${lead.lastName}`}
                                    </td>
                                    <td className="px-4 py-3">{lead.email}</td>
                                    <td className="px-4 py-3">{lead.phoneNumber || 'N/A'}</td>
                                    <td className="px-4 py-3">{lead.address || 'N/A'}</td>
                                    <td className="px-4 py-3">{lead.message}</td>
                                    <td className="px-4 py-3">
                                        {new Date(lead.createdAt).toLocaleDateString()}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {renderPagination()}
            </div>
        </div>
    );
};

export default Leads;