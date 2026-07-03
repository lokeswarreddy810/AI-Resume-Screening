from app.ai.embedding import EmbeddingService

text = """
Python
FastAPI
React
AWS
Docker
"""

embedding = EmbeddingService.generate_embedding(text)

print(type(embedding))

print(embedding.shape)

print(embedding[:10])