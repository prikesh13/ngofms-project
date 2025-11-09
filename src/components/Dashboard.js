// import React, { useState, useEffect } from "react";
// //import "./Dashboard.css";

// const Dashboard = () => {
//   const [totalDonations, setTotalDonations] = useState(0);
//   const [totalImpacts, setTotalImpacts] = useState(0);
//   const [latestDonation, setLatestDonation] = useState(null);
//   const [chainData, setChainData] = useState([]);

//   // 🧠 Load stored data on mount
//   useEffect(() => {
//     const donationData = localStorage.getItem("latestDonation");
//     const donationsSum = Number(localStorage.getItem("totalDonations")) || 0;
//     const impacts = JSON.parse(localStorage.getItem("totalImpacts")) || 0;
//     const savedChain = JSON.parse(localStorage.getItem("donationChain")) || [];

//     if (donationData) setLatestDonation(JSON.parse(donationData));
//     setTotalDonations(donationsSum);
//     setTotalImpacts(impacts);
//     setChainData(savedChain);

//     // Listen for updates from donation/impact pages
//     const handleStorageChange = () => {
//       const updatedDonations = Number(localStorage.getItem("totalDonations")) || 0;
//       const updatedImpacts = JSON.parse(localStorage.getItem("totalImpacts")) || 0;
//       const updatedDonationData = localStorage.getItem("latestDonation");
//       const updatedChain = JSON.parse(localStorage.getItem("donationChain")) || [];

//       setTotalDonations(updatedDonations);
//       setTotalImpacts(updatedImpacts);
//       setChainData(updatedChain);

//       if (updatedDonationData) setLatestDonation(JSON.parse(updatedDonationData));
//     };

//     window.addEventListener("storage", handleStorageChange);
//     return () => window.removeEventListener("storage", handleStorageChange);
//   }, []);

//   return (
//     <div className="dashboard">
//       <h2>📊 NGOFMS Dashboard</h2>

//       <div className="dashboard-cards">
//         <div className="card total-donations">
//           <h3>Total Donations</h3>
//           <p>₹{totalDonations}</p>
//         </div>

//         <div className="card total-impacts">
//           <h3>Total Impact Projects</h3>
//           <p>{totalImpacts}</p>
//         </div>

//         {latestDonation && (
//           <div className="card latest-donation">
//             <h3>Latest Donation</h3>
//             <p>
//               <strong>{latestDonation.name || latestDonation.donor}</strong> donated ₹
//               {latestDonation.amount}
//             </p>
//             <p>Cause: {latestDonation.purpose}</p>
//           </div>
//         )}
//       </div>

//       {/* 🔗 Blockchain Ledger Section */}
//       <div className="ledger-section">
//         <h3>🔗 Blockchain Donation Ledger</h3>
//         {chainData.length > 1 ? (
//           <table className="blockchain-table">
//             <thead>
//               <tr>
//                 <th>Block #</th>
//                 <th>Timestamp</th>
//                 <th>Donor</th>
//                 <th>Amount (₹)</th>
//                 <th>Purpose</th>
//                 <th>Hash (Short)</th>
//               </tr>
//             </thead>
//             <tbody>
//               {chainData.slice(1).map((block) => (
//                 <tr key={block.hash}>
//                   <td>{block.index}</td>
//                   <td>{new Date(block.timestamp).toLocaleString()}</td>
//                   <td>{block.data.donor}</td>
//                   <td>{block.data.amount}</td>
//                   <td>{block.data.purpose}</td>
//                   <td>{block.hash.slice(0, 10)}...</td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         ) : (
//           <p className="no-data">No donations yet. Make your first donation to start the blockchain ledger!</p>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Dashboard;
import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

const Dashboard = () => {
  const [totalDonations, setTotalDonations] = useState(0);
  const [totalImpacts, setTotalImpacts] = useState(0);
  const [latestDonation, setLatestDonation] = useState(null);
  const [chainData, setChainData] = useState([]);

  // 🧠 Load stored data on mount
  useEffect(() => {
    const donationData = localStorage.getItem("latestDonation");
    const donationsSum = Number(localStorage.getItem("totalDonations")) || 0;
    const impacts = JSON.parse(localStorage.getItem("totalImpacts")) || 0;
    const savedChain = JSON.parse(localStorage.getItem("donationChain")) || [];

    if (donationData) setLatestDonation(JSON.parse(donationData));
    setTotalDonations(donationsSum);
    setTotalImpacts(impacts);
    setChainData(savedChain);
  }, []);

  // 📄 Generate PDF Report
  const generateReport = () => {
    const doc = new jsPDF();

    // Title
    doc.setFont("helvetica", "bold");
    doc.setFontSize(18);
    doc.text("NGOFMS Transparency Report", 14, 20);
    doc.setFontSize(12);
    doc.setFont("helvetica", "normal");
    doc.text(`Generated on: ${new Date().toLocaleString()}`, 14, 28);

    // Summary Section
    doc.setFont("helvetica", "bold");
    doc.text("📊 Summary", 14, 40);
    doc.setFont("helvetica", "normal");
    doc.text(`Total Donations: ₹${totalDonations}`, 14, 48);
    doc.text(`Total Impact Projects: ${totalImpacts}`, 14, 56);
    if (latestDonation) {
      doc.text(`Latest Donation: ${latestDonation.name || latestDonation.donor} donated ₹${latestDonation.amount}`, 14, 64);
    }

    // Blockchain Ledger Table
    if (chainData.length > 1) {
      doc.setFont("helvetica", "bold");
      doc.text("🔗 Blockchain Donation Ledger", 14, 80);
      doc.setFont("helvetica", "normal");

      const tableData = chainData.slice(1).map((block) => [
        block.index,
        new Date(block.timestamp).toLocaleString(),
        block.data.donor,
        block.data.amount,
        block.data.purpose,
        block.hash.slice(0, 12) + "...",
      ]);

      autoTable(doc, {
            head: [["Block #", "Timestamp", "Donor", "Amount (₹)", "Purpose", "Hash"]],
            body: tableData,
            startY: 85,
            styles: { fontSize: 10, halign: "center" },
            headStyles: { fillColor: [10, 147, 150], textColor: 255 },
      });
    }

    // Footer
    doc.setFontSize(10);
    doc.text("Report generated by NGOFMS | Ensuring Transparency & Trust", 14, 285);

    // Save
    doc.save("NGOFMS_Report.pdf");
  };

  return (
    <div className="dashboard">
      <h2>📊 NGOFMS Dashboard</h2>

      <div className="dashboard-cards">
        <div className="card total-donations">
          <h3>Total Donations</h3>
          <p>₹{totalDonations}</p>
        </div>

        <div className="card total-impacts">
          <h3>Total Impact Projects</h3>
          <p>{totalImpacts}</p>
        </div>

        {latestDonation && (
          <div className="card latest-donation">
            <h3>Latest Donation</h3>
            <p>
              <strong>{latestDonation.name || latestDonation.donor}</strong> donated ₹
              {latestDonation.amount}
            </p>
            <p>Cause: {latestDonation.purpose}</p>
          </div>
        )}
      </div>

      {/* 🔗 Blockchain Ledger Section */}
      <div className="ledger-section">
        <h3>🔗 Blockchain Donation Ledger</h3>
        {chainData.length > 1 ? (
          <table className="blockchain-table">
            <thead>
              <tr>
                <th>Block #</th>
                <th>Timestamp</th>
                <th>Donor</th>
                <th>Amount (₹)</th>
                <th>Purpose</th>
                <th>Hash</th>
              </tr>
            </thead>
            <tbody>
              {chainData.slice(1).map((block) => (
                <tr key={block.hash}>
                  <td>{block.index}</td>
                  <td>{new Date(block.timestamp).toLocaleString()}</td>
                  <td>{block.data.donor}</td>
                  <td>{block.data.amount}</td>
                  <td>{block.data.purpose}</td>
                  <td>{block.hash.slice(0, 10)}...</td>
                </tr>
              ))}
            </tbody>
          </table>
        ) : (
          <p className="no-data">No donations yet. Make your first donation to start the blockchain ledger!</p>
        )}
      </div>

      {/* 📥 PDF Report Button */}
      <div className="report-btn-container">
        <button className="report-btn" onClick={generateReport}>
          📄 Download Transparency Report (PDF)
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
