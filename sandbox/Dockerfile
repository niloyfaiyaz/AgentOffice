# Minimal image for executing agent-generated code. Runs with --network none,
# read-only root, a non-root user and CPU/memory/pid limits (see app/tools/sandbox.py).
# Pinned by digest (multi-arch index) so a re-tagged upstream image cannot change the sandbox.
FROM python:3.13-slim@sha256:168d3a5d10f2152f8e8d77b6843ac82c22a846cfefeef7afdf9aa630404e82a7
RUN pip install --no-cache-dir pytest==8.3.3 && useradd -u 10001 -m runner
USER runner
WORKDIR /workspace
