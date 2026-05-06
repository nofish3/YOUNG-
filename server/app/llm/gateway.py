from __future__ import annotations

import json
import time
from typing import Any

import httpx

from app.core.config import settings


class LLMGateway:
    async def generate(self, task_type: str, payload: dict[str, Any]) -> dict[str, Any]:
        start = time.perf_counter()
        try:
            if settings.llm_provider == "mock":
                output = self._mock_generate(task_type, payload)
            else:
                output = await self._remote_generate(task_type, payload)
            if not isinstance(output, dict):
                raise ValueError("LLM输出非JSON对象")
            return output
        except Exception:
            return self._fallback(task_type)
        finally:
            _ = int((time.perf_counter() - start) * 1000)

    async def _remote_generate(self, task_type: str, payload: dict[str, Any]) -> dict[str, Any]:
        body = {
            "model": settings.llm_model,
            "task_type": task_type,
            "input": payload,
            "temperature": 0.4,
        }
        headers = {"Authorization": f"Bearer {settings.llm_api_key}", "Content-Type": "application/json"}
        async with httpx.AsyncClient(timeout=settings.llm_timeout_seconds) as client:
            response = await client.post(settings.llm_base_url, headers=headers, json=body)
            response.raise_for_status()
            data = response.json()
        if isinstance(data, dict) and "output" in data and isinstance(data["output"], dict):
            return data["output"]
        if isinstance(data, dict):
            return data
        return json.loads(data)

    def _fallback(self, task_type: str) -> dict[str, Any]:
        if task_type == "medical_qa":
            return {
                "analysis": "当前服务繁忙，先给你基础建议：问题可能和作息、压力、饮食有关。",
                "suggestions": ["保持规律作息", "每天轻运动", "不适持续请及时就医"],
                "disclaimer": "仅供健康管理参考，不作为诊断依据。",
            }
        if task_type == "daily_report":
            return {
                "score": 82,
                "status_summary": "整体状态平稳，建议继续保持。",
                "diet": "清淡饮食，增加蔬果。",
                "sleep": "尽量在23:00前入睡。",
                "exercise": "安排20分钟轻运动。",
                "life": "注意补水与情绪放松。",
            }
        if task_type == "journal_insight":
            return {
                "mood_summary": "今天整体状态平稳。",
                "gratitude": "感谢自己认真记录和复盘。",
                "next_goal": "明天优先完成一件最重要的事。",
            }
        if task_type == "sleep_advice":
            return {
                "duration_hours": 7.5,
                "score": 78,
                "summary": "睡眠时长基本达标，建议保持规律作息。",
                "tips": ["睡前减少电子屏幕刺激", "晚间避免咖啡因", "固定起床时间"],
            }
        return {"message": "fallback response"}

    def _mock_generate(self, task_type: str, payload: dict[str, Any]) -> dict[str, Any]:
        if task_type == "medical_qa":
            return {
                "analysis": "根据你的描述，可能与作息不规律和压力有关。",
                "suggestions": ["固定睡眠时间", "白天适度运动", "减少晚间咖啡因"],
                "disclaimer": "仅供健康管理参考，如持续不适请及时就医。",
            }
        if task_type == "daily_report":
            return {
                "score": 86,
                "status_summary": "精力较好，建议继续保持规律节奏。",
                "diet": "清淡饮食，增加蔬果。",
                "sleep": "建议23:00前入睡。",
                "exercise": "轻运动20分钟。",
                "life": "注意补水与放松心情。",
            }
        if task_type == "journal_insight":
            return {
                "mood_summary": "今天整体状态平稳偏积极。",
                "gratitude": "感谢自己按计划完成了关键任务。",
                "next_goal": "明天优先完成最重要的一件事。",
            }
        if task_type == "sleep_advice":
            return {
                "duration_hours": 7.5,
                "score": 78,
                "summary": "你的睡眠时长基本达标，建议继续保持规律作息。",
                "tips": [
                    "夜间醒来 1 次，建议睡前避免咖啡因和大量饮水。",
                    "可尝试将入睡时间提前 15-30 分钟。",
                    "起床后尽量接触自然光。",
                ],
            }
        return {"message": "mock response", "task_type": task_type, "payload": payload}


llm_gateway = LLMGateway()
