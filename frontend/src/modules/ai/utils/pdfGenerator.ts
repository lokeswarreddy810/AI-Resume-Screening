import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

import {
    EvaluationDetails,
    InterviewQuestion
} from "../types/evaluation";

export function downloadEvaluationPDF(
    evaluation: EvaluationDetails
): void {

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.setTextColor(25, 118, 210);
    doc.text("AI Resume Screening Report", 14, 20);

    doc.setDrawColor(220);
    doc.line(14, 24, 196, 24);

    autoTable(doc, {
        startY: 30,
        theme: "grid",
        head: [["Field", "Value"]],
        body: [
            ["Candidate", evaluation.candidate],
            ["Job", evaluation.job],
            ["Match Score", `${evaluation.match_score}%`],
            ["Recommendation", evaluation.recommendation],
            [
                "Generated On",
                new Date(
                    evaluation.created_at
                ).toLocaleString()
            ]
        ]
    });

    const finalY =
        (doc as any).lastAutoTable?.finalY ?? 60;

    let y = finalY + 10;

    doc.setFontSize(15);
    doc.text("Strengths", 14, y);

    doc.setFontSize(11);
    doc.text(
        evaluation.strengths || "N/A",
        14,
        y + 8,
        {
            maxWidth: 180
        }
    );

    y += 30;

    doc.setFontSize(15);
    doc.text("Weaknesses", 14, y);

    doc.setFontSize(11);
    doc.text(
        evaluation.weaknesses || "N/A",
        14,
        y + 8,
        {
            maxWidth: 180
        }
    );

    y += 30;

    doc.setFontSize(15);
    doc.text("Missing Skills", 14, y);

    doc.setFontSize(11);
    doc.text(
        evaluation.missing_skills || "None",
        14,
        y + 8,
        {
            maxWidth: 180
        }
    );

    y += 30;

    doc.setFontSize(15);
    doc.text("AI Summary", 14, y);

    doc.setFontSize(11);
    doc.text(
        evaluation.summary || "",
        14,
        y + 8,
        {
            maxWidth: 180
        }
    );

    y += 40;

    doc.setFontSize(15);
    doc.text("Interview Questions", 14, y);

    autoTable(doc, {

        startY: y + 5,

        head: [["Type", "Question"]],

        body: evaluation.interview_questions.map(

            (q: InterviewQuestion) => [

                q.type,

                q.question

            ]

        )

    });

    doc.save(
        `${evaluation.candidate}_Evaluation_Report.pdf`
    );

}