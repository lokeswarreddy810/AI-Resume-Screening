import json

from pydantic import ValidationError

from app.core.logger import logger

from app.exceptions.custom_exceptions import (
    AIServiceException
)

from app.modules.ai.schemas import (
    GeminiEvaluationResult
)


class GeminiResponseParser:

    @staticmethod
    def parse(
        response_text: str
    ) -> GeminiEvaluationResult:

        logger.info(
            "Parsing Gemini response..."
        )

        if not response_text:

            logger.error(
                "Gemini returned an empty response."
            )

            raise AIServiceException(
                "Gemini returned an empty response."
            )

        response_text = response_text.strip()

        if response_text.startswith("```json"):

            response_text = (
                response_text
                .replace("```json", "")
                .replace("```", "")
                .strip()
            )

        elif response_text.startswith("```"):

            response_text = (
                response_text
                .replace("```", "")
                .strip()
            )

        try:

            data = json.loads(
                response_text
            )

            logger.info(
                "Gemini JSON parsed successfully."
            )

        except json.JSONDecodeError as e:

            logger.exception(
                "Failed to parse Gemini JSON."
            )

            raise AIServiceException(
                f"Invalid JSON returned by Gemini.\n{str(e)}"
            )

        try:

            result = GeminiEvaluationResult.model_validate(
                data
            )

            logger.info(
                "Gemini response validated successfully."
            )

            return result

        except ValidationError as e:

            logger.exception(
                "Gemini response validation failed."
            )

            raise AIServiceException(
                f"Gemini response validation failed.\n{str(e)}"
            )

        except Exception as e:

            logger.exception(
                "Unexpected parser error."
            )

            raise AIServiceException(
                f"Parser Error: {str(e)}"
            )