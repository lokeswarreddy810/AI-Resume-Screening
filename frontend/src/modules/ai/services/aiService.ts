import api from "../../../api/axios";
import {
    EvaluationRequest,
    EvaluationHistory,
    EvaluationDetails
} from "../types/evaluation";


export const evaluateResume = async (
    request: EvaluationRequest
) => {

    const response = await api.post(
        "/ai/evaluate",
        request
    );

    return response.data;

};


export const getEvaluations = async (): Promise<EvaluationHistory[]> => {

    const response = await api.get(
        "/ai/evaluations"
    );

    return response.data;

};


export const getEvaluation = async (
    id: number
): Promise<EvaluationDetails> => {

    const response = await api.get(
        `/ai/evaluations/${id}`
    );

    return response.data;

};