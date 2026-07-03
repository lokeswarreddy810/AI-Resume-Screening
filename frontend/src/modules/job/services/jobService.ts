import api from "../../../services/api";

import {
    Job,
    CreateJobRequest,
    UpdateJobRequest
} from "../types/job";

export async function getJobs(): Promise<Job[]> {

    const response = await api.get<Job[]>("/jobs");

    return response.data;

}

export async function getJob(id: number): Promise<Job> {

    const response = await api.get<Job>(
        `/jobs/${id}`
    );

    return response.data;

}

export async function createJob(
    data: CreateJobRequest
): Promise<Job> {

    const response = await api.post<Job>(
        "/jobs",
        data
    );

    return response.data;

}

export async function updateJob(
    id: number,
    data: UpdateJobRequest
): Promise<Job> {

    const response = await api.put<Job>(
        `/jobs/${id}`,
        data
    );

    return response.data;

}

export async function deleteJob(
    id: number
): Promise<void> {

    await api.delete(
        `/jobs/${id}`
    );

}