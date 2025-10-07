# Set the base image 
FROM node:18.16-alpine AS build
# Set the working directory
WORKDIR /app/sunnyrewards.common.store
# add `/app/sunnyrewards.common.store/node_modules/.bin` to $PATH
ENV PATH /app/sunnyrewards.common.store/node_modules/.bin:$PATH
# Copy package.json and package-lock.json
COPY sunnyrewards.common.store/package*.json ./
# COPY ["common.store/package*.json", "./"]
RUN npm install --force
COPY sunnyrewards.common.store .
CMD ["npm" , "start"]
RUN npm run build
WORKDIR /app/sunnyrewards.helios.app
ENV PATH /app/sunnyrewards.helios.app/node_modules/.bin:$PATH
COPY sunnyrewards.helios.app/package*.json ./
#COPY ["sunnyrewards/package*.json", "./"]
# Install dependencies
RUN npm install --force
#RUN npm install react-scripts@5.0.1 -g --silent
# Copy the source code
COPY sunnyrewards.helios.app .
# Build the app
CMD ["npm" , "start"]
RUN npm run build
# Create a new lightweight image for production
FROM nginx:alpine
COPY /nginx/conf/nginx.conf /etc/nginx/conf.d/default.conf
# Copy the build output from the previous stage
COPY --from=build /app/sunnyrewards.common.store/dist /usr/share/nginx/html/CommonStore
COPY --from=build /app/sunnyrewards.helios.app/dist /usr/share/nginx/html
# Expose the port the app will listen on
EXPOSE 80
EXPOSE 443
# Start the nginx server
CMD ["nginx", "-g", "daemon off;"]