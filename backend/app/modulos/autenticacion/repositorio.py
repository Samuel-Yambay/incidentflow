"""Acceso a datos de tokens revocados."""

from datetime import datetime

from sqlalchemy.orm import Session

from app.modulos.autenticacion.modelos import TokenRevocadoModelo


class RepositorioTokensRevocados:
    def __init__(self, sesion: Session) -> None:
        self._sesion = sesion

    def revocar(self, jti: str, usuario_id: int, expira_en: datetime) -> None:
        if self._sesion.get(TokenRevocadoModelo, jti) is None:  # idempotente
            self._sesion.add(
                TokenRevocadoModelo(jti=jti, usuario_id=usuario_id, expira_en=expira_en)
            )
            self._sesion.flush()

    def esta_revocado(self, jti: str) -> bool:
        return self._sesion.get(TokenRevocadoModelo, jti) is not None
