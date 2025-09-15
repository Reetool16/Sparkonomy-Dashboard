import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import CreateInvoiceCard from "./components/CreateInvoiceCard";
import TimePeriodSelector from "./components/TimePeriodSelector";
import EarningsOverview from "./components/EarningOverview";
import IncomeTrend from "./components/IncomeTrend";
import InvoiceList from "./components/InvoiceList";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex">
      {/* Sidebar (always visible) */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 p-4 md:p-8">
        {/* Header */}
        <Header />

        {/* Create Invoice */}
        <CreateInvoiceCard />

        {/* Time Period Selector */}
        <TimePeriodSelector />

        {/* Earnings Overview */}
        <EarningsOverview />

        {/* Income Trend */}
        <IncomeTrend />

        {/* Invoice List */}
        <InvoiceList />

        {/* Footer */}
        <Footer />
      </main>
    </div>
  );
}
