import React from 'react';
import BlockPage from './blocks';
import Attendance from './attendance';
import SalesBarGraph from './SalesBarGraph';
import Updates from './LatestUpdates';
import WeatherForecast from './WeatherForcast';

import SatelliteView from './SatelliteView';
import FaceRecognitionCheckin from './FaceRecognitionCheckin';
import MarketDashboard from './marketDashboard';
import PestDetection from './PestAndDiseaseDetection';
import FaceDetection from './FaceDetection';
import AttendanceCheck from './attendanceCheck';
import CheckInQR from './CheckinQr';
import AttendanceManager from './markAttendance';
import { Link } from 'react-router-dom';
import Sidebar from './LeftBar';


const Home = () => {
  return (
    
    <div className="p-6 space-y-6">
       
      
      {/* === Top Stats Row === */}
      <Sidebar/>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <Link to="/expenses">
        <div className="bg-white p-6 shadow rounded flex flex-col gap-2 hover:bg-gray-100">
          <span className="pb-3 text-xs text-black">Ksh 5,000</span>
          <span className="text-sm font-semibold text-red-500">Total Expenses</span>
        </div></Link>
        <Link to="/revenue">
         <div className="bg-white p-6 shadow rounded flex flex-col gap-2 hover:bg-gray-100">
          <span className="pb-3 text-xs text-black">Ksh 7,000</span>
          <span className="text-sm font-semibold text-green-500">Total Revenue</span>
        </div>
        </Link>
        <Link to="/profit">
         <div className="bg-white p-6 shadow rounded flex flex-col gap-2 hover:bg-gray-100">
          <span className="pb-3 text-xs text-black">Ksh 2,000</span>
          <span className="text-sm font-semibold text-blue-500">Profit</span>
        </div>
        </Link>
       
       <Link to="/netProfit">
        <div className="bg-white p-6 shadow rounded flex flex-col gap-2 hover:bg-gray-100">
          <span className="pb-3 text-xs text-black">Ksh 1,000</span>
          <span className="text-sm font-semibold text-purple-500">Net Profit</span>
        </div>
       </Link>
       
      </div>
     
      

      {/* === Attendance & Sales Row === */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
        <div className="bg-white p-6 shadow rounded flex flex-col gap-2 col-span-1">
          
        </div>
        <div className="bg-white p-6 shadow rounded flex flex-col gap-2 col-span-2">
          <SalesBarGraph />
        </div>
      </div>

      {/* === Weather & Updates Row === */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
        <WeatherForecast />
        <Updates />
      </div>

      {/* === QR Check-in === */}
      <div className="grid grid-cols-2">
        

      </div>
      <AttendanceManager/>
      
    
      <PestDetection/>
      
      <AttendanceCheck/>
     

      {/* === Blocks Section === */}
      <BlockPage />
    </div>
  );
};

export default Home;
