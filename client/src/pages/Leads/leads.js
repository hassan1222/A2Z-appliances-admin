import { useEffect, useState, useRef } from "react";
import "simple-datatables/dist/style.css";
import { DataTable } from "simple-datatables";
import { getLeads } from "../../service/leadsService";

const Leads = () => {
  const tableRef = useRef(null);
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [dataTableInstance, setDataTableInstance] = useState(null);

  const fetchLeads = async () => {
    setIsLoading(true);
    try {
      const result = await getLeads();
      if (result.success) {
        setLeads(result.leads);
      } else {
        console.error("Failed to fetch leads:", result.message);
      }
    } catch (error) {
      console.error("Error fetching leads:", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchLeads();
  }, []);

  useEffect(() => {
    if (leads.length > 0 && tableRef.current) {
      if (dataTableInstance) {
        dataTableInstance.destroy();
      }

      const tableData = leads.map((lead, index) => [
        index + 1,
        `${lead.firstName} ${lead.lastName}`,
        lead.email,
        lead.phoneNumber || 'N/A',
        lead.address || 'N/A',
        lead.message,
        new Date(lead.createdAt).toLocaleDateString()
      ]);

      const newDataTable = new DataTable(tableRef.current, {
        data: {
          headings: ["#", "Name", "Email", "Phone", "Address", "Message", "Date"],
          data: tableData,
        },
        searchable: true,
        perPageSelect: false,
        perPage: 10,
        sortable: true,
      });

      setDataTableInstance(newDataTable);
    }
  }, [leads]);

  return (
    <div>
      <div className="w-full p-6 bg-white border border-gray-200 rounded-lg shadow dark:bg-gray-800 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold leading-none text-gray-900">Contact Form Submissions</h1>
        </div>
        {isLoading ? (
          <p>Loading...</p>
        ) : (
          <table id="leads-table" ref={tableRef}>
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Address</th>
                <th>Message</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody></tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Leads;
