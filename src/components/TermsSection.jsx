import React from "react";

export default function TermsSection() {
  return (
    <div className="terms-section">
      <div className="terms">
        <h4>Terms & Conditions:</h4>
        <ol>
          <li>E & O.E</li>
          <li>Goods once sold will not be taken back.</li>
          <li>Interest @ 18% p.a. will be charged if payment is late.</li>
          <li>All disputes are subject to 'Indore, M.P.' Jurisdiction only.</li>
          <li>Returns accepted only within 7 days with original packaging.</li>
        </ol>
      </div>
      <div className="signature-section">
        <h4>Receiver's Signature:</h4>
        <div style={{ height: "60px", borderBottom: "1px solid #ccc", marginBottom: "20px" }}></div>
      </div>
    </div>
  );
}
