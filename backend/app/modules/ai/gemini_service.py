from google import genai

from app.core.config import settings
from app.core.logger import logger
from app.exceptions.custom_exceptions import AIServiceException


class GeminiService:

    def __init__(self):

        self.client = genai.Client(
            api_key=settings.GEMINI_API_KEY
        )

        self.model = "gemini-2.5-flash"

    def generate(
        self,
        prompt: str
    ) -> str:

        logger.info(
            "Calling Gemini API..."
        )

        try:

            response = self.client.models.generate_content(
                model=self.model,
                contents=prompt
            )

            if response is None:

                logger.error(
                    "Gemini returned None."
                )

                raise AIServiceException(
                    "No response received from Gemini."
                )

            if not hasattr(response, "text"):

                logger.error(
                    "Gemini response has no text attribute."
                )

                raise AIServiceException(
                    "Invalid response received from Gemini."
                )

            if not response.text:

                logger.error(
                    "Gemini returned an empty response."
                )

                raise AIServiceException(
                    "Gemini returned an empty response."
                )

            logger.info(
                "Gemini API returned a successful response."
            )

            return response.text.strip()

        except AIServiceException:

            raise

        except Exception as e:

            logger.exception(
                "Gemini API failed."
            )

            raise AIServiceException(
                f"Gemini API Error: {str(e)}"
            )