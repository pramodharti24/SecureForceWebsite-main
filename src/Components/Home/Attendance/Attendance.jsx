
import React from 'react';
import { FaFingerprint, FaMapMarkerAlt } from "react-icons/fa";
import geofencing from "../../../assets/geofencing.JPG";
import biometric from "../../../assets/biometric attendance.JPG";

const AttendanceSection = () => {
  return (
    <section className="bg-white py-12 px-4">
      {/* Section Header */}
      <div className="max-w-7xl mx-auto text-center mb-12 sm:mb-16">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-blue-900 mb-4">
          Track Attendance Effortlessly
        </h2>
        <p className="text-gray-950 text-base sm:text-lg md:text-xl mt-6 max-w-3xl mx-auto">
          Modern attendance methods to ensure accurate logging and employee
          accountability. Choose between GeoSelfie/Geofencing or Biometric
          attendance.
        </p>
      </div>

      {/* Main Grid */}
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 sm:gap-16 lg:gap-20 place-items-center">

        {/* === GEOSELFIE / GEOFENCING === */}
        <div className="group relative border p-6 sm:p-8 rounded-xl hover:border-blue-500 transition duration-300 overflow-hidden w-full max-w-sm sm:max-w-md md:max-w-full h-auto sm:h-[380px] md:h-[420px] lg:h-[440px]">

          {/* Image appears above text on hover */}
          <div className="absolute top-0 left-0 w-full h-full flex justify-center opacity-0 -translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out z-10">
            <img
              src={geofencing}
              alt="GeoSelfie Attendance"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text content */}
          <div className="transition-opacity duration-500 ease-in-out group-hover:opacity-0 relative z-0 h-full flex flex-col justify-center text-center md:text-left px-2 sm:px-4">
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start mb-8">
              <div className="bg-yellow-100 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-2xl sm:text-3xl text-yellow-600 mb-3 md:mb-0 md:mr-4">
                <FaMapMarkerAlt />
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 cursor-pointer group-hover:text-blue-600 transition duration-300">
                GeoSelfie / Geofencing
              </h3>
            </div>

            <p className="text-gray-700 mb-6 mt-4 text-sm sm:text-base md:text-lg">
              Capture location and selfie to verify attendance within the
              allowed geofence. Perfect for remote and field employees.
            </p>
            <ul className="text-gray-700 space-y-2 text-left text-sm sm:text-base md:text-lg">
              <li>✅ Automatic location verification</li>
              <li>✅ Identity confirmed with selfie</li>
              <li>✅ Cloud-sync for attendance records</li>
            </ul>
          </div>
        </div>

        {/* === BIOMETRIC ATTENDANCE === */}
        <div className="group relative border p-6 sm:p-8 rounded-xl hover:border-blue-500 transition duration-300 overflow-hidden w-full max-w-sm sm:max-w-md md:max-w-full h-auto sm:h-[380px] md:h-[420px] lg:h-[440px]">
          
          {/* Image appears above text on hover */}
          <div className="absolute top-0 left-0 w-full h-full opacity-0 -translate-y-full group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 ease-in-out z-10">
            <img
              src={biometric}
              alt="Biometric Attendance"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Text content */}
          <div className="transition-opacity duration-500 ease-in-out group-hover:opacity-0 relative z-0 h-full flex flex-col justify-center text-center md:text-left px-2 sm:px-4">
            <div className="flex flex-col md:flex-row items-center justify-center md:justify-start mb-8">
              <div className="bg-green-100 w-12 h-12 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-2xl sm:text-3xl text-green-600 mb-3 md:mb-0 md:mr-4">
                <FaFingerprint/>
              </div>
              <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-blue-800 cursor-pointer group-hover:text-blue-600 transition duration-300">
                Biometric Attendance
              </h3>
            </div>
            <p className="text-gray-700 mb-6 mt-4 text-sm sm:text-base md:text-lg">
              Use fingerprint recognition for fast and secure attendance
              marking. Ideal for offices and industrial setups.
            </p>
            <ul className="text-gray-700 space-y-2 text-left text-sm sm:text-base md:text-lg">
              <li>✅ Fast and accurate fingerprint recognition</li>
              <li>✅ Prevents buddy punching</li>
              <li>✅ Seamless integration with payroll and attendance reports</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AttendanceSection;
