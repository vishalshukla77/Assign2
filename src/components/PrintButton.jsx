import React from "react";

export default function PrintButton() {
  return (
    <button className="print-button" onClick={() => window.print()}>
      🖨️ Print Invoice
    </button>
  );
}
