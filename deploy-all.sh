#!/bin/bash

# ONE-COMMAND DEPLOYMENT
# Execute this from your local machine to deploy everything

echo "🚀 DEVHUBINC ONE-COMMAND DEPLOYMENT"
echo "==================================="

# Configuration
SERVER="root@192.168.1.12"
PASSWORD="Adventist@145"

echo "1. Uploading complete setup script..."
scp scripts/complete-setup.sh $SERVER:/tmp/setup.sh

echo "2. Making script executable..."
ssh $SERVER "chmod +x /tmp/setup.sh"

echo "3. Running complete setup (this will take 2-3 minutes)..."
ssh $SERVER "/tmp/setup.sh"

echo "4. Cleaning up..."
ssh $SERVER "rm /tmp/setup.sh"

echo ""
echo "✅ DEPLOYMENT COMPLETE!"
echo ""
echo "Next steps:"
echo "- Update DNS records in Cloudflare dashboard"
echo "- Deploy your React app using: ./scripts/deploy.sh"
echo "- Verify setup with: ./scripts/verify-setup.sh"