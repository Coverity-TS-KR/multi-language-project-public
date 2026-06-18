# Intentionally vulnerable Dockerfile (for security testing/demo only)
FROM ubuntu:14.04

ENV DEBIAN_FRONTEND=noninteractive

# Unpinned packages from an outdated base image
RUN apt-get update && apt-get install -y \
    openssh-server \
    telnet \
    curl \
    vim \
 && rm -rf /var/lib/apt/lists/*

# Hardcoded weak root password
RUN echo 'root:root' | chpasswd

# Expose SSH service directly
EXPOSE 22

# Runs as root user (default)
CMD ["/usr/sbin/sshd", "-D"]
