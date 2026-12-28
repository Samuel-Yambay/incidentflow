from datetime import datetime

from pydantic import BaseModel, ConfigDict


class EntradaHistorialSalida(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    campo: str
    valor_anterior: str | None
    valor_nuevo: str | None
    usuario_id: int
    usuario_nombre: str
    fecha: datetime
