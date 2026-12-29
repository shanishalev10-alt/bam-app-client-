import React, { useCallback, useContext, useState, type ReactNode } from "react";
import api from "../api/api";
import type { BamRequestInfo, FilterOptions, IRequest } from "../models/types";
import { useLocation } from "react-router-dom";

const url = process.env["REACT_APP_SERVER_PATH"];

const RequestContext = React.createContext<{
  //this is important, do not delete it
  requests: IRequest[];
  docCount: number;
  createRequest: (requestData: BamRequestInfo) => Promise<any>;
  getMyRequests: (filterOptions: FilterOptions) => Promise<any>;
  getAllRequests: (filterOptions: FilterOptions) => Promise<any>;
  replyToRequest: (requestId: string, answer: { approved: boolean; refusalReason?: string }) => Promise<any>;
  getRequest: (requestId: string) => Promise<any>;
  getExtraRequests: () => void;
  isLoading: boolean;
}>({
  requests: [],
  docCount: 0,
  createRequest: async (requestData: BamRequestInfo) => {},
  getMyRequests: async (filterOptions: FilterOptions) => {},
  getAllRequests: async (filterOptions: FilterOptions) => {},
  replyToRequest: async (requestId: string, answer: { approved: boolean; refusalReason?: string }) => {},
  getRequest: async (requestId: string) => {},
  getExtraRequests: () => {},
  isLoading: false
});

export const RequestContextProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [requests, setRequests] = useState<IRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [filters, setFilters] = useState<FilterOptions>({
    sortBy: "desc",
    status: "פתוח",
    limit: 20,
    skip: 0
  });
  const [docNumber, setDocNumber] = useState<number>(0);
  const location = useLocation();

  const refreshRequests = () => {
    if (location.pathname === "/myRequests") {
      getMyRequests(filters);
    } else {
      getAllRequests(filters);
    }
  };

  const getExtraRequests = () => {
    if (location.pathname === "/myRequests") {
      getMyRequests({ ...filters, skip: filters.skip || 0 + 1 }, true);
    } else {
      getAllRequests({ ...filters, skip: filters.skip || 0 + 1 }, true);
    }
    setFilters((prev: FilterOptions) => {
      return { ...prev, skip: (prev.skip || 0) + 1 };
    });
  };

  const createRequest = async (requestData: BamRequestInfo) => {
    try {
      setIsLoading(true);
      await api.post(`${url}/requests`, requestData);
      setIsLoading(false);
      refreshRequests();
      return;
    } catch (error: any) {
      setIsLoading(false);
      return { error };
    }
  };

  const getMyRequests = useCallback(async (filterOptions: FilterOptions, isAdd?: boolean) => {
    try {
      setIsLoading(true);
      setFilters(filterOptions);
      // console.log(filterOptions);
      const params = new URLSearchParams(filterOptions);
      console.log(params.toString())
      const filterString = new URLSearchParams(filterOptions).toString();
      // console.log(filterString);
      const response = await api.get(`${url}/requests/myRequests?${filterString}`);
      console.log(response.data);
      const requests = response.data.requests
        ? response.data.requests.map((request: any) => {
            const date = new Date(request.date);
            const dateString = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
            return {
              date: dateString,
              type: request.type,
              details: request.details || "",
              id: request._id,
              status: request.status,
              approved: request.approved,
              refusalReason: request.refusalReason
            };
          })
        : [];
      // console.log(requests);
      if (isAdd) {
        setRequests((prev) => {
          return [...prev, ...requests];
        });
      } else {
        setRequests(requests);
      }
      setDocNumber(response.data.docCount);
      setIsLoading(false);
      return;
    } catch (error: any) {
      console.log(error);
      setIsLoading(false);
      return { error };
    }
  }, []);

  const getAllRequests = useCallback(async (filterOptions: FilterOptions, isAdd?: boolean) => {
    try {
      // console.log(filterOptions);
      setIsLoading(true);
      setFilters(filterOptions);
      //deal with sort skip limit
      const filterString = new URLSearchParams(filterOptions).toString();
      // console.log(filterString);
      const response = await api.get(`${url}/requests?${filterString}`);
      if (filterOptions.status === "סגור") {
      }

      const requests = response.data.requests
        ? response.data.requests.map((request: any) => {
            const date = new Date(request.date);
            const dateString = `${date.getDate()}/${date.getMonth() + 1}/${date.getFullYear()}`;
            return {
              date: dateString,
              type: request.type,
              id: request._id,
              owner: request.owner,
              status: request.status,
              approved: request.approved
            };
          })
        : [];

      // console.log(requests);
      if (isAdd) {
        setRequests((prev) => {
          return [...prev, ...requests];
        });
      } else {
        setRequests(requests);
      }
      setDocNumber(response.data.docCount);
      setIsLoading(false);
      return;
    } catch (error: any) {
      setIsLoading(false);
      return { error };
    }
  }, []);

  const replyToRequest = async (requestId: string, answer: { approved: boolean; refusalReason?: string }) => {
    try {
      console.log(answer);
      const response = await api.patch(`${url}/requests/reply/${requestId}`, answer);
      refreshRequests();
      console.log(response);
      return { response };
    } catch (error: any) {
      return { error };
    }
  };

  const getRequest = useCallback(async (requestId: string) => {
    try {
      const response = await api.get(`${url}/requests/${requestId}`);
      return { request: response.data };
    } catch (error) {
      return { error };
    }
  }, []);

  return (
    <RequestContext.Provider
      value={{
        requests,
        docCount: docNumber,
        createRequest,
        getMyRequests,
        getAllRequests,
        replyToRequest,
        getRequest,
        getExtraRequests,
        isLoading
      }}
    >
      {children}
    </RequestContext.Provider>
  );
};

export default RequestContext;
