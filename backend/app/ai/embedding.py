from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer


MODEL_NAME = "all-MiniLM-L6-v2"

model = SentenceTransformer(MODEL_NAME)

EMBEDDING_FOLDER = Path("app/uploads/embeddings")

EMBEDDING_FOLDER.mkdir(
    parents=True,
    exist_ok=True
)


class EmbeddingService:

    @staticmethod
    def generate_embedding(
        text: str
    ) -> np.ndarray:

        embedding = model.encode(
            text,
            convert_to_numpy=True
        )

        return embedding

    @staticmethod
    def save_embedding(
        embedding: np.ndarray,
        filename: str
    ) -> str:

        path = EMBEDDING_FOLDER / f"{filename}.npy"

        np.save(
            path,
            embedding
        )

        return str(path)

    @staticmethod
    def load_embedding(
        path: str
    ) -> np.ndarray:

        return np.load(path)

    @staticmethod
    def cosine_similarity(
        embedding1: np.ndarray,
        embedding2: np.ndarray
    ) -> float:

        similarity = (

            np.dot(
                embedding1,
                embedding2
            )

            /

            (

                np.linalg.norm(
                    embedding1
                )

                *

                np.linalg.norm(
                    embedding2
                )

            )

        )

        return float(similarity)