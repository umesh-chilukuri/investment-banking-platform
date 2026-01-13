import { useEffect } from "react";
import { useAppSelector, useAppDispatch } from "../../app/hooks";
import KanbanColumn from "./KanbanColumn";
import { DEAL_STAGES } from "./dealStages";
import { fetchDeals } from "./dealSlice";
import ErrorAlert from "../../components/common/ErrorAlert";
import Loader from "../../components/common/Loader";

const KanbanBoard = () => {
  const dispatch = useAppDispatch();
  const { deals, loading, error } = useAppSelector((state) => state.deals);

  useEffect(() => {
    dispatch(fetchDeals());
  }, [dispatch]);

  const getDealsByStage = (stage: string) =>
    deals.filter((d) => d.currentStage === stage);

  if (loading && deals.length === 0) {
    return <Loader />;
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold">Deal Pipeline</h2>
        <p className="text-gray-600">
          Total Deals: <span className="font-semibold">{deals.length}</span>
        </p>
      </div>

      {error && <ErrorAlert message={error} />}

      {deals.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">
            No deals available. Create a deal to get started.
          </p>
        </div>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {DEAL_STAGES.map((stage) => (
            <KanbanColumn
              key={stage}
              title={stage}
              deals={getDealsByStage(stage)}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
