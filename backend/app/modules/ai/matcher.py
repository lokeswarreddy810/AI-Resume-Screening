from app.modules.ai.prompt_builder import (
    PromptBuilder
)

from app.modules.ai.gemini_service import (
    GeminiService
)

from app.modules.ai.parser import (
    GeminiResponseParser
)


class ResumeMatcher:

    @staticmethod
    def evaluate(
        candidate,
        job
    ):

        prompt = PromptBuilder.build(
            candidate,
            job
        )

        gemini = GeminiService()

        raw_response = gemini.generate(
            prompt
        )

        result = GeminiResponseParser.parse(
            raw_response
        )

        return result