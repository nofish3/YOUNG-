from app.db.models import AiGeneration
from app.repositories.core import Repository


class AiGenerationRepository(Repository):
    def create(self, payload: dict) -> AiGeneration:
        row = AiGeneration(**payload)
        self.db.add(row)
        self.db.commit()
        self.db.refresh(row)
        return row
