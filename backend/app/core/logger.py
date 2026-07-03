import logging
import os

LOG_FOLDER = "logs"

os.makedirs(
    LOG_FOLDER,
    exist_ok=True
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s | %(levelname)s | %(name)s | %(message)s",
    handlers=[
        logging.FileHandler(
            f"{LOG_FOLDER}/application.log",
            encoding="utf-8"
        ),
        logging.StreamHandler()
    ]
)

logger = logging.getLogger("AIResumeScreening")