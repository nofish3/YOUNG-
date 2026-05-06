from app.llm.gateway import llm_gateway
from app.repositories.ai_generation_repository import AiGenerationRepository
from sqlalchemy.orm import Session


class MedicalService:
    async def ask(self, db: Session, user_id: int, question: str) -> dict:
        output = await llm_gateway.generate("medical_qa", {"question": question})
        AiGenerationRepository(db).create(
            {
                "user_id": user_id,
                "task_type": "medical_qa",
                "model": "gateway",
                "payload": {"question": question},
                "output": output,
                "latency_ms": 0,
                "status": "ok",
            }
        )
        return output


medical_service = MedicalService()
