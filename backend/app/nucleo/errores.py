"""Jerarquía de excepciones de dominio.

Las reglas de negocio lanzan estas excepciones sin saber nada de HTTP. Cada familia
define su código HTTP y el manejador global (manejadores.py) las convierte en respuestas.
"""


class ErrorDominio(Exception):
    codigo_http = 400
    codigo = "error_dominio"

    def __init__(self, mensaje: str) -> None:
        super().__init__(mensaje)
        self.mensaje = mensaje


# 422: datos que violan una regla de validación
class ErrorValidacion(ErrorDominio):
    codigo_http = 422
    codigo = "validacion"


class TituloInvalidoError(ErrorValidacion):
    codigo = "titulo_invalido"


class DescripcionInvalidaError(ErrorValidacion):
    codigo = "descripcion_invalida"


class PrioridadInvalidaError(ErrorValidacion):
    codigo = "prioridad_invalida"


class EstadoInvalidoError(ErrorValidacion):
    codigo = "estado_invalido"


class FechaResolucionInvalidaError(ErrorValidacion):
    codigo = "fecha_resolucion_invalida"


# 404: el recurso no existe
class ErrorNoEncontrado(ErrorDominio):
    codigo_http = 404
    codigo = "no_encontrado"


class IncidenciaNoEncontradaError(ErrorNoEncontrado):
    codigo = "incidencia_no_encontrada"


class UsuarioNoEncontradoError(ErrorNoEncontrado):
    codigo = "usuario_no_encontrado"


# 409: la operación choca con el estado actual
class ErrorConflicto(ErrorDominio):
    codigo_http = 409
    codigo = "conflicto"


class IncidenciaCerradaError(ErrorConflicto):
    codigo = "incidencia_cerrada"


class TransicionInvalidaError(ErrorConflicto):
    codigo = "transicion_invalida"


class EmailDuplicadoError(ErrorConflicto):
    codigo = "email_duplicado"


# 403: autenticado pero sin permiso
class PermisoDenegadoError(ErrorDominio):
    codigo_http = 403
    codigo = "permiso_denegado"


# 401: no autenticado
class ErrorAutenticacion(ErrorDominio):
    codigo_http = 401
    codigo = "no_autenticado"


class CredencialesInvalidasError(ErrorAutenticacion):
    codigo = "credenciales_invalidas"


class TokenInvalidoError(ErrorAutenticacion):
    codigo = "token_invalido"
