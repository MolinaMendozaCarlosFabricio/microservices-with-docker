FROM node:18-alpine
RUN npm install -g http-server
WORKDIR /usr/src/app
COPY . .
EXPOSE 80
CMD ["http-server", "-p", "80", "-c-1"]