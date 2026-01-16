# Deployment Guide

This guide covers deploying the RTSP Livestream Overlay Manager to production.

## Deployment Options

### Option 1: Traditional VPS/Server

#### Backend Deployment

1. **Install Dependencies**
   ```bash
   cd "RSTP Backend"
   pip install -r requirements.txt
   ```

2. **Set Environment Variables**
   ```bash
   export MONGO_URI=mongodb://your-mongodb-uri
   export FLASK_ENV=production
   ```

3. **Use Production WSGI Server**
   ```bash
   pip install gunicorn
   gunicorn -w 4 -b 0.0.0.0:5000 app:app
   ```

4. **Set up Process Manager (PM2 or systemd)**
   ```bash
   # Using PM2
   pm2 start gunicorn --name rtsp-backend -- -w 4 -b 0.0.0.0:5000 app:app
   ```

#### Frontend Deployment

1. **Build Production Bundle**
   ```bash
   cd RSTP
   npm run build
   ```

2. **Serve with Nginx**
   ```nginx
   server {
       listen 80;
       server_name your-domain.com;
       
       root /path/to/RSTP/build;
       index index.html;
       
       location / {
           try_files $uri $uri/ /index.html;
       }
       
       location /api {
           proxy_pass http://localhost:5000;
           proxy_set_header Host $host;
           proxy_set_header X-Real-IP $remote_addr;
       }
   }
   ```

### Option 2: Docker Deployment

#### Create Dockerfile for Backend

```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY "RSTP Backend/requirements.txt" .
RUN pip install --no-cache-dir -r requirements.txt

COPY "RSTP Backend/" .

EXPOSE 5000

CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

#### Create Dockerfile for Frontend

```dockerfile
FROM node:16-alpine as build

WORKDIR /app

COPY RSTP/package*.json ./
RUN npm install

COPY RSTP/ .
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/build /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

#### Docker Compose

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:6
    ports:
      - "27017:27017"
    volumes:
      - mongodb_data:/data/db

  backend:
    build:
      context: .
      dockerfile: Dockerfile.backend
    ports:
      - "5000:5000"
    environment:
      - MONGO_URI=mongodb://mongodb:27017/
    depends_on:
      - mongodb

  frontend:
    build:
      context: .
      dockerfile: Dockerfile.frontend
    ports:
      - "80:80"
    depends_on:
      - backend

volumes:
  mongodb_data:
```

### Option 3: Cloud Platforms

#### Heroku

**Backend:**
```bash
cd "RSTP Backend"
heroku create rtsp-backend
heroku addons:create mongolab:sandbox
git push heroku main
```

**Frontend:**
```bash
cd RSTP
heroku create rtsp-frontend
npm run build
git push heroku main
```

#### Vercel/Netlify (Frontend)

1. Connect your GitHub repository
2. Set build command: `cd RSTP && npm run build`
3. Set output directory: `RSTP/build`
4. Add environment variable: `REACT_APP_API_URL=your-backend-url`

#### Railway/Render (Backend)

1. Connect your GitHub repository
2. Set start command: `gunicorn -w 4 -b 0.0.0.0:$PORT app:app`
3. Add MongoDB connection string as environment variable

## Environment Variables

### Backend
- `MONGO_URI` - MongoDB connection string
- `FLASK_ENV` - Set to `production` for production
- `PORT` - Server port (default: 5000)

### Frontend
- `REACT_APP_API_URL` - Backend API URL

## Security Considerations

1. **CORS Configuration**: Update CORS settings in `app.py` for production
2. **Environment Variables**: Never commit `.env` files
3. **MongoDB Security**: Use authentication and SSL for MongoDB
4. **HTTPS**: Use SSL/TLS certificates for production
5. **Rate Limiting**: Consider adding rate limiting to API endpoints

## Performance Optimization

1. **Frontend**: Production build is optimized automatically
2. **Backend**: Use Gunicorn with multiple workers
3. **Database**: Add indexes for frequently queried fields
4. **Caching**: Consider Redis for overlay caching
5. **CDN**: Use CDN for static assets

## Monitoring

- Set up logging for both frontend and backend
- Monitor API response times
- Track MongoDB connection health
- Set up error tracking (Sentry, etc.)
