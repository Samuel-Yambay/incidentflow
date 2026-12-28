"""Casos de uso de autenticación: registro (RF01), inicio y cierre de sesión (RF02)."""

from collections.abc import Callable
from dataclasses import dataclass

from app.modulos.usuarios.dominio import Rol, Usuario
from app.nucleo.errores import CredencialesInvalidasError, EmailDuplicadoError, TokenInvalidoError
from app.nucleo.registro import obtener_logger
from app.nucleo.seguridad import DatosToken

logger = obtener_logger("autenticacion")

MENSAJE_CREDENCIALES = "Email o contraseña incorrectos"


@dataclass(frozen=True)
class Sesion:
    token: str
    datos: DatosToken
    usuario: Usuario


class ServicioAutenticacion:
    """Recibe todas sus dependencias por el constructor (inyección de dependencias).
    Así las pruebas OO pueden reemplazarlas por objetos simulados (mocks)."""

    def __init__(
        self,
        repo_usuarios,
        repo_tokens,
        hasher,
        gestor_tokens,
        confirmar: Callable[[], None] = lambda: None,
    ) -> None:
        self._usuarios = repo_usuarios
        self._tokens = repo_tokens
        self._hasher = hasher
        self._gestor_tokens = gestor_tokens
        self._confirmar = confirmar

    def registrar(self, nombre: str, email: str, clave: str, rol: Rol = Rol.USUARIO) -> Usuario:
        email = Usuario.normalizar_email(email)
        if self._usuarios.obtener_por_email(email) is not None:
            raise EmailDuplicadoError("Ya existe un usuario registrado con ese email")
        usuario = Usuario(
            nombre=nombre.strip(), email=email, rol=rol, hash_clave=self._hasher.generar(clave)
        )
        self._usuarios.agregar(usuario)
        self._confirmar()
        logger.info(
            "Usuario registrado", extra={"evento": "usuario_registrado", "usuario_id": usuario.id}
        )
        return usuario

    def iniciar_sesion(self, email: str, clave: str) -> Sesion:
        usuario = self._usuarios.obtener_por_email(Usuario.normalizar_email(email))
        if usuario is None:
            self._hasher.simular_verificacion(clave)
            logger.warning("Inicio de sesión fallido", extra={"evento": "login_fallido"})
            raise CredencialesInvalidasError(MENSAJE_CREDENCIALES)
        if not self._hasher.verificar(clave, usuario.hash_clave):
            logger.warning(
                "Inicio de sesión fallido",
                extra={"evento": "login_fallido", "usuario_id": usuario.id},
            )
            raise CredencialesInvalidasError(MENSAJE_CREDENCIALES)
        token, datos = self._gestor_tokens.emitir(usuario.id, usuario.rol.value)
        logger.info("Inicio de sesión", extra={"evento": "login", "usuario_id": usuario.id})
        return Sesion(token=token, datos=datos, usuario=usuario)

    def autenticar_token(self, token: str) -> Usuario:
        datos = self._gestor_tokens.decodificar(token)
        if self._tokens.esta_revocado(datos.jti):
            raise TokenInvalidoError("La sesión fue cerrada, inicie sesión nuevamente")
        usuario = self._usuarios.obtener_por_id(datos.usuario_id)
        if usuario is None:
            raise TokenInvalidoError("El usuario del token ya no existe")
        return usuario

    def cerrar_sesion(self, token: str) -> None:
        datos = self._gestor_tokens.decodificar(token)
        self._tokens.revocar(datos.jti, datos.usuario_id, datos.expira_en)
        self._confirmar()
        logger.info("Cierre de sesión", extra={"evento": "logout", "usuario_id": datos.usuario_id})

    def asegurar_admin_inicial(self, email: str | None, clave: str | None, nombre: str) -> bool:
        """Crea el admin inicial si se configuró y aún no existe. Devuelve True si lo creó."""
        if not email or not clave:
            return False
        if self._usuarios.obtener_por_email(Usuario.normalizar_email(email)) is not None:
            return False
        self.registrar(nombre, email, clave, rol=Rol.ADMIN)
        return True
