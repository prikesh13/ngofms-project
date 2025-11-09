// import React, { useState, useEffect } from "react";
// import { Blockchain, Block } from "../utils/Blockchain";

// const DonationForm = () => {
//   const [donation, setDonation] = useState({ name: "", amount: "", purpose: "" });
//   const [summary, setSummary] = useState(null);
//   const [blockchain, setBlockchain] = useState(null);

//   // 🧠 Load or create blockchain
//   useEffect(() => {
//     const savedChain = JSON.parse(localStorage.getItem("donationChain"));
//     if (savedChain) {
//       const newChain = new Blockchain();
//       newChain.chain = savedChain;
//       setBlockchain(newChain);
//     } else {
//       const newChain = new Blockchain();
//       setBlockchain(newChain);
//     }
//   }, []);

//   const handleChange = (e) => setDonation({ ...donation, [e.target.name]: e.target.value });

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (!blockchain) return;

//     const donationDetails = {
//       donor: donation.name,
//       amount: donation.amount,
//       purpose: donation.purpose,
//       date: new Date().toLocaleString(),
//     };

//     // ✅ Add new block to blockchain
//     const newBlock = new Block(
//       blockchain.chain.length,
//       new Date().toISOString(),
//       donationDetails,
//       blockchain.getLatestBlock().hash
//     );

//     blockchain.addBlock(newBlock);
//     localStorage.setItem("donationChain", JSON.stringify(blockchain.chain));

//     // ✅ Update total donation and latest donor info
//     const currentTotal = Number(localStorage.getItem("totalDonations")) || 0;
//     localStorage.setItem("totalDonations", currentTotal + Number(donation.amount));
//     localStorage.setItem("latestDonation", JSON.stringify(donationDetails));

//     // ✅ Add new impact entry
//     const impactData = JSON.parse(localStorage.getItem("impactData")) || [];
//     const newImpact = {
//       id: impactData.length + 1,
//       project: donation.purpose,
//       description: `Donation from ${donation.name} supporting ${donation.purpose}.`,
//       amount: donation.amount,
//       donor: donation.name,
//       status: "Ongoing",
//       date: new Date().toLocaleDateString(),
//     };

//     impactData.push(newImpact);
//     localStorage.setItem("impactData", JSON.stringify(impactData));

//     // ⏳ After 5 seconds, mark as completed
//     setTimeout(() => {
//       const updatedImpacts = impactData.map((item) =>
//         item.id === newImpact.id ? { ...item, status: "Completed" } : item
//       );
//       localStorage.setItem("impactData", JSON.stringify(updatedImpacts));
//       window.dispatchEvent(new Event("storage")); // to update Impact page if open
//     }, 5000);

//     // ✅ Show confirmation
//     setSummary(donationDetails);
//     setDonation({ name: "", amount: "", purpose: "" });
//   };

//   return (
//     <div className="donation-form">
//       <h2>💖 Make a Donation (Blockchain Enabled)</h2>

//       <form onSubmit={handleSubmit}>
//         <input
//           name="name"
//           placeholder="Your Name"
//           value={donation.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="amount"
//           placeholder="Amount (₹)"
//           type="number"
//           value={donation.amount}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="purpose"
//           placeholder="Purpose / Cause"
//           value={donation.purpose}
//           onChange={handleChange}
//           required
//         />
//         <button type="submit">Donate Now</button>
//       </form>

//       {summary && (
//         <div className="donation-summary">
//           <h3>✅ Thank You, {summary.name}!</h3>
//           <p>
//             You donated ₹{summary.amount} for <strong>{summary.purpose}</strong>.
//           </p>
//           <p>Your contribution is now reflected in the Impact Tracker 💚</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DonationForm;

// import React, { useState, useEffect } from "react";
// import { Blockchain, Block } from "../utils/Blockchain";
// import jsPDF from "jspdf";

// const DonationForm = () => {
//   const [donation, setDonation] = useState({ name: "", amount: "", purpose: "" });
//   const [summary, setSummary] = useState(null);
//   const [blockchain, setBlockchain] = useState(null);

//   // 🧠 Initialize Blockchain
//   useEffect(() => {
//     const savedChain = JSON.parse(localStorage.getItem("donationChain"));
//     if (savedChain) {
//       const newChain = new Blockchain();
//       newChain.chain = savedChain;
//       setBlockchain(newChain);
//     } else {
//       const newChain = new Blockchain();
//       setBlockchain(newChain);
//     }
//   }, []);

//   // 🔄 Handle Input Change
//   const handleChange = (e) => setDonation({ ...donation, [e.target.name]: e.target.value });

//   // 💳 Razorpay Payment Handler
//   const handlePayment = () => {
//     if (!donation.name || !donation.amount || !donation.purpose) {
//       alert("Please fill all donation details before proceeding to payment.");
//       return;
//     }

//     const options = {
//       key: process.env.REACT_APP_RAZORPAY_KEY || "rzp_test_YourKeyHere", // replace with your test key
//       amount: donation.amount * 100, // amount in paise
//       currency: "INR",
//       name: "NGOFMS Donation",
//       description: `Donation for ${donation.purpose}`,
//       image: "/logo.png",
//       handler: function (response) {
//         alert(`✅ Payment Successful!\nPayment ID: ${response.razorpay_payment_id}`);
//         handleDonationSuccess(response.razorpay_payment_id);
//       },
//       prefill: {
//         name: donation.name,
//         email: "donor@example.com",
//         contact: "9999999999",
//       },
//       theme: {
//         color: "#0a9396",
//       },
//     };

//     const rzp = new window.Razorpay(options);
//     rzp.open();
//   };

//   // 🧾 Handle Successful Donation
//   const handleDonationSuccess = (paymentId) => {
//     const donationDetails = {
//       donor: donation.name,
//       amount: donation.amount,
//       purpose: donation.purpose,
//       date: new Date().toLocaleString(),
//       paymentId: paymentId,
//     };

//     // ✅ Add to Blockchain
//     const newBlock = new Block(
//       blockchain.chain.length,
//       new Date().toISOString(),
//       donationDetails,
//       blockchain.getLatestBlock().hash
//     );

//     blockchain.addBlock(newBlock);
//     localStorage.setItem("donationChain", JSON.stringify(blockchain.chain));

//     // ✅ Update Total Donations
//     const currentTotal = Number(localStorage.getItem("totalDonations")) || 0;
//     localStorage.setItem("totalDonations", currentTotal + Number(donation.amount));
//     localStorage.setItem("latestDonation", JSON.stringify(donationDetails));

//     // ✅ Add Impact Entry
//     const impactData = JSON.parse(localStorage.getItem("impactData")) || [];
//     const newImpact = {
//       id: impactData.length + 1,
//       project: donation.purpose,
//       description: `Donation from ${donation.name} supporting ${donation.purpose}.`,
//       amount: donation.amount,
//       donor: donation.name,
//       status: "Ongoing",
//       date: new Date().toLocaleDateString(),
//     };

//     impactData.push(newImpact);
//     localStorage.setItem("impactData", JSON.stringify(impactData));

//     // ⏳ Update to Completed after 5s
//     setTimeout(() => {
//       const updatedImpacts = impactData.map((item) =>
//         item.id === newImpact.id ? { ...item, status: "Completed" } : item
//       );
//       localStorage.setItem("impactData", JSON.stringify(updatedImpacts));
//       window.dispatchEvent(new Event("storage"));
//     }, 5000);

//     // 🧾 Generate PDF Receipt
//     generateReceipt(donationDetails);

//     // ✅ Show Summary
//     setSummary(donationDetails);
//     setDonation({ name: "", amount: "", purpose: "" });
//   };

//   // 🧾 Generate PDF Receipt Function
//   const generateReceipt = (details) => {
//     const doc = new jsPDF();

//     doc.setFont("helvetica", "bold");
//     doc.setFontSize(20);
//     doc.text("Donation Receipt", 70, 20);

//     doc.setFontSize(12);
//     doc.setFont("helvetica", "normal");
//     doc.text(`Date: ${details.date}`, 14, 35);
//     doc.text(`Donor Name: ${details.donor}`, 14, 45);
//     doc.text(`Donation Amount: ₹${details.amount}`, 14, 55);
//     doc.text(`Purpose: ${details.purpose}`, 14, 65);
//     doc.text(`Payment ID: ${details.paymentId}`, 14, 75);

//     doc.setFont("helvetica", "bold");
//     doc.text("Thank you for supporting our cause!", 14, 95);
//     doc.setFont("helvetica", "italic");
//     doc.text("— NGOFMS Team", 14, 105);

//     doc.setFontSize(10);
//     doc.text("This is a system-generated receipt.", 14, 120);

//     doc.save(`Donation_Receipt_${details.donor}.pdf`);
//   };

//   return (
//     <div className="donation-form">
//       <h2>💖 Make a Donation (Razorpay Integrated)</h2>

//       <form onSubmit={(e) => e.preventDefault()}>
//         <input
//           name="name"
//           placeholder="Your Name"
//           value={donation.name}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="amount"
//           placeholder="Amount (₹)"
//           type="number"
//           value={donation.amount}
//           onChange={handleChange}
//           required
//         />
//         <input
//           name="purpose"
//           placeholder="Purpose / Cause"
//           value={donation.purpose}
//           onChange={handleChange}
//           required
//         />
//         <button type="button" onClick={handlePayment}>
//           Proceed to Pay
//         </button>
//       </form>

//       {summary && (
//         <div className="donation-summary">
//           <h3>✅ Thank You, {summary.donor}!</h3>
//           <p>
//             You donated ₹{summary.amount} for <strong>{summary.purpose}</strong>.
//           </p>
//           <p>Payment ID: {summary.paymentId}</p>
//           <p>Your receipt has been downloaded automatically.</p>
//           <p>Your contribution is now reflected in the Impact Tracker 💚</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default DonationForm;
//////////////////////////////
// import React, { useState } from "react";
// import { useNavigate } from "react-router-dom";

// const DonationForm = () => {
//   const [donorName, setDonorName] = useState("");
//   const [amount, setAmount] = useState("");
//   const [purpose, setPurpose] = useState("");
//   const navigate = useNavigate();

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     navigate("/payment", { state: { donorName, amount, purpose } });
//   };

//   return (
//     <div className="donation-form">
//       <h2>Make a Donation</h2>
//       <form onSubmit={handleSubmit}>
//         <input
//           type="text"
//           placeholder="Your Name"
//           value={donorName}
//           onChange={(e) => setDonorName(e.target.value)}
//           required
//         />
//         <input
//           type="number"
//           placeholder="Amount (INR)"
//           value={amount}
//           onChange={(e) => setAmount(e.target.value)}
//           required
//         />
//         <input
//           type="text"
//           placeholder="Purpose (Education, Health, etc.)"
//           value={purpose}
//           onChange={(e) => setPurpose(e.target.value)}
//         />
//         <button type="submit">Proceed to Pay</button>
//       </form>
//     </div>
//   );
// };

// export default DonationForm;
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const DonationForm = () => {
  const [donorName, setDonorName] = useState("");
  const [amount, setAmount] = useState("");
  const [purpose, setPurpose] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Add to Impact Tracker
    const newImpact = {
      donor: donorName,
      amount: amount,
      project: purpose,
      status: "Ongoing",
    };

    const existing = JSON.parse(localStorage.getItem("impacts")) || [];
    existing.push(newImpact);
    localStorage.setItem("impacts", JSON.stringify(existing));

    // Redirect to payment page
    navigate("/payment", { state: { donorName, amount, purpose } });
  };

  return (
    <div className="donation-form">
      <h2>Make a Donation</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your Name"
          value={donorName}
          onChange={(e) => setDonorName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Amount (INR)"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Purpose (Education, Health, etc.)"
          value={purpose}
          onChange={(e) => setPurpose(e.target.value)}
        />
        <button type="submit">Proceed to Pay</button>
      </form>
    </div>
  );
};

export default DonationForm;
