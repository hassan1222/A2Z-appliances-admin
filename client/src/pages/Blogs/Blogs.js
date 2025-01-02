import React from 'react'
import { DataTable } from "simple-datatables";
import { useEffect,useRef ,useState} from 'react';
import "simple-datatables/dist/style.css";
import { useNavigate } from 'react-router-dom';

export default function Blogs() {

    const tableRef = useRef(null);
    const navigate = useNavigate();
 
    const [blogs, setBlogs] = useState([]);
   const [searchQuery, setSearchQuery] = useState('');
   const [page, setPage] = useState(1);
   const [totalPages, setTotalPages] = useState(1);
   const [isLoading, setIsLoading] = useState(true);
   const backendURL = process.env.REACT_APP_BackendURL;
 
 
   useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await fetch(
          `${backendURL}/api/blogs/blogs?page=${page}&limit=5&search=${searchQuery}`
        );
 
        const result = await response.json();
        const blogs = result.blogs || [];
 
        console.log("Fetched Blogs:", blogs);
 
        const tableData = {
          headings: ["Title", "Author", "Date Published"],
          data: blogs.map((blog) => [blog.title, blog.author, blog.createdAt]),
        };
 
        console.log("Table Data:", tableData);
 
        if (tableRef.current) {
          new DataTable(tableRef.current, {
            data: tableData,
            searchable: false,
            perPageSelect: false,
            sortable: true,
          });
        }
      } catch (error) {
        console.error("Error fetching blogs:", error);
      }
    };
 
    fetchBlogs();
  }, [backendURL, page, searchQuery]);


  return (
    <div>
       <div class="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
            <h1 className="text-xl font-bold leading-none text-gray-900">Blog</h1>
            <button
              onClick={() => navigate('/addblog')}
              className="inline-flex items-center px-3 py-2 text-sm font-medium text-center text-white bg-green-700 rounded-lg hover:bg-green-800 focus:ring-4 focus:ring-green-300"
            >
              <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 5a1 1 0 011 1v3h3a1 1 0 110 2h-3v3a1 1 0 11-2 0v-3H6a1 1 0 110-2h3V6a1 1 0 011-1z" clipRule="evenodd" />
              </svg>
              Add Blog
            </button>
          </div>
      <table id="blog-table" ref={tableRef}>
         <thead>
            <tr>
                  <th>
                     <span class="flex items-center">
                        Country
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        GDP
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        Population
                        {/* <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg> */}
                     </span>
                  </th>
                  <th>
                     <span class="flex items-center">
                        GDP per Capita
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
                     </span>
                  </th>
            </tr>
         </thead>
         <tbody  >
           
         </tbody>
      </table>
      </div>

    </div>
  )
}
