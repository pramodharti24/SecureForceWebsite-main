
import React, { useState } from "react";
import { FaDownload } from "react-icons/fa";

const ReportsSection = () => {
  const [reportType, setReportType] = useState("Attendance");

  const reportsData = {
    Attendance: [
      { name: "Isha", designation: "Customer Associate", punch: "10:00-19:00", status: "Absent" },
      { name: "Ayaan", designation: "Vice President", punch: "10:35-18:20", status: "Present" },
      { name: "Vraj", designation: "Customer Associate", punch: "9:45-19:00", status: "Present" },
      { name: "Megha", designation: "Product Manager", punch: "11:00-18:00", status: "Present" },
    ],
    Salary: [
      { name: "Isha", designation: "Customer Associate", salary: "$1200", status: "Paid" },
      { name: "Ayaan", designation: "Vice President", salary: "$3500", status: "Paid" },
      { name: "Vraj", designation: "Customer Associate", salary: "$1100", status: "Pending" },
    ],
    OT: [
      { name: "Isha", designation: "Customer Associate", hours: 2 },
      { name: "Vraj", designation: "Customer Associate", hours: 4 },
    ],
    Leave: [
      { name: "Megha", designation: "Product Manager", type: "Sick", days: 1 },
      { name: "Ayaan", designation: "Vice President", type: "Casual", days: 2 },
    ],
  };

  const reportDescription = {
    Attendance: "This report shows employee attendance details including working hours and status.",
    Salary: "This report displays salary details, including paid and pending statuses.",
    OT: "This report provides the overtime hours logged by employees.",
    Leave: "This report lists leave taken by employees, including type and number of days.",
  };

 // ✅ Function to convert JSON to CSV and download
  const handleDownload = () => {
    const data = reportsData[reportType];
    if (!data || data.length === 0) return alert("No data available to download.");

    const headers = Object.keys(data[0]);
    const csvRows = [];

    // Add header row
    csvRows.push(headers.join(","));

    // Add data rows
    data.forEach((row) => {
      const values = headers.map((h) => `"${row[h] ?? ""}"`);
      csvRows.push(values.join(","));
    });

    const csvContent = csvRows.join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", `${reportType}_Report.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderTable = (data) => {
    if (!data || data.length === 0)
      return <p className="text-gray-500 text-sm sm:text-base">No data available</p>;
    const headers = Object.keys(data[0]);

    return (
      <div className="w-full overflow-x-auto">
        <table className="min-w-full text-left border-collapse bg-white rounded-xl shadow-lg">
          <thead className="bg-blue-100">
            <tr>
              {headers.map((header) => (
                <th
                  key={header}
                  className="px-4 sm:px-6 py-3 text-gray-700 font-medium uppercase text-xs sm:text-sm whitespace-nowrap"
                >
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-blue-50 border-b">
                {headers.map((key) => (
                  <td key={key} className="px-4 sm:px-6 py-3 text-gray-800 text-sm whitespace-nowrap">
                    {row[key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <section className="bg-blue-50 py-10 sm:py-16 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-12">
        {/* Left: Buttons + Paragraph */}
        <div className="space-y-4">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mb-2 sm:mb-4">
            Reports Dashboard
          </h2>
          <p className="text-gray-700 text-base sm:text-lg">
            View detailed reports for Attendance, Salary, Overtime, and Leave.
          </p>

          {/* Buttons */}
          <div className="flex flex-wrap gap-3 sm:gap-4">
            {["Attendance", "Salary", "OT", "Leave"].map((type) => (
              <button
                key={type}
                onClick={() => setReportType(type)}
                className={`px-4 sm:px-5 py-2.5 sm:py-3 rounded-lg font-medium transition-all duration-200 ${
                  reportType === type
                    ? "bg-blue-600 text-white shadow-lg"
                    : "bg-white text-gray-800 shadow hover:bg-gray-100"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Description */}
          <p className="mt-2 text-gray-700 text-sm sm:text-base"> 
            {reportDescription[reportType]}   
          </p>
        </div>

        {/* Right: Table */}
        <div className="relative w-full">
          <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg overflow-hidden">
            {renderTable(reportsData[reportType])}

            {/* Download Icon */}
            <div 
             onClick={handleDownload}
             className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-blue-600 text-white p-2.5 sm:p-3 rounded-full shadow-lg cursor-pointer hover:bg-blue-700 transition-colors">
              <FaDownload size={18} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ReportsSection;



