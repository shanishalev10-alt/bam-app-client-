import { useCallback } from "react";
import api from "../api/api";
import { BamRequestInfo, FilterOptions } from "../models/types";

const url = "http://localhost:3001";

const useRequests = () => {
  const createRequest = async (requestData: BamRequestInfo) => {
    try {
      const response = await api.post(url, requestData);
      return { data: response.data };
    } catch (error: any) {
      return { error };
    }
    // getMyRequests()//should this be here?
  };

  const getMyRequests = useCallback(async (filterOptions: FilterOptions) => {
    try {
      const response = await api.get(`${url}/requests/myRequests`, filterOptions);
      const requests = response.data.map((request: any) => {
        const date = new Date(request.date)
        const dateString = `${date.getDay()}/${date.getMonth()}/${date.getFullYear()}`
        return { date: dateString, type: request.type, details: request.details || "", id: request._id };
      });
      return { requests };
    } catch (error: any) {
      return { error };
    }
  },[]);

  const getAllRequests = async (filterOptions: FilterOptions) => {
    try {
      const response = await api.get(`${url}`, filterOptions);
      return { data: response.data };
    } catch (error: any) {
      return { error };
    }
  };

  const replyToRequests = async (requestId: string, answer: { approved: boolean; refusalReason: string }) => {
    try {
      const response = await api.patch(`${url}/reply/${requestId}`);
      return { data: response.data };
    } catch (error: any) {
      return { error };
    }
  };

  return { createRequest, getMyRequests, getAllRequests, replyToRequests };
};

export default useRequests;
