from typing import Literal

from pydantic import BaseModel, Field


Difficulty = Literal["easy", "medium", "hard"]


class QuestionBase(BaseModel):
    question: str = Field(min_length=5, max_length=255)
    category: str = Field(min_length=2, max_length=50)
    difficulty: Difficulty = "medium"
    short_answer: str = Field(min_length=10)
    medium_answer: str = Field(min_length=20)
    deep_answer: str = Field(min_length=20)
    follow_up_questions: list[str] = Field(default_factory=list)
    keywords: list[str] = Field(default_factory=list)
    topic: str | None = None
    embedding_hint: str | None = None


class QuestionCreate(QuestionBase):
    pass


class QuestionUpdate(BaseModel):
    question: str | None = Field(default=None, min_length=5, max_length=255)
    category: str | None = Field(default=None, min_length=2, max_length=50)
    difficulty: Difficulty | None = None
    short_answer: str | None = Field(default=None, min_length=10)
    medium_answer: str | None = Field(default=None, min_length=20)
    deep_answer: str | None = Field(default=None, min_length=20)
    follow_up_questions: list[str] | None = None
    keywords: list[str] | None = None
    topic: str | None = None
    embedding_hint: str | None = None


class QuestionResponse(QuestionBase):
    id: int
    usage_count: int
    last_confidence: float | None = None

    model_config = {"from_attributes": True}


class AskRequest(BaseModel):
    query: str = Field(min_length=2, max_length=255)


class Suggestion(BaseModel):
    id: int
    question: str
    category: str
    confidence: float


class AskResponse(BaseModel):
    matched_question: str
    category: str
    confidence: float
    short_answer: str
    medium_answer: str
    deep_answer: str
    follow_up_questions: list[str]
    suggestions: list[Suggestion] = Field(default_factory=list)
