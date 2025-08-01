import React from "react";
import PrintButton from "./PrintButton";
import Header from "./Header";
import InvoiceInfo from "./InvoiceInfo";
import BillingSection from "./BillingSection";
import ItemsTable from "./ItemsTable";
import SummarySection from "./SummarySection";
import TermsSection from "./TermsSection";
import CompanySignature from "./CompanySignature";

export default function Invoice() {
  return (
    <div>
      <PrintButton />
      <div className="invoice-container">
        <Header />
        <InvoiceInfo />
        <BillingSection />
        <ItemsTable />
        <SummarySection />
        <TermsSection />
        <div className="confirmation-text">
          I/We hereby confirm that I/we have received the goods as per the invoice.
        </div>
        <CompanySignature />
      </div>
    </div>
  );
}
