# Static portfolio served by nginx.
# Build:  docker build -t portfolio .
# Run:    docker run -d -p 8080:80 --name portfolio --restart unless-stopped portfolio
FROM nginx:stable-alpine

# Everything in the folder except what .dockerignore leaves out
# (new images, a photo, etc. are picked up automatically)
COPY . /usr/share/nginx/html/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
