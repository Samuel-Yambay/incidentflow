# Imagen del backend de IncidentFlow. Multietapa: cada ambiente usa su etapa (target).
#   base  -> dependencias de ejecución y código (común a todas)
#   dev   -> + herramientas de prueba, Uvicorn con recarga (código montado como volumen)
#   test  -> + pruebas; ejecuta pytest y ruff
#   prod  -> usuario sin privilegios, sin herramientas de desarrollo
FROM python:3.14-slim AS base

ENV PYTHONDONTWRITEBYTECODE=1 \
    PYTHONUNBUFFERED=1 \
    PIP_NO_CACHE_DIR=1 \
    PIP_DISABLE_PIP_VERSION_CHECK=1

WORKDIR /app

# Primero solo requirements: Docker reutiliza esta capa mientras no cambien las dependencias
COPY requirements.txt .
RUN pip install -r requirements.txt

COPY alembic.ini docker-entrypoint.sh ./
COPY migraciones ./migraciones
COPY app ./app
RUN chmod +x docker-entrypoint.sh

EXPOSE 8000
# El healthcheck usa Python (la imagen slim no trae curl)
HEALTHCHECK --interval=10s --timeout=5s --start-period=20s --retries=5 \
    CMD python -c "import urllib.request,sys; sys.exit(0 if urllib.request.urlopen('http://127.0.0.1:8000/health', timeout=4).status == 200 else 1)"
ENTRYPOINT ["./docker-entrypoint.sh"]


FROM base AS dev
COPY requirements-dev.txt .
RUN pip install -r requirements-dev.txt
# watchfiles necesita sondeo para ver cambios en volúmenes montados desde Windows
ENV WATCHFILES_FORCE_POLLING=true
CMD ["uvicorn", "app.main:crear_app", "--factory", "--host", "0.0.0.0", "--port", "8000", "--reload"]


FROM base AS test
COPY requirements-dev.txt .
RUN pip install -r requirements-dev.txt
COPY pyproject.toml ./
COPY tests ./tests
# En pruebas no se migra al arrancar: las fixtures crean el esquema
ENTRYPOINT []
CMD ["pytest", "--requiere-bd", "--cov=app", "--cov-branch", "--cov-report=term", "--cov-report=html:reportes/cobertura_html", "--cov-report=xml:reportes/cobertura.xml", "--junitxml=reportes/junit.xml"]


FROM base AS prod
RUN useradd --create-home --uid 10001 incidentflow
USER incidentflow
# Un proceso por contenedor: las métricas viven en memoria y el admin inicial se crea una
# sola vez. Más réplicas exigen centralizar métricas y respetar max_connections de PostgreSQL
# (ver docs/rendimiento.md, "Crecer con más contenedores del backend").
CMD ["uvicorn", "app.main:crear_app", "--factory", "--host", "0.0.0.0", "--port", "8000", "--proxy-headers", "--forwarded-allow-ips", "*", "--no-server-header"]
