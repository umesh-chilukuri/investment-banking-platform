import { useState } from "react";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { updateDealValue } from "./dealSlice";
import ErrorAlert from "../../components/common/ErrorAlert";
import SuccessAlert from "../../components/common/SuccessAlert";

const DealValueEditor = ({ dealId }: { dealId: string }) => {
  const [value, setValue] = useState("");
  const dispatch = useAppDispatch();
  const { error, loading } = useAppSelector((state) => state.deals);
  const deal = useAppSelector((state) =>
    state.deals.selectedDeal?.id === dealId
      ? state.deals.selectedDeal
      : state.deals.deals.find(d => d.id === dealId)
  );
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const handleUpdate = () => {
    const numValue = Number(value);
    if (isNaN(numValue) || numValue < 0) {
      return;
    }

    dispatch(updateDealValue({ dealId, value: numValue }))
      .unwrap()
      .then(() => {
        setValue("");
        setSuccessMessage("Deal value updated successfully");
        setTimeout(() => setSuccessMessage(null), 3000);
      });
  };

  return (
    <div>
      {error && <ErrorAlert message={error} />}
      {successMessage && <SuccessAlert message={successMessage} />}

      {deal?.dealValue != null && (
        <p className="text-sm text-gray-600 mb-2">
          Current Value: ${deal.dealValue.toLocaleString()}
        </p>
      )}

      <div className="flex gap-2">
        <input
          type="number"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Enter new deal value"
          className="p-2 border rounded flex-1"
          min="0"
        />
        <button
          onClick={handleUpdate}
          disabled={!value || isNaN(Number(value)) || loading}
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700 disabled:bg-gray-400"
        >
          {loading ? "Updating..." : "Update Value"}
        </button>
      </div>
    </div>
  );
};

export default DealValueEditor;
