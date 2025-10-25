// import React from "react";
// import { FaClock, FaUserTie, FaCheck, FaTimes } from "react-icons/fa";

// const ShiftPayrollSection = () => {
//   const employees = [
//     {
//       name: "Navya",
//       role: "Supervisor",
//       shift: "Evening",
//       sunday: "WO",
//       monday: "✔",
//       tuesday: "✔",
//     },
//     {
//       name: "Vidya",
//       role: "Worker",
//       shift: "Morning",
//       sunday: "✔",
//       monday: "✔",
//       tuesday: "✔",
//     },
//   ];

//   return (
//     <section className="bg-secondary py-10 px-4">
//       <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
//         {/* Left Content */}
//         <div className="text-gray-950 text-lg mt-8">
//           <h2 className="text-4xl font-extrabold text-blue-900 mb-4">
//             Flexible Shifts & Payroll
//           </h2>
//           <p className="text-gray-950 text-lg my-8">
//             Whether it’s overnight shifts, full-day schedules, multiple shifts,
//             or the standard 9-to-5 routine – our shift module adapts to every
//             work pattern seamlessly.
//           </p>
//           <ul className="list-disc list-inside space-y-4">
//             <li>Multiple shift creation & assignment</li>
//             <li>Alternate week-off assignment</li>
//             <li>Client-specific shift assignment</li>
//           </ul>
//         </div>

//         {/* Right Content */}
//         <div className="relative bg-blue-100 rounded-2xl p-8 shadow-lg">
//           {/* Shifts */}
//           <div className="flex justify-between items-center mb-6">
//             <div className="bg-white rounded-xl p-4 shadow flex items-center gap-3">
//               <FaClock className="text-blue-600 text-xl" />
//               <div>
//                 <p className="text-gray-500 text-sm">Evening Shift</p>
//                 <p className="font-semibold text-gray-800">12:30 to 06:30</p>
//               </div>
//             </div>
//             <div className="bg-white rounded-xl p-4 shadow flex items-center gap-3 border-2 border-green-400">
//               <FaClock className="text-green-600 text-xl" />
//               <div>
//                 <p className="text-gray-500 text-sm">Morning Shift</p>
//                 <p className="font-semibold text-gray-800">07:30 to 12:30</p>
//               </div>
//             </div>
//           </div>

//           {/* Employee Shift Table */}
//           <div className="overflow-x-auto rounded-xl">
//             <table className="w-full text-left border-collapse bg-white shadow-md">
//               <thead className="bg-blue-200">
//                 <tr>
//                   <th className="px-4 py-2">Employee</th>
//                   <th className="px-4 py-2">Role</th>
//                   <th className="px-4 py-2">Shift</th>
//                   <th className="px-4 py-2 text-center">Sunday</th>
//                   <th className="px-4 py-2 text-center">Monday</th>
//                   <th className="px-4 py-2 text-center">Tuesday</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {employees.map((emp, idx) => (
//                   <tr key={idx} className="hover:bg-gray-100">
//                     <td className="border px-4 py-2 flex items-center gap-2">
//                       <FaUserTie className="text-gray-600" /> {emp.name}
//                     </td>
//                     <td className="border px-4 py-2">{emp.role}</td>
//                     <td className="border px-4 py-2">{emp.shift}</td>
//                     <td className="border px-4 py-2 text-center">
//                       {emp.sunday === "✔" ? (
//                         <FaCheck className="text-green-500 mx-auto"/>
//                       ) : (
//                         emp.sunday
//                       )}
//                     </td>
//                     <td className="border px-4 py-2 text-center">
//                       {emp.monday === "✔" ? (
//                         <FaCheck className="text-green-500 mx-auto" />
//                       ) : (
//                         emp.monday
//                       )}
//                     </td>
//                     <td className="border px-4 py-2 text-center">
//                       {emp.tuesday === "✔" ? (
//                         <FaCheck className="text-green-500 mx-auto" />
//                       ) : (
//                         emp.tuesday
//                       )}
//                     </td>
//                   </tr>
//                 ))}
//               </tbody>
//             </table>
//           </div>

//           {/* Optional Employee Image */}
//           <div className="absolute -bottom-6 right-4">
//             <img
//               src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80"
//               alt="Employee"
//               className="w-24 h-24 rounded-full border-4 border-white shadow-lg"
//             />
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default ShiftPayrollSection;

import React from "react";
import { FaClock, FaUserTie, FaCheck } from "react-icons/fa";

const ShiftPayrollSection = () => {
  const employees = [
    {
      name: "Navya",
      role: "Supervisor",
      shift: "Evening",
      sunday: "WO",
      monday: "✔",
      tuesday: "✔",
    },
    {
      name: "Vidya",
      role: "Worker",
      shift: "Morning",
      sunday: "✔",
      monday: "✔",
      tuesday: "✔",
    },
  ];

  return (
    <section className="bg-secondary py-10 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {/* Left Content */}
        <div className="text-gray-950 text-base sm:text-lg mt-4 md:mt-8">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-blue-900 mb-4 text-center md:text-left">
            Flexible Shifts & Payroll
          </h2>
          <p className="text-gray-950 text-base sm:text-lg my-6 md:my-8 text-center md:text-left">
            Whether it’s overnight shifts, full-day schedules, multiple shifts,
            or the standard 9-to-5 routine – our shift module adapts to every
            work pattern seamlessly.
          </p>
          <ul className="list-disc list-inside space-y-3 md:space-y-4 text-center md:text-left">
            <li>Multiple shift creation & assignment</li>
            <li>Alternate week-off assignment</li>
            <li>Client-specific shift assignment</li>
          </ul>
        </div>

        {/* Right Content */}
        <div className="relative bg-blue-100 rounded-2xl p-6 sm:p-8 shadow-lg">
          {/* Shifts */}
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 sm:gap-0">
            <div className="bg-white rounded-xl p-4 shadow flex items-center gap-3 w-full sm:w-auto justify-center sm:justify-start">
              <FaClock className="text-blue-600 text-xl" />
              <div>
                <p className="text-gray-500 text-sm">Evening Shift</p>
                <p className="font-semibold text-gray-800">12:30 to 06:30</p>
              </div>
            </div>
            <div className="bg-white rounded-xl p-4 shadow flex items-center gap-3 border-2 border-green-400 w-full sm:w-auto justify-center sm:justify-start">
              <FaClock className="text-green-600 text-xl" />
              <div>
                <p className="text-gray-500 text-sm">Morning Shift</p>
                <p className="font-semibold text-gray-800">07:30 to 12:30</p>
              </div>
            </div>
          </div>

          {/* Employee Shift Table */}
          <div className="overflow-x-auto rounded-xl">
            <table className="w-full min-w-[600px] text-left border-collapse bg-white shadow-md">
              <thead className="bg-blue-200">
                <tr>
                  <th className="px-4 py-2">Employee</th>
                  <th className="px-4 py-2">Role</th>
                  <th className="px-4 py-2">Shift</th>
                  <th className="px-4 py-2 text-center">Sunday</th>
                  <th className="px-4 py-2 text-center">Monday</th>
                  <th className="px-4 py-2 text-center">Tuesday</th>
                </tr>
              </thead>
              <tbody>
                {employees.map((emp, idx) => (
                  <tr key={idx} className="hover:bg-gray-100">
                    <td className="border px-4 py-2 flex items-center gap-2">
                      <FaUserTie className="text-gray-600" /> {emp.name}
                    </td>
                    <td className="border px-4 py-2">{emp.role}</td>
                    <td className="border px-4 py-2">{emp.shift}</td>
                    <td className="border px-4 py-2 text-center">
                      {emp.sunday === "✔" ? (
                        <FaCheck className="text-green-500 mx-auto" />
                      ) : (
                        emp.sunday
                      )}
                    </td>
                    <td className="border px-4 py-2 text-center">
                      {emp.monday === "✔" ? (
                        <FaCheck className="text-green-500 mx-auto" />
                      ) : (
                        emp.monday
                      )}
                    </td>
                    <td className="border px-4 py-2 text-center">
                      {emp.tuesday === "✔" ? (
                        <FaCheck className="text-green-500 mx-auto" />
                      ) : (
                        emp.tuesday
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Optional Employee Image */}
          <div className="absolute -bottom-8 right-4 sm:right-6">
            <img
              src="https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=400&q=80"
              alt="Employee"
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full border-4 border-white shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default ShiftPayrollSection;
