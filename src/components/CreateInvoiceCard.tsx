export default function CreateInvoiceCard() {
  return (
    <div className="bg-gradient-to-r from-purple-200 to-purple-100 p-6 rounded-xl text-center mb-6">
      <button className="w-16 h-16 rounded-full border-2 border-purple-500 flex items-center justify-center mx-auto mb-3 text-purple-500 text-3xl">
        +
      </button>
      <h2 className="text-xl font-semibold text-purple-600">
        Create New Invoice
      </h2>
      <p className="text-gray-500 text-sm">
        Start by creating and sending new invoice
      </p>
      <p className="text-purple-400 text-sm mt-2">
        Or Upload an existing invoice and set payment reminder
      </p>
    </div>
  );
}
