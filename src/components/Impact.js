import React, { useState, useEffect } from "react";

const Impact = () => {
  const [impacts, setImpacts] = useState([]);

  useEffect(() => {
    const savedImpacts = JSON.parse(localStorage.getItem("impacts")) || [];
    setImpacts(savedImpacts);
  }, []);

  useEffect(() => {
    localStorage.setItem("impacts", JSON.stringify(impacts));
  }, [impacts]);

  return (
    <div className="impact-page">
      <h2>Impact Tracker</h2>
      <table>
        <thead>
          <tr>
            <th>Project</th>
            <th>Donor</th>
            <th>Amount</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {impacts.map((imp, index) => (
            <tr key={index}>
              <td>{imp.project}</td>
              <td>{imp.donor}</td>
              <td>₹{imp.amount}</td>
              <td>{imp.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Impact;
