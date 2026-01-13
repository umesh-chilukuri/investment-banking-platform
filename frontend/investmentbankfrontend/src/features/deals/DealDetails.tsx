import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import {
  fetchDealById,
  updateDeal,
  deleteDeal,
  addNoteToDeal,
  updateDealStage
} from "./dealSlice";
import ErrorAlert from "../../components/common/ErrorAlert";
import SuccessAlert from "../../components/common/SuccessAlert";
import Loader from "../../components/common/Loader";
import DealValueEditor from "./DealValueEditor";
import type { UpdateDealRequest } from "./dealTypes";
import { DEAL_STAGES } from "./dealStages";

const DealDetails = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const deal = useAppSelector((state) => state.deals.selectedDeal);
  const { loading, error } = useAppSelector((state) => state.deals);
  const userRole = useAppSelector((state) => state.auth.role);
  const [isEditing, setIsEditing] = useState(false);
  const [noteText, setNoteText] = useState("");
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { register, handleSubmit, reset } = useForm<UpdateDealRequest>({
    defaultValues: {
      clientName: deal?.clientName,
      dealType: deal?.dealType,
      sector: deal?.sector,
      summary: deal?.summary,
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(fetchDealById(id))
        .unwrap()
        .catch((err) => {
          console.error("Failed to fetch deal:", err);
        });
    }
  }, [id, dispatch]);

  useEffect(() => {
    if (deal) {
      reset({
        clientName: deal.clientName,
        dealType: deal.dealType,
        sector: deal.sector,
        summary: deal.summary,
      });
    }
  }, [deal, reset]);

  const handleUpdate = (data: UpdateDealRequest) => {
    if (id) {
      dispatch(updateDeal({ dealId: id, request: data }))
        .unwrap()
        .then(() => {
          setIsEditing(false);
          setSuccessMessage("Deal updated successfully");
          setTimeout(() => setSuccessMessage(null), 3000);
        });
    }
  };

  const handleDelete = () => {
    if (id && window.confirm("Are you sure you want to delete this deal?")) {
      dispatch(deleteDeal(id))
        .unwrap()
        .then(() => {
          navigate("/dashboard");
        });
    }
  };

  const handleAddNote = () => {
    if (id && noteText.trim()) {
      dispatch(addNoteToDeal({ dealId: id, request: { note: noteText } }))
        .unwrap()
        .then(() => {
          setNoteText("");
          setSuccessMessage("Note added successfully");
          setTimeout(() => setSuccessMessage(null), 3000);
        });
    }
  };

  const handleStageChange = (newStage: string) => {
    if (id) {
      dispatch(updateDealStage({ dealId: id, stage: newStage }))
        .unwrap()
        .then(() => {
          setSuccessMessage("Stage updated successfully");
          setTimeout(() => setSuccessMessage(null), 3000);
        });
    }
  };

  if (loading && !deal) {
    return <Loader />;
  }

  if (!deal) {
    return (
      <div className="p-6">
        <ErrorAlert message="Deal not found" />
        <button
          onClick={() => navigate("/dashboard")}
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-4">
        <button
          onClick={() => navigate("/dashboard")}
          className="text-blue-600 hover:underline mb-4"
        >
          ← Back to Dashboard
        </button>
      </div>

      {error && <ErrorAlert message={error} />}
      {successMessage && <SuccessAlert message={successMessage} />}

      <div className="bg-white shadow rounded-lg p-6 mb-6">
        <div className="flex justify-between items-start mb-4">
          <h2 className="text-3xl font-bold">{deal.clientName}</h2>
          {userRole === "ADMIN" && (
            <button
              onClick={handleDelete}
              className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700"
            >
              Delete Deal
            </button>
          )}
        </div>

        {isEditing ? (
          <form onSubmit={handleSubmit(handleUpdate)} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Client Name
              </label>
              <input
                {...register("clientName", { required: true })}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Deal Type
              </label>
              <input
                {...register("dealType", { required: true })}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Sector
              </label>
              <input
                {...register("sector", { required: true })}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Summary
              </label>
              <textarea
                {...register("summary")}
                rows={4}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="flex gap-2">
              <button
                type="submit"
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Save
              </button>
              <button
                type="button"
                onClick={() => setIsEditing(false)}
                className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Deal Type</p>
                <p className="font-semibold">{deal.dealType}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Sector</p>
                <p className="font-semibold">{deal.sector}</p>
              </div>
            </div>

            <div>
              <p className="text-sm text-gray-500 mb-1">Current Stage</p>
              <select
                value={deal.currentStage}
                onChange={(e) => handleStageChange(e.target.value)}
                className="p-2 border rounded bg-white"
              >
                {DEAL_STAGES.map((stage) => (
                  <option key={stage} value={stage}>
                    {stage}
                  </option>
                ))}
              </select>
            </div>

            {userRole === "ADMIN" && deal.dealValue != null && (
              <div>
                <p className="text-sm text-gray-500">Deal Value</p>
                <p className="font-semibold text-lg">
                  ${deal.dealValue.toLocaleString()}
                </p>
              </div>
            )}

            <div>
              <p className="text-sm text-gray-500 mb-1">Summary</p>
              <p className="text-gray-700">{deal.summary || "No summary provided"}</p>
            </div>

            <button
              onClick={() => setIsEditing(true)}
              className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
              Edit Deal
            </button>
          </div>
        )}
      </div>

      {/* Deal Value Editor (Admin Only) */}
      {userRole === "ADMIN" && (
        <div className="bg-white shadow rounded-lg p-6 mb-6">
          <h3 className="text-xl font-bold mb-4">Deal Value (Admin Only)</h3>
          <DealValueEditor dealId={deal.id} />
        </div>
      )}

      {/* Notes Section */}
      <div className="bg-white shadow rounded-lg p-6">
        <h3 className="text-xl font-bold mb-4">Notes</h3>

        <div className="mb-4">
          <textarea
            value={noteText}
            onChange={(e) => setNoteText(e.target.value)}
            placeholder="Add a note..."
            rows={3}
            className="w-full p-2 border rounded mb-2"
          />
          <button
            onClick={handleAddNote}
            disabled={!noteText.trim() || loading}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 disabled:bg-gray-400"
          >
            Add Note
          </button>
        </div>

        <div className="space-y-3">
          {deal.notes && deal.notes.length > 0 ? (
            deal.notes.map((note, index) => (
              <div
                key={index}
                className="border-l-4 border-blue-500 pl-4 py-2 bg-gray-50 rounded"
              >
                <p className="text-gray-700">{note.note}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {note.username || note.userId || "Unknown"} •{" "}
                  {new Date(note.timestamp).toLocaleString()}
                </p>
              </div>
            ))
          ) : (
            <p className="text-gray-500 italic">No notes yet</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DealDetails;
