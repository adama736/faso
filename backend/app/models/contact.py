from datetime import datetime

from sqlalchemy import DateTime, Integer, String, Text, func
from sqlalchemy.orm import Mapped, mapped_column

from app.db.session import Base


class ContactRequest(Base):
    __tablename__ = "contact_requests"

    id: Mapped[int] = mapped_column(Integer, primary_key=True)
    full_name: Mapped[str] = mapped_column(String(120))
    organization: Mapped[str | None] = mapped_column(String(160))
    email: Mapped[str | None] = mapped_column(String(254))
    phone: Mapped[str | None] = mapped_column(String(40))
    request_type: Mapped[str] = mapped_column(String(60))
    preferred_at: Mapped[datetime | None] = mapped_column(DateTime)  # date et heure souhaitées (heure locale)
    message: Mapped[str] = mapped_column(Text)
    status: Mapped[str] = mapped_column(String(20), default="nouveau")
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), server_default=func.now())
