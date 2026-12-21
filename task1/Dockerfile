# Use lightweight Nginx web server
FROM nginx:alpine

# Set working directory
WORKDIR /usr/share/nginx/html

# Remove default Nginx website
RUN rm -rf ./*

# Copy shopping application files
COPY index.html .
COPY style.css .
COPY script.js .

# Expose application port
EXPOSE 80

# Start Nginx server
CMD ["nginx", "-g", "daemon off;"]

#build image
docker build -t rajshopping:latest .

