import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { fetchDeals } from "./dealSlice";
import { useAppDispatch, useAppSelector } from "../../app/hooks";
import Loader from "../../components/common/Loader";
import ErrorAlert from "../../components/common/ErrorAlert";

const DealList = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { deals, loading, error } = useAppSelector((state) => state.deals);

  useEffect(() => {
    dispatch(fetchDeals());
  }, [dispatch]);//eslint forces us to keep the dependency as dispatch,we will have same reference of dispatch,so fetch details works only one time


  if (loading && deals.length === 0) {
    return <Loader />;
  }

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6">All Deals</h2>

      {error && <ErrorAlert message={error} />}

      {deals.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <p className="text-gray-500 text-lg">No deals found</p>
        </div>
      ) : (
        <div className="bg-white shadow rounded-lg overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Client
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Type
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Sector
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Stage
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {deals.map((deal) => (
                <tr
                  key={deal.id}
                  className="cursor-pointer hover:bg-gray-50 transition-colors"
                  onClick={() => navigate(`/deals/${deal.id}`)}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {deal.clientName}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{deal.dealType}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-500">{deal.sector}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800">
                      {deal.currentStage}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default DealList;


/* 

useAppDispatch returns a stable reference to the Redux store’s dispatch function. 
Even though the component re-renders and the hook runs again, the reference does not change.
 Since useEffect depends 
on that reference and React compares dependencies by reference equality, the effect does not run again.

*/