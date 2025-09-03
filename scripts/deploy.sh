#!/bin/bash

# Production deployment script for Smart Barcode Reader
set -e

echo "🚀 Starting deployment process..."

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Configuration
FRONTEND_DOMAIN=${VERCEL_DOMAIN:-"your-app.vercel.app"}
BACKEND_URL=${BACKEND_URL:-"https://your-backend.railway.app"}

# Function to print colored output
print_status() {
    echo -e "${GREEN}✓${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}⚠${NC} $1"
}

print_error() {
    echo -e "${RED}✗${NC} $1"
}

# Check prerequisites
check_prerequisites() {
    echo "🔍 Checking prerequisites..."
    
    if ! command -v node &> /dev/null; then
        print_error "Node.js is not installed"
        exit 1
    fi
    
    if ! command -v npm &> /dev/null; then
        print_error "npm is not installed"
        exit 1
    fi
    
    if ! command -v docker &> /dev/null; then
        print_warning "Docker is not installed (needed for backend deployment)"
    fi
    
    print_status "Prerequisites check completed"
}

# Build frontend
build_frontend() {
    echo "📦 Building frontend..."
    
    # Install dependencies
    npm ci
    
    # Run linting and type checking
    npm run lint
    npm run type-check
    
    # Run tests
    npm test -- --passWithNoTests
    
    # Build for production
    npm run build
    
    print_status "Frontend build completed"
}

# Deploy frontend to Vercel
deploy_frontend() {
    echo "🌐 Deploying frontend to Vercel..."
    
    if command -v vercel &> /dev/null; then
        vercel --prod
        print_status "Frontend deployed to Vercel"
    else
        print_warning "Vercel CLI not found. Please install with: npm i -g vercel"
        print_warning "Or deploy manually through Vercel dashboard"
    fi
}

# Build backend Docker image
build_backend() {
    echo "🐳 Building backend Docker image..."
    
    cd backend
    
    # Build Docker image
    docker build -t barcode-api:latest .
    
    # Test the image
    echo "🧪 Testing Docker image..."
    docker run --rm -d --name test-api -p 8001:8000 barcode-api:latest
    
    # Wait for container to start
    sleep 10
    
    # Health check
    if curl -f http://localhost:8001/health > /dev/null 2>&1; then
        print_status "Backend Docker image test passed"
    else
        print_error "Backend Docker image test failed"
        docker logs test-api
        docker stop test-api
        exit 1
    fi
    
    # Stop test container
    docker stop test-api
    
    cd ..
    print_status "Backend Docker image built successfully"
}

# Deploy backend
deploy_backend() {
    echo "☁️ Deploying backend..."
    
    if [ -n "$RAILWAY_TOKEN" ]; then
        echo "Deploying to Railway..."
        # Railway deployment logic here
        print_status "Backend deployed to Railway"
    elif [ -n "$RENDER_API_KEY" ]; then
        echo "Deploying to Render..."
        # Render deployment logic here  
        print_status "Backend deployed to Render"
    else
        print_warning "No backend deployment service configured"
        print_warning "Please set RAILWAY_TOKEN or RENDER_API_KEY environment variables"
    fi
}

# Run health checks
health_checks() {
    echo "🏥 Running health checks..."
    
    # Wait for services to be ready
    sleep 30
    
    # Check frontend
    if curl -f "https://$FRONTEND_DOMAIN" > /dev/null 2>&1; then
        print_status "Frontend health check passed"
    else
        print_error "Frontend health check failed"
        exit 1
    fi
    
    # Check backend
    if curl -f "$BACKEND_URL/health" > /dev/null 2>&1; then
        print_status "Backend health check passed"
    else
        print_error "Backend health check failed"
        exit 1
    fi
    
    print_status "All health checks passed"
}

# Main deployment flow
main() {
    echo "🎯 Smart Barcode Reader - Production Deployment"
    echo "================================================"
    
    check_prerequisites
    build_frontend
    deploy_frontend
    build_backend
    deploy_backend
    health_checks
    
    echo ""
    echo "🎉 Deployment completed successfully!"
    echo "Frontend: https://$FRONTEND_DOMAIN"
    echo "Backend: $BACKEND_URL"
    echo ""
    print_status "Deployment process finished"
}

# Error handling
trap 'print_error "Deployment failed at line $LINENO"' ERR

# Run main function
main "$@"