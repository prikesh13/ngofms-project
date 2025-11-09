// import React, { useState, useEffect } from "react";

// const ImpactReport = () => {
//   const [latestDonation, setLatestDonation] = useState(null);

//   useEffect(() => {
//     const donationData = localStorage.getItem("latestDonation");
//     if (donationData) setLatestDonation(JSON.parse(donationData));
//   }, []);

//   const impacts = [
//     { title: "📘 Education for All (SDG 4)", detail: "Supported 120+ students with free educational resources." },
//     { title: "🌿 Green Earth Initiative (SDG 13)", detail: "5,000 trees planted to combat climate change." },
//     { title: "💊 Health for Hope (SDG 3)", detail: "Medical camps conducted for 2,000+ families." },
//     { title: "💧 Clean Water Drive (SDG 6)", detail: "30+ water filters installed in rural areas." },
//     { title: "💼 Women Empowerment Program (SDG 5)", detail: "Trained 200+ women in self-employment skills." },
//   ];

//   return (
//     <div className="impact-report">
//       <h2>🌍 NGOFMS Impact & SDG Report</h2>

//       {/* ✅ Show personalized message if donation exists */}
//       {latestDonation && (
//         <div className="thankyou-box">
//           <h3>💖 Thank You, {latestDonation.name}!</h3>
//           <p>
//             Your recent donation of <strong>₹{latestDonation.amount}</strong> towards{" "}
//             <strong>{latestDonation.purpose}</strong> has been recorded successfully.
//           </p>
//           <p>
//             Your generosity directly contributes to our mission and creates a real impact in society.
//           </p>
//         </div>
//       )}

//       <ul>
//         {impacts.map((impact, index) => (
//           <li key={index}>
//             <h3>{impact.title}</h3>
//             <p>{impact.detail}</p>
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// };

// export default ImpactReport;

import React, { useEffect, useState } from "react";

const Impact = () => {
  const [impacts, setImpacts] = useState([]);

  useEffect(() => {
    // Load past impacts or create default examples
    const savedImpacts = JSON.parse(localStorage.getItem("impactData")) || [
      {
        id: 1,
        project: "Child Education Drive",
        description: "Provided 200 school kits to underprivileged children.",
        amount: 25000,
        donor: "Riya Mehta",
        status: "Completed",
        date: "2025-09-20",
      },
      {
        id: 2,
        project: "Health4All Camp",
        description: "Free health check-ups for 300 villagers.",
        amount: 18000,
        donor: "Karan Singh",
        status: "Completed",
        date: "2025-09-25",
      },
      {
        id: 3,
        project: "Clean Rivers Project",
        description: "Organized community cleanup along riverbanks.",
        amount: 12000,
        donor: "Anonymous",
        status: "Ongoing",
        date: "2025-10-10",
      },
      {
        id: 4,
        project: "Women Empowerment Workshop",
        description: "Vocational training for 50 women in rural areas.",
        amount: 15000,
        donor: "Priya Nair",
        status: "Planned",
        date: "2025-10-20",
      },
      {
        id: 5,
        project: "Tree Plantation Drive",
        description: "Planted 1000 saplings across urban areas.",
        amount: 9000,
        donor: "Eco Foundation",
        status: "Completed",
        date: "2025-10-25",
      },
    ];

    setImpacts(savedImpacts);
    localStorage.setItem("impactData", JSON.stringify(savedImpacts));
  }, []);

  return (
    <div className="impact-container">
      <h2>🌍 Project Impact Tracker</h2>
      <p>
        Explore the real-world outcomes of your donations and NGO initiatives.
        Every project is transparent, traceable, and accountable.
      </p>

      <table className="impact-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Project</th>
            <th>Description</th>
            <th>Amount (₹)</th>
            <th>Donor</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {impacts.map((impact) => (
            <tr key={impact.id}>
              <td>{impact.id}</td>
              <td>{impact.project}</td>
              <td>{impact.description}</td>
              <td>{impact.amount}</td>
              <td>{impact.donor}</td>
              <td
                className={`status ${
                  impact.status.toLowerCase() === "completed"
                    ? "completed"
                    : impact.status.toLowerCase() === "ongoing"
                    ? "ongoing"
                    : "planned"
                }`}
              >
                {impact.status}
              </td>
              <td>{impact.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Impact;
