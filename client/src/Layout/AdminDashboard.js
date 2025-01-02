import React from 'react'
import SideBar from '../components/SideBar'
import TopNav from '../components/TopNav'
import { DataTable } from "simple-datatables";
import { useEffect,useRef } from 'react';
import "simple-datatables/dist/style.css";
import { useNavigate } from 'react-router-dom';

export default function AdminDashboard({children}) {

   const tableRef = useRef(null);
   const navigate = useNavigate();

  useEffect(() => {
    if (tableRef.current) {
      new DataTable(tableRef.current, {
        searchable: false,
        perPageSelect: false,
        sortable: true,
      });
    }
  }, []);

  return (
    <div>
      
{/* <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" class="inline-flex items-center p-2 mt-2 ms-3 text-sm text-gray-500 rounded-lg sm:hidden hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-gray-200 dark:text-gray-400 dark:hover:bg-gray-700 dark:focus:ring-gray-600">
   <span class="sr-only">Open sidebar</span>
   <svg class="w-6 h-6" aria-hidden="true" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
   <path clip-rule="evenodd" fill-rule="evenodd" d="M2 4.75A.75.75 0 012.75 4h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 4.75zm0 10.5a.75.75 0 01.75-.75h7.5a.75.75 0 010 1.5h-7.5a.75.75 0 01-.75-.75zM2 10a.75.75 0 01.75-.75h14.5a.75.75 0 010 1.5H2.75A.75.75 0 012 10z"></path>
   </svg>
</button> */}

<SideBar/>

{/* <div class="sm:ml-64"> */}
    <TopNav/>
    <main>
    <div class="p-4 sm:ml-64">
      <div class="p-4 mt-20">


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
      <table id="sorting-table" ref={tableRef}>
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
                        <svg class="w-4 h-4 ms-1" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
                              <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="m8 15 4 4 4-4m0-6-4-4-4 4"/>
                        </svg>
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
         <tbody>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">United States</td>
                  <td>$21433 billion</td>
                  <td>331 million</td>
                  <td>$64763</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">China</td>
                  <td>$14342 billion</td>
                  <td>1441 million</td>
                  <td>$9957</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Japan</td>
                  <td>$5082 billion</td>
                  <td>126 million</td>
                  <td>$40335</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Germany</td>
                  <td>$3846 billion</td>
                  <td>83 million</td>
                  <td>$46386</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">India</td>
                  <td>$2875 billion</td>
                  <td>1380 million</td>
                  <td>$2083</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">United Kingdom</td>
                  <td>$2829 billion</td>
                  <td>67 million</td>
                  <td>$42224</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">France</td>
                  <td>$2716 billion</td>
                  <td>65 million</td>
                  <td>$41723</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Italy</td>
                  <td>$2001 billion</td>
                  <td>60 million</td>
                  <td>$33350</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Canada</td>
                  <td>$1643 billion</td>
                  <td>38 million</td>
                  <td>$43237</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">South Korea</td>
                  <td>$1631 billion</td>
                  <td>52 million</td>
                  <td>$31365</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Russia</td>
                  <td>$1460 billion</td>
                  <td>144 million</td>
                  <td>$10139</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Brazil</td>
                  <td>$1430 billion</td>
                  <td>213 million</td>
                  <td>$6718</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Australia</td>
                  <td>$1393 billion</td>
                  <td>25 million</td>
                  <td>$55720</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Spain</td>
                  <td>$1326 billion</td>
                  <td>47 million</td>
                  <td>$28255</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Mexico</td>
                  <td>$1194 billion</td>
                  <td>129 million</td>
                  <td>$9255</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Indonesia</td>
                  <td>$1158 billion</td>
                  <td>273 million</td>
                  <td>$4241</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Netherlands</td>
                  <td>$1010 billion</td>
                  <td>17 million</td>
                  <td>$59412</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Saudi Arabia</td>
                  <td>$804 billion</td>
                  <td>35 million</td>
                  <td>$22914</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Turkey</td>
                  <td>$761 billion</td>
                  <td>84 million</td>
                  <td>$9060</td>
            </tr>
            <tr>
                  <td class="font-medium text-gray-900 whitespace-nowrap dark:text-white">Switzerland</td>
                  <td>$741 billion</td>
                  <td>9 million</td>
                  <td>$82333</td>
            </tr>
         </tbody>
      </table>
      </div>

           


      </div>
   </div>
   </main> {/* Render children properly */}
    


    
   {/* <div class="p-4 border-2 border-gray-200 border-dashed rounded-lg dark:border-gray-700">
      <div class="grid grid-cols-3 gap-4 mb-4">
         <div class="flex items-center justify-center h-24 rounded bg-gray-50 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center h-24 rounded bg-gray-50 dark:bg-gray-800">

            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center h-24 rounded bg-gray-50 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
      </div>
      <div class="flex items-center justify-center h-48 mb-4 rounded bg-gray-50 dark:bg-gray-800">
         <p class="text-2xl text-gray-400 dark:text-gray-500">
            <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
               <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
            </svg>
         </p>
      </div>
      <div class="grid grid-cols-2 gap-4 mb-4">
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
      </div>
      <div class="flex items-center justify-center h-48 mb-4 rounded bg-gray-50 dark:bg-gray-800">
         <p class="text-2xl text-gray-400 dark:text-gray-500">
            <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
               <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
            </svg>
         </p>
      </div>
      <div class="grid grid-cols-2 gap-4">
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
         <div class="flex items-center justify-center rounded bg-gray-50 h-28 dark:bg-gray-800">
            <p class="text-2xl text-gray-400 dark:text-gray-500">
               <svg class="w-3.5 h-3.5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 18 18">
                  <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 1v16M1 9h16"/>
               </svg>
            </p>
         </div>
      </div>
   </div> */}
</div>




   //  </div>
  )
}