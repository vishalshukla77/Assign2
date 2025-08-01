import React from "react";

export default function ItemsTable() {
  return (
    <table className="items-table">
      <thead>
        <tr>
          <th>S.N.</th>
          <th>DESCRIPTION OF GOODS</th>
          <th>SIZE</th>
          <th>HSN/SAC</th>
          <th>QTY.</th>
          <th>UNIT</th>
          <th>PRICE</th>
          <th>AMOUNT(₹)</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>1</td>
          <td className="description">Chikankari Embroidered Salwar Suit (Pink)</td>
          <td>S, M, L, XL</td>
          <td>6204</td>
          <td>24.00</td>
          <td>PCS</td>
          <td>1899.00</td>
          <td className="amount">45576.00</td>
        </tr>
        <tr>
          <td>2</td>
          <td className="description">Anarkali Style Cotton Suit (Blue)</td>
          <td>M, L, XL</td>
          <td>6204</td>
          <td>12.00</td>
          <td>PCS</td>
          <td>1499.00</td>
          <td className="amount">17988.00</td>
        </tr>
        <tr>
          <td>3</td>
          <td className="description">Designer Palazzo Suit (Mint Green)</td>
          <td>S, M, L</td>
          <td>6204</td>
          <td>18.00</td>
          <td>PCS</td>
          <td>2199.00</td>
          <td className="amount">39582.00</td>
        </tr>
        <tr>
          <td>4</td>
          <td className="description">Heavy Work Patiala Suit (Maroon)</td>
          <td>M, L, XL</td>
          <td>6204</td>
          <td>6.00</td>
          <td>PCS</td>
          <td>2399.00</td>
          <td className="amount">14394.00</td>
        </tr>
        <tr>
          <td>5</td>
          <td className="description">Printed Cotton Daily Wear Suit (Yellow)</td>
          <td>XS, S, M, L, XL</td>
          <td>6204</td>
          <td>30.00</td>
          <td>PCS</td>
          <td>999.00</td>
          <td className="amount">29970.00</td>
        </tr>
        <tr className="total-row">
          <td colSpan="4" style={{ textAlign: "right", fontWeight: "bold" }}>Total</td>
          <td style={{ fontWeight: "bold" }}>90.00</td>
          <td style={{ fontWeight: "bold" }}>PCS</td>
          <td></td>
          <td className="amount" style={{ fontWeight: "bold" }}>147510.00</td>
        </tr>
      </tbody>
    </table>
  );
}
