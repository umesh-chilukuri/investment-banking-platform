import type { Deal } from "./dealTypes";
import { useAppDispatch } from "../../app/hooks";
import { useNavigate } from "react-router-dom";
import { updateDealStage } from "./dealSlice";
import { DEAL_STAGES } from "./dealStages";

interface Props {
  title: string;
  deals: Deal[];
}

const KanbanColumn = ({ title, deals }: Props) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const handleMoveToStage = (dealId: string, targetStage: string) => {
    dispatch(updateDealStage({ dealId, stage: targetStage }));
  };

  return (
    <div className="bg-gray-50 rounded-lg p-4 w-72 flex-shrink-0">
      <div className="flex justify-between items-center mb-4">
        <h3 className="font-bold text-lg">{title}</h3>
        <span className="bg-gray-200 text-gray-700 text-xs px-2 py-1 rounded">
          {deals.length}
        </span>
      </div>

      <div className="space-y-3 max-h-[600px] overflow-y-auto">
        {deals.map((deal) => (
          <div
            key={deal.id}
            className="bg-white p-4 rounded-lg shadow-sm hover:shadow-md transition-shadow cursor-pointer border border-gray-200"
            onClick={() => navigate(`/deals/${deal.id}`)}
          >
            <p className="font-semibold text-gray-900 mb-1">{deal.clientName}</p>
            <p className="text-sm text-gray-600 mb-2">{deal.dealType}</p>
            <p className="text-xs text-gray-500 mb-3">{deal.sector}</p>

            <div className="flex gap-2 flex-wrap">
              {DEAL_STAGES.map((stage) => {
                if (stage === title) return null;
                return (
                  <button
                    key={stage}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleMoveToStage(deal.id, stage);
                    }}
                    className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded hover:bg-blue-100 transition-colors"
                  >
                    → {stage}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default KanbanColumn;
