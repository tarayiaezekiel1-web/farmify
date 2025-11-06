import React, { useState } from "react";
import { Scanner } from "@yudiel/react-qr-scanner";
import axios from "axios";

function CheckinQr() {
  const [scanned, setScanned] = useState("");

  const handleScan = async (results) => {
    if (results && results.length > 0) {
      const value = results[0].rawValue;
      setScanned(value);
      console.log("Scanned QR Code:", value);

      try {
        // Example POST request
        const res = await axios.post("http://localhost:5000/api/attendances/checkin", {
          data: value,
        },{withCredentials:true});
        console.log("Sent to backend:", res.data);
      } catch (err) {
        console.error("Error sending to backend:", err);
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen">
      <h2 className="text-2xl font-bold mb-4">Scan a QR Code</h2>
      <Scanner
        onScan={handleScan}
        constraints={{ facingMode: "environment" }}
        style={{ width: "300px", height: "300px" }}
      />
      {scanned && (
        <p className="mt-4 text-green-600 font-semibold">
          ✅ Scanned: {scanned}
        </p>
      )}
    </div>
  );
}

export default CheckinQr;
