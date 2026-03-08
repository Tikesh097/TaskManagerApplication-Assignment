import { exportToExcel } from "../utils/exportExcel";

function ExportButton({ tasks }) {

  return (
    <button
      onClick={() => exportToExcel(tasks)}
      className="bg-green-500 text-white px-4 py-2 rounded"
    >
      Export to Excel
    </button>
  );
}

export default ExportButton;