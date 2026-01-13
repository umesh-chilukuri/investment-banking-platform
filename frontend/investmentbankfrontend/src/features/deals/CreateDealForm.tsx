import { useState } from "react";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import { createDeal, fetchDeals } from "./dealSlice";
import type { CreateDealRequest } from "./dealTypes";
import ErrorAlert from "../../components/common/ErrorAlert";
import SuccessAlert from "../../components/common/SuccessAlert";

const CreateDealForm = () => {
  const dispatch = useAppDispatch();
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<CreateDealRequest>();

  const { error, loading } = useAppSelector((state) => state.deals);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const onSubmit = (data: CreateDealRequest) => {
    dispatch(createDeal(data))
      .unwrap()
      .then(() => {
        reset();
        setSuccessMessage("Deal created successfully!");
        setTimeout(() => setSuccessMessage(null), 3000);
        // Refresh the deals list to ensure consistency
        dispatch(fetchDeals());
      })
      .catch((err) => {
        // Error is already handled by the slice
        console.error("Failed to create deal:", err);
      });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 bg-white shadow-lg rounded-lg mb-6"
    >
      <h3 className="text-2xl font-bold mb-4">Create New Deal</h3>

      {error && <ErrorAlert message={error} />}
      {successMessage && <SuccessAlert message={successMessage} />}

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Client Name *
          </label>
          <input
            {...register("clientName", { 
              required: "Client name is required",
              minLength: {
                value: 2,
                message: "Client name must be at least 2 characters"
              }
            })}
            placeholder="Enter client name"
            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.clientName ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.clientName && (
            <p className="text-red-500 text-sm mt-1">{errors.clientName.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Deal Type *
          </label>
          <select
            {...register("dealType", { required: "Deal type is required" })}
            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.dealType ? "border-red-500" : "border-gray-300"
            }`}
          >
            <option value="">Select deal type</option>
            <option value="M&A">M&A</option>
            <option value="Equity Financing">Equity Financing</option>
            <option value="Debt Offering">Debt Offering</option>
            <option value="IPO">IPO</option>
            <option value="Other">Other</option>
          </select>
          {errors.dealType && (
            <p className="text-red-500 text-sm mt-1">{errors.dealType.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Sector *
          </label>
          <input
            {...register("sector", { 
              required: "Sector is required",
              minLength: {
                value: 2,
                message: "Sector must be at least 2 characters"
              }
            })}
            placeholder="Enter sector (e.g., Technology, Finance)"
            className={`w-full p-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
              errors.sector ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.sector && (
            <p className="text-red-500 text-sm mt-1">{errors.sector.message}</p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Summary
          </label>
          <textarea
            {...register("summary")}
            placeholder="Enter deal summary (optional)"
            rows={4}
            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed font-medium transition-colors"
        >
          {loading ? "Creating..." : "Create Deal"}
        </button>
      </div>
    </form>
  );
};

export default CreateDealForm;
