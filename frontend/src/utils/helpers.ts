export function formatDate(date: string) {

    return new Date(date).toLocaleDateString();

}

export function formatPercentage(score: number) {

    return `${score}%`;

}