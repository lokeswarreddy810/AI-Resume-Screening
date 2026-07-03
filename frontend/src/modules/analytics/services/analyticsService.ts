import api from "../../../api/axios";

import { DashboardResponse } from "../types/dashboard";
import { AnalyticsResponse } from "../types/analytics";

export async function getDashboard(): Promise<DashboardResponse> {

    const response = await api.get<DashboardResponse>(
        "/analytics/dashboard"
    );

    return response.data;

}

export async function getAnalytics(): Promise<AnalyticsResponse> {

    const response = await api.get<AnalyticsResponse>(
        "/analytics/dashboard"
    );

    return response.data;

}