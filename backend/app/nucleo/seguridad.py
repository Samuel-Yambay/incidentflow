"""Hash de contraseñas (RNF03) y emisión de tokens JWT (RF02)."""

import uuid
from collections.abc import Callable
from dataclasses import dataclass
from datetime import datetime, timedelta
from functools import lru_cache

import bcrypt
import jwt

from app.nucleo.errores import TokenInvalidoError
from app.nucleo.tiempo import ahora_utc

# bcrypt solo procesa los primeros 72 bytes; claves más largas se rechazan en la validación
LIMITE_BYTES_BCRYPT = 72


class HasherClaves:
    """Genera y verifica hashes bcrypt. bcrypt incluye una sal aleatoria y un costo
    configurable (rondas), por eso dos hashes de la misma clave son distintos."""

    def __init__(self, rondas: int = 12) -> None:
        self.rondas = rondas

    def generar(self, clave: str) -> str:
        return bcrypt.hashpw(clave.encode("utf-8"), bcrypt.gensalt(self.rondas)).decode("ascii")

    def verificar(self, clave: str, hash_guardado: str) -> bool:
        try:
            return bcrypt.checkpw(clave.encode("utf-8"), hash_guardado.encode("ascii"))
        except ValueError:
            # Hash corrupto o clave fuera de límites: nunca autenticar
            return False

    def simular_verificacion(self, clave: str) -> None:
        """Gasta el mismo tiempo que una verificación real cuando el email no existe,
        para que el tiempo de respuesta no revele qué emails están registrados."""
        self.verificar(clave, _hash_ficticio(self.rondas))


@lru_cache(maxsize=4)
def _hash_ficticio(rondas: int) -> str:
    return bcrypt.hashpw(b"clave-ficticia", bcrypt.gensalt(rondas)).decode("ascii")


@dataclass(frozen=True)
class DatosToken:
    usuario_id: int
    rol: str
    jti: str
    expira_en: datetime


class GestorTokens:
    """Emite y valida JWT firmados con HS256. Cada token tiene un identificador único
    (jti) que permite revocarlo al cerrar sesión."""

    ALGORITMO = "HS256"

    def __init__(
        self, secreto: str, minutos: int, reloj: Callable[[], datetime] = ahora_utc
    ) -> None:
        self._secreto = secreto
        self._minutos = minutos
        self._reloj = reloj

    def emitir(self, usuario_id: int, rol: str) -> tuple[str, DatosToken]:
        ahora = self._reloj()
        datos = DatosToken(
            usuario_id=usuario_id,
            rol=rol,
            jti=uuid.uuid4().hex,
            expira_en=ahora + timedelta(minutes=self._minutos),
        )
        carga = {
            "sub": str(usuario_id),
            "rol": rol,
            "jti": datos.jti,
            "iat": int(ahora.timestamp()),
            "exp": int(datos.expira_en.timestamp()),
        }
        return jwt.encode(carga, self._secreto, algorithm=self.ALGORITMO), datos

    def decodificar(self, token: str) -> DatosToken:
        try:
            carga = jwt.decode(
                token,
                self._secreto,
                algorithms=[self.ALGORITMO],
                options={"require": ["exp", "sub", "jti"]},
            )
            return DatosToken(
                usuario_id=int(carga["sub"]),
                rol=str(carga.get("rol", "")),
                jti=str(carga["jti"]),
                expira_en=datetime.fromtimestamp(carga["exp"], tz=ahora_utc().tzinfo),
            )
        except jwt.ExpiredSignatureError as error:
            raise TokenInvalidoError("La sesión expiró, inicie sesión nuevamente") from error
        except (jwt.PyJWTError, ValueError) as error:
            raise TokenInvalidoError("Token inválido") from error
