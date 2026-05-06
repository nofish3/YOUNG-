from __future__ import annotations

from typing import Generic, TypeVar

from pydantic import BaseModel

T = TypeVar("T")


class ApiResponse(BaseModel, Generic[T]):
    code: int
    message: str
    data: T | None = None
    request_id: str = "-"

    @classmethod
    def success(cls, data: T | None = None, message: str = "成功") -> "ApiResponse[T]":
        return cls(code=0, message=message, data=data)


def error_response(message: str, code: int = 1, request_id: str = "-") -> ApiResponse[None]:
    return ApiResponse(code=code, message=message, data=None, request_id=request_id)
