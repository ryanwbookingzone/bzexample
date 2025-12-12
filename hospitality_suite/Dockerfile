FROM ubuntu:22.04

# Install dependencies (official Frappe requirements)
RUN apt-get update && apt-get install -y \
    python3 \
    python3-pip \
    python3-dev \
    python3-venv \
    git \
    curl \
    wget \
    mariadb-client \
    redis-tools \
    nodejs \
    npm \
    sudo \
    supervisor \
    cron \
    && rm -rf /var/lib/apt/lists/*

# Create frappe user (official way)
RUN useradd -m -s /bin/bash frappe && \
    echo "frappe ALL=(ALL) NOPASSWD: ALL" >> /etc/sudoers

# Install Frappe Bench (official method)
RUN pip3 install frappe-bench

# Set working directory
WORKDIR /workspace

# Copy application files
COPY . /workspace/

# Change ownership
RUN chown -R frappe:frappe /workspace

# Expose ports
EXPOSE 8000 9000

# Switch to frappe user
USER frappe

# Default command
CMD ["bash"]

