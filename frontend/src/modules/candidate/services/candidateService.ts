import api from "../../../api/axios";
import { Candidate } from "../types/candidate";
import {
    SemanticSearchRequest,
    SemanticSearchResponse
} from "../types/semanticSearch";

export const getCandidates = async (): Promise<Candidate[]> => {

    const response = await api.get("/candidates");

    return response.data;

};

export const getCandidateById = async (

    id: number

): Promise<Candidate> => {

    const response = await api.get(`/candidates/${id}`);

    return response.data;

};

export const uploadResume = async (

    file: File

) => {

    const formData = new FormData();

    formData.append("file", file);

    const response = await api.post(

        "/candidates/upload",

        formData,

        {

            headers: {

                "Content-Type": "multipart/form-data"

            }

        }

    );

    return response.data;

};

export const updateCandidate = async (

    id: number,

    candidate: {

        full_name: string;

        email: string;

        phone: string;

        total_experience: number;

        education: string;

        skills: string;

    }

): Promise<Candidate> => {

    const response = await api.put(

        `/candidates/${id}`,

        candidate

    );

    return response.data;

};

export const deleteCandidate = async (

    id: number

) => {

    const response = await api.delete(

        `/candidates/${id}`

    );

    return response.data;

};

export const searchCandidates = async (

    keyword: string

): Promise<Candidate[]> => {

    const response = await api.get(

        "/candidates/search",

        {

            params: {

                keyword

            }

        }

    );

    return response.data;

};

export const searchBySkill = async (

    skill: string

): Promise<Candidate[]> => {

    const response = await api.get(

        "/candidates/search/skill",

        {

            params: {

                skill

            }

        }

    );

    return response.data;

};

export const searchByExperience = async (

    experience: number

): Promise<Candidate[]> => {

    const response = await api.get(

        "/candidates/search/experience",

        {

            params: {

                experience

            }

        }

    );

    return response.data;

};

export const semanticSearch = async (

    request: SemanticSearchRequest

): Promise<SemanticSearchResponse> => {

    const response = await api.post(

        "/candidates/semantic-search",

        request

    );

    return response.data;

};