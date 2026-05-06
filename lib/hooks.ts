import useSWR from "swr";
import { apiClient } from "./api";

/**
 * Standard fetcher function utilizing our native fetch client.
 * Maps seamlessly with SWR.
 */
const fetcher = async (url: string) => {
  return await apiClient(url);
};

/**
 * Example Hook: Fetches the dashboard general statistics.
 * Usage:
 * const { data, error, isLoading } = useDashboardStats();
 */
export function useDashboardStats() {
  const { data, error, isLoading, mutate } = useSWR("/dashboard/stats", fetcher);

  return {
    stats: data,
    isLoading,
    isError: error,
    mutate,
  };
}

/**
 * Example Hook: Fetches the list of users with caching and revalidation.
 */
export function useUsers(page: number = 1, search: string = "") {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const { data, error, isLoading, mutate } = useSWR<any>(
    `/users?page=${page}&search=${encodeURIComponent(search)}`, 
    fetcher
  );

  return {
    users: data?.users || [],
    pagination: data?.pagination || null,
    isLoading,
    isError: error,
    mutate,
  };
}
