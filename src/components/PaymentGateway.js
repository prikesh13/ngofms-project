// import React, { useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// const PaymentGateway = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { donorName, amount, purpose } = location.state || {};

//   useEffect(() => {
//     if (!donorName || !amount) {
//       navigate("/donate");
//       return;
//     }

//     // Razorpay payment options
//     const options = {
//       key: process.env.REACT_APP_RAZORPAY_KEY,
//       amount: amount * 100, // Convert to paise
//       currency: "INR",
//       name: "NGOFMS Donation",
//       description: `Donation for ${purpose}`,
//       handler: function (response) {
//         // Payment successful alert
//         alert("✅ Payment Successful! \nPayment ID: " + response.razorpay_payment_id);

//         // Update Impact Tracker data in localStorage
//         const impacts = JSON.parse(localStorage.getItem("impacts")) || [];
//         const lastImpact = impacts[impacts.length - 1];
//         if (lastImpact && lastImpact.status === "Ongoing") {
//           lastImpact.status = "Completed";
//           lastImpact.paymentId = response.razorpay_payment_id;
//         }
//         localStorage.setItem("impacts", JSON.stringify(impacts));

//         // Redirect to Dashboard with donation details
//         navigate("/dashboard", {
//           state: {
//             donorName,
//             amount,
//             purpose,
//             paymentId: response.razorpay_payment_id,
//           },
//         });
//       },
//       prefill: {
//         name: donorName,
//         email: "test@example.com",
//       },
//       theme: {
//         color: "#008CBA",
//       },
//     };

//     // Open Razorpay payment window
//     const paymentObject = new window.Razorpay(options);
//     paymentObject.open();

//     // Handle payment failure
//     paymentObject.on("payment.failed", function (response) {
//       alert("❌ Payment Failed: " + response.error.description);
//       navigate("/donate");
//     });
//   }, [donorName, amount, purpose, navigate]);

//   return (
//     <div style={{ textAlign: "center", marginTop: "100px" }}>
//       <h2>Redirecting to Payment Gateway...</h2>
//       <p>Please wait and do not refresh the page.</p>
//     </div>
//   );
// };

// export default PaymentGateway;
// import React, { useEffect } from "react";
// import { useNavigate, useLocation } from "react-router-dom";

// const PaymentGateway = () => {
//   const navigate = useNavigate();
//   const location = useLocation();
//   const { donorName, amount, purpose } = location.state || {};

//   useEffect(() => {
//     if (!donorName || !amount) {
//       navigate("/donate");
//       return;
//     }

//     // 🟩 Add donation data to Impact and Dashboard immediately
//     const newEntry = {
//       donor: donorName,
//       amount: amount,
//       project: purpose,
//       status: "Ongoing",
//       date: new Date().toLocaleString(),
//     };

//     // Update Impact Tracker
//     const impacts = JSON.parse(localStorage.getItem("impacts")) || [];
//     impacts.push(newEntry);
//     localStorage.setItem("impacts", JSON.stringify(impacts));

//     // Update Dashboard donations
//     const donations = JSON.parse(localStorage.getItem("donations")) || [];
//     donations.push({
//       donorName,
//       amount,
//       purpose,
//       status: "Processing",
//       date: new Date().toLocaleString(),
//     });
//     localStorage.setItem("donations", JSON.stringify(donations));

//     // Razorpay payment options
//     const options = {
//       key: process.env.REACT_APP_RAZORPAY_KEY,
//       amount: Number(amount) * 100,
//       currency: "INR",
//       name: "NGOFMS Donation",
//       description: `Donation for ${purpose}`,
//       handler: function (response) {
//         alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);

//         // Update status to Completed in Impact and Dashboard
//         const updatedImpacts = JSON.parse(localStorage.getItem("impacts")) || [];
//         const lastImpact = updatedImpacts[updatedImpacts.length - 1];
//         if (lastImpact) lastImpact.status = "Completed";
//         localStorage.setItem("impacts", JSON.stringify(updatedImpacts));

//         const updatedDonations = JSON.parse(localStorage.getItem("donations")) || [];
//         const lastDonation = updatedDonations[updatedDonations.length - 1];
//         if (lastDonation) lastDonation.status = "Completed";
//         localStorage.setItem("donations", JSON.stringify(updatedDonations));

//         // Redirect to dashboard after payment success
//         navigate("/dashboard", {
//           state: { donorName, amount, purpose, paymentId: response.razorpay_payment_id },
//         });
//       },
//       prefill: {
//         name: donorName,
//         email: "test@example.com",
//       },
//       theme: {
//         color: "#008CBA",
//       },
//     };

//     // Open Razorpay payment window
//     const paymentObject = new window.Razorpay(options);
//     paymentObject.open();

//     // Handle failed payment
//     paymentObject.on("payment.failed", function (response) {
//       alert("❌ Payment Failed: " + response.error.description);
//       navigate("/donate");
//     });
//   }, [donorName, amount, purpose, navigate]);

//   return (
//     <div style={{ textAlign: "center", marginTop: "100px" }}>
//       <h2>Redirecting to Payment Gateway...</h2>
//       <p>Your donation record has been created. Please do not refresh this page.</p>
//     </div>
//   );
// };

// export default PaymentGateway;
import React, { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";

const PaymentGateway = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { donorName, amount, purpose } = location.state || {};

  useEffect(() => {
    if (!donorName || !amount || Number(amount) <= 0) {
      alert("Invalid amount or donor details. Please try again.");
      navigate("/donate");
      return;
    }

    // Convert amount safely to number
    const numericAmount = Number(amount);

    // Save donation immediately
    const newImpact = {
      donor: donorName,
      amount: numericAmount,
      project: purpose,
      status: "Ongoing",
      date: new Date().toLocaleString(),
    };

    const impacts = JSON.parse(localStorage.getItem("impacts")) || [];
    impacts.push(newImpact);
    localStorage.setItem("impacts", JSON.stringify(impacts));

    const donations = JSON.parse(localStorage.getItem("donations")) || [];
    donations.push({
      donorName,
      amount: numericAmount,
      purpose,
      status: "Processing",
      date: new Date().toLocaleString(),
    });
    localStorage.setItem("donations", JSON.stringify(donations));

    const options = {
      key: process.env.REACT_APP_RAZORPAY_KEY || "rzp_test_YourKeyHere",
      amount: numericAmount * 100, // Must be in paise
      currency: "INR",
      name: "NGOFMS Donation",
      description: `Donation for ${purpose}`,
      image: "/logo.png",
      handler: function (response) {
        alert("✅ Payment Successful!\nPayment ID: " + response.razorpay_payment_id);

        const updatedImpacts = JSON.parse(localStorage.getItem("impacts")) || [];
        if (updatedImpacts.length > 0) updatedImpacts[updatedImpacts.length - 1].status = "Completed";
        localStorage.setItem("impacts", JSON.stringify(updatedImpacts));

        const updatedDonations = JSON.parse(localStorage.getItem("donations")) || [];
        if (updatedDonations.length > 0) updatedDonations[updatedDonations.length - 1].status = "Completed";
        localStorage.setItem("donations", JSON.stringify(updatedDonations));

        navigate("/dashboard", {
          state: { donorName, amount: numericAmount, purpose, paymentId: response.razorpay_payment_id },
        });
      },
      prefill: {
        name: donorName,
        email: "test@example.com",
      },
      theme: { color: "#008CBA" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();

    rzp.on("payment.failed", (response) => {
      alert("❌ Payment Failed: " + response.error.description);
      navigate("/donate");
    });
  }, [donorName, amount, purpose, navigate]);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Redirecting to Payment Gateway...</h2>
      <p>Your donation record has been created. Please do not refresh.</p>
    </div>
  );
};

export default PaymentGateway;

