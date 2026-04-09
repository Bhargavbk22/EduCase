# 🚀 Deployment & Production Guide

## Project Status: ✅ READY FOR DEPLOYMENT

This guide covers deploying the School Management System to production.

---

## 📍 Current Project Structure

```
Edu Case India/
├── backend/ ..................... Node.js/Express API
│   └── Production Ready ✓
├── frontend/ .................... React + Vite App
│   └── (src files at root level - see restructuring below)
└── Supporting Files ............ Documentation
```

---

## ⚙️ IMPORTANT: Frontend File Organization

### Current State
Frontend source files are in the root `/src` directory. This works fine for development.

### Recommended Structure (Optional)
If you want to move frontend into its own folder:

```bash
# Move frontend files to frontend folder
cp -r src frontend/
cp -r public frontend/
cp package.json frontend/
cp vite.config.js frontend/
cp tailwind.config.js frontend/
cp postcss.config.js frontend/
cp .gitignore frontend/
```

**Note**: Either structure works. The current structure is valid and cleaner for a monorepo.

---

## 🔑 Pre-Deployment Checklist

### Backend Requirements
- [ ] MySQL instance created (local or cloud)
- [ ] Database schema imported
- [ ] `.env` file configured with correct credentials
- [ ] `npm install` completed
- [ ] `npm run dev` starts without errors
- [ ] API documentation accessible at `/api-docs`

### Frontend Requirements
- [ ] `.env` file configured with correct backend URL
- [ ] `npm install` completed
- [ ] `npm run dev` works without errors
- [ ] Can access http://localhost:5173
- [ ] Can successfully add schools
- [ ] Map displays correctly

### Database Requirements
- [ ] Database created: `edu_case_schools`
- [ ] `schools` table exists with correct schema
- [ ] Sample data inserted (optional)
- [ ] Indexes created for performance

---

## 🌐 Deployment Options

### Option 1: Render (Recommended for Both)

#### Deploy Backend on Render

1. **Push code to GitHub**
   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Create Render Account**: https://render.com

3. **Create Web Service**
   - Connect GitHub repository
   - Select `/backend` directory
   - Set environment:
     ```
     DB_HOST=your_mysql_host
     DB_USER=your_user
     DB_PASSWORD=your_password
     DB_NAME=edu_case_schools
     PORT=3000
     NODE_ENV=production
     FRONTEND_URL=https://your-frontend-url.com
     ```
   - Build command: `npm install`
   - Start command: `npm start`

4. **Connect MySQL**
   - Use PlanetScale or Railway for hosted MySQL
   - Update `DB_HOST` in environment variables

#### Deploy Frontend on Render

1. **Create another Web Service**
   - Select frontend directory
   - Set environment:
     ```
     VITE_API_BASE_URL=https://your-backend-api.render.com
     VITE_OPENCAGE_API_KEY=your_api_key
     ```
   - Build command: `npm install && npm run build`
   - Start command: `npm run preview`

---

### Option 2: Railway (Simple & Fast)

#### Backend Setup
1. Go to https://railway.app
2. Create new project
3. Connect GitHub repository
4. Select backend folder
5. Add MySQL plugin
6. Deploy

#### Frontend Setup
1. Create new project
2. Deploy from GitHub
3. Set environment variables
4. Done!

---

### Option 3: Vercel (Frontend) + Any Backend

#### Frontend on Vercel
1. Go to https://vercel.com
2. Import Git repository
3. Set environment variables
4. Deploy

#### Backend Separately
- Deploy on Render, Railway, or AWS

---

### Option 4: AWS (Enterprise)

#### RDS for Database
```bash
# Create RDS MySQL instance
# Get connection endpoint
# Update .env with RDS endpoint
```

#### EC2 for Backend
```bash
# SSH into EC2
# Install Node.js and MySQL client
# Clone repository
# npm install && npm run build
# Use PM2 for process management
```

#### CloudFront for Frontend
```bash
# Build React app: npm run build
# Upload dist/ to S3
# Configure CloudFront CDN
```

---

## 🛢️ Database Deployment

### PlanetScale (Easiest)

1. Sign up: https://planetscale.com
2. Create new database
3. Copy connection string
4. Update `DB_HOST` in backend `.env`

**Connection String Format:**
```
mysql://username:password@aws.connect.psdb.cloud/database_name
```

### Railway

1. Add MySQL plugin to project
2. Connection details auto-configured
3. Copy to backend `.env`

### AWS RDS

1. Create RDS instance (MySQL 8.0+)
2. Configure security groups
3. Update `.env`

---

## 🔐 Production Environment Variables

### Backend Production (.env)
```
DB_HOST=<production_mysql_host>
DB_PORT=3306
DB_USER=<secure_username>
DB_PASSWORD=<secure_password>
DB_NAME=edu_case_schools
PORT=3000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
API_URL=https://your-backend-api.com
```

### Frontend Production (.env)
```
VITE_API_BASE_URL=https://your-backend-api.com
VITE_OPENCAGE_API_KEY=<your_api_key>
```

---

## ⚡ Performance Optimization

### Backend
- ✓ Database indexes already configured
- Enable connection pooling (already done)
- Use caching for frequent queries
- Monitor API response times

### Frontend
- Run `npm run build` for production
- Use CDN for static files
- Enable gzip compression
- Lazy load components

### Database
- Regular backups
- Monitor query performance
- Archive old data

---

## 🔒 Security Checklist

Before going to production:

- [ ] Remove hardcoded secrets
- [ ] Use environment variables
- [ ] Enable HTTPS/SSL
- [ ] Set CORS properly
- [ ] Enable rate limiting
- [ ] Use strong database password
- [ ] Backup database regularly
- [ ] Monitor error logs
- [ ] Keep dependencies updated

---

## 📊 Monitoring & Maintenance

### Backend Monitoring
- Set up error logging (Sentry)
- Monitor API response times
- Track database performance
- Set up uptime monitoring

### Database Monitoring
- Regular backups
- Monitor disk usage
- Track query performance
- Set up alerts

### Frontend Monitoring
- Google Analytics
- Error tracking (Sentry)
- Performance monitoring
- User session tracking

---

## 🚀 Quick Deploy Commands

### Backend to Render
```bash
# Already connected via GitHub
# Just push to deploy
git add .
git commit -m "Update backend"
git push

# Render auto-deploys from GitHub
```

### Frontend to Vercel
```bash
# Already connected via GitHub
# Just push to deploy
git add .
git commit -m "Update frontend"
git push

# Vercel auto-deploys from GitHub
```

---

## 🐛 Post-Deployment Troubleshooting

### Backend Not Responding
1. Check Render/Railway logs
2. Verify database connection
3. Check environment variables
4. Review error logs

### Frontend Not Loading
1. Check build logs
2. Verify API base URL
3. Check browser console
4. Verify CORS settings

### Database Connection Failed
1. Verify connection string
2. Check firewall rules
3. Confirm credentials
4. Test connection locally first

---

## 📈 Scaling Considerations

### Horizontal Scaling
- Deploy multiple backend instances
- Use load balancer
- Ensure database can handle connections

### Vertical Scaling
- Increase server resources
- Upgrade database tier
- Optimize code

### Database Optimization
- Add more indexes
- Implement caching (Redis)
- Partition large tables

---

## 🔄 CI/CD Pipeline

### Automated Deployment
1. Push to GitHub
2. GitHub Actions runs tests
3. Auto-deploy to staging
4. Manual approval for production
5. Deploy to production

**Example GitHub Actions Workflow:**
```yaml
name: Deploy
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - run: npm install
      - run: npm run build
      - run: npm test
      - uses: superfly/flyctl-actions@master
```

---

## 💰 Cost Estimation

### Render
- Backend: $7-12/month
- Frontend: Free-$7/month
- Database: $15-50/month
- **Total**: ~$25-70/month

### Railway
- As-you-go pricing
- **Estimate**: $20-50/month

### Vercel + AWS
- Vercel (free-$50/month)
- AWS RDS: $20-200+/month
- **Total**: $40-300+/month

---

## 📚 Deployment Resources

- **Render Docs**: https://render.com/docs
- **Railway Docs**: https://docs.railway.app
- **Vercel Docs**: https://vercel.com/docs
- **AWS Docs**: https://docs.aws.amazon.com

---

## ✅ Deployment Checklist

### Before Deployment
- [ ] Code tested locally
- [ ] Environment variables configured
- [ ] Database ready
- [ ] Dependencies installed
- [ ] Build succeeds without errors
- [ ] Documentation complete

### During Deployment
- [ ] Monitor deployment logs
- [ ] Verify health checks
- [ ] Test API endpoints
- [ ] Test frontend functionality
- [ ] Check database connectivity

### After Deployment
- [ ] Smoke tests pass
- [ ] Monitor error logs
- [ ] Verify backups running
- [ ] Set up monitoring alerts
- [ ] Document deployment process

---

## 🎯 Suggested Production Stack

### Recommended Setup
- **Backend**: Render (Node.js/Express)
- **Frontend**: Vercel (React/Vite)
- **Database**: PlanetScale (MySQL)
- **CDN**: Cloudflare (free tier)
- **Logging**: Sentry (error tracking)
- **Monitoring**: Uptime Robot (free)

### Total Cost: ~$30-50/month

---

## 📞 Support

For deployment issues:
1. Check platform documentation
2. Review error logs
3. Test locally first
4. Try with smaller scale first

---

**Ready to deploy! 🚀**

*Last Updated: April 9, 2026*
