import React from "react";

export default function SummarySection() {
  return (
    <div className="summary-section">
      <div className="invoice-summary">
        <div className="summary-header">Invoice Summary</div>
        <div className="summary-content">
          <div className="summary-row"><span>Less : Discount @ 10%</span><span>14751.00</span></div>
          <div className="summary-row"><span>Add : SGST @ 6.000%</span><span>7965.54</span></div>
          <div className="summary-row"><span>Add : CGST @ 6.000%</span><span>7965.54</span></div>
          <div className="summary-row"><span>Less : Rounded Off</span><span>0.08</span></div>
          <div className="summary-row total"><span>Grand Total</span><span>₹ 148690.00</span></div>
          <div className="amount-words-integrated">
            <strong>Rupees One Lakh Forty Eight Thousand Six Hundred Ninety Only</strong>
          </div>
        </div>
      </div>

      <div className="tax-summary">
        <div className="summary-header">Tax Summary</div>
        <div className="summary-content">
          <div className="summary-row">
            <span>Tax Rate</span><span>Taxable</span><span>CGST</span><span>SGST</span><span>Total Tax</span>
          </div>
          <div className="summary-row">
            <span>12%</span><span>132759.00</span><span>7965.54</span><span>7965.54</span><span>15931.08</span>
          </div>

          <div className="bank-qr-integrated">
            <div className="bank-details-integrated">
              <h4>🏦 Bank Details</h4>
              <p><strong>Name: MAHAKALI ETHNIC COLLECTION</strong></p>
              <p>A/C: 1234567890123456</p>
              <p>IFSC: SBIN0012345</p>
              <p>Bank: State Bank of India</p>
              <p>Branch: M.G. Road, Indore</p>
            </div>

            <div className="qr-section-integrated">
              <div className="qr-placeholder-integrated">
                ⬛⬜⬛⬜⬛<br/>⬜⬛⬜⬛⬜<br/>⬛⬜⬛⬜⬛<br/>⬜⬛⬜⬛⬜<br/>⬛⬜⬛⬜⬛
              </div>
              <p>📱 Scan to pay via UPI<br />mahakali.ethnic@upi</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
