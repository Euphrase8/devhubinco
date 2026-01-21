#!/bin/bash

# React App Deployment Script for DevHubInc
# This script builds and deploys the React app to the production server

set -e  # Exit on any error

echo "🚀 Starting DevHubInc React App Deployment..."

# Configuration
SERVER_IP="192.168.1.12"
SERVER_USER="root"
REMOTE_PATH="/var/www/devhub"
LOCAL_BUILD_DIR="./dist"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Function to print colored output
print_status() {
    echo -e "${GREEN}[INFO]${NC} $1"
}

print_warning() {
    echo -e "${YELLOW}[WARNING]${NC} $1"
}

print_error() {
    echo -e "${RED}[ERROR]${NC} $1"
}

# Check if we're in the right directory
if [[ ! -f "package.json" ]]; then
    print_error "package.json not found. Please run this script from the project root directory."
    exit 1
fi

# Build the React app
print_status "Building React application..."
npm run build

# Check if build was successful
if [[ ! -d "$LOCAL_BUILD_DIR" ]]; then
    print_error "Build failed or dist directory not found!"
    exit 1
fi

print_status "Build completed successfully!"

# Deploy to server
print_status "Deploying to server $SERVER_IP..."

# Create remote directory if it doesn't exist
ssh $SERVER_USER@$SERVER_IP "mkdir -p $REMOTE_PATH"

# Sync files to server
rsync -avz --delete $LOCAL_BUILD_DIR/ $SERVER_USER@$SERVER_IP:$REMOTE_PATH/

# Set proper permissions
ssh $SERVER_USER@$SERVER_IP "chown -R www-data:www-data $REMOTE_PATH && chmod -R 755 $REMOTE_PATH"

# Restart Nginx
print_status "Restarting Nginx service..."
ssh $SERVER_USER@$SERVER_IP "nginx -t && systemctl restart nginx"

# Verify deployment
print_status "Verifying deployment..."
DEPLOYMENT_STATUS=$(ssh $SERVER_USER@$SERVER_IP "systemctl is-active nginx")

if [[ "$DEPLOYMENT_STATUS" == "active" ]]; then
    print_status "✅ Deployment successful! Application is live at https://devhubinc.com"
else
    print_error "❌ Deployment failed! Nginx service is not active."
    exit 1
fi

echo ""
print_status "Deployment completed successfully!"
print_status "Your React app is now available at:"
print_status "- https://devhubinc.com"
print_status "- https://www.devhubinc.com"