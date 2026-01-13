import axiosInstance from "../../services/axiosInstance";
import type { Deal, CreateDealRequest, UpdateDealRequest, AddNoteRequest } from "./dealTypes";

export const fetchDealsAPI = async (): Promise<Deal[]> => {
  const res = await axiosInstance.get("/deals");
  return res.data.data;
};

export const createDealAPI = async (request: CreateDealRequest): Promise<Deal> => {
  const res = await axiosInstance.post("/deals", request);
  return res.data.data;
};

export const getDealByIdAPI = async (id: string): Promise<Deal> => {
  const res = await axiosInstance.get(`/deals/${id}`);
  return res.data.data;
};

export const updateDealAPI = async (
  dealId: string,
  request: UpdateDealRequest
): Promise<Deal> => {
  console.log("request is coming to the patch update deal value put");
  const res = await axiosInstance.put(`/deals/${dealId}`, request);
  return res.data.data;
};

export const updateDealStageAPI = async (
  dealId: string,
  stage: string
): Promise<Deal> => {
  console.log("request is coming to the patch update deal stage");
  const res = await axiosInstance.patch(
    `/deals/${dealId}/stage`,
    { stage }
  );
  return res.data.data;
};

export const updateDealValueAPI = async (
  dealId: string,
  value: number
): Promise<Deal> => {
  console.log("request is coming to the patch update deal value");
  const res = await axiosInstance.patch(
    `/deals/${dealId}/value?value=${value}`
  );
  return res.data.data;
};

export const addNoteToDealAPI = async (
  dealId: string,
  request: AddNoteRequest
): Promise<Deal> => {
  const res = await axiosInstance.post(`/deals/${dealId}/notes`, request);
  return res.data.data;
};

export const deleteDealAPI = async (dealId: string): Promise<string> => {
  await axiosInstance.delete(`/deals/${dealId}`);
  return dealId;
};

