  # Stage 1: Build
  FROM node:18-alpine as build
  WORKDIR /app
  # Copy package files first for better layer caching
  COPY package*.json ./
  # COPY yarn.lock ./
  # Install dependencies
  RUN npm install --frozen-lockfile
  # Copy all source files
  COPY . .
  # Build the application
  RUN npm run build
  # Stage 2: Production
  FROM nginx:1.23-alpine
  # Remove default nginx config
  RUN rm -rf /etc/nginx/conf.d/default.conf
  # Create log directory and set permissions
  RUN mkdir -p /var/log/nginx && \
      ln -sf /dev/stdout /var/log/nginx/access.log && \
      ln -sf /dev/stderr /var/log/nginx/error.log
  # Copy built assets from builder stage
  COPY --from=build /app/build /usr/share/nginx/html
  COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf
  # Expose port 80
  EXPOSE 80
  # Start nginx
  CMD ["nginx", "-g", "daemon off;"]
