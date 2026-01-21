#!/bin/bash

# Server Setup Script for DevHubInc
# Sets up Cloudflared tunnel and Nginx for React app

set -e  # Exit on any error

echo "🚀 Starting DevHubInc Server Setup..."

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

# Update system packages
print_status "Updating system packages..."
apt update && apt upgrade -y

# Install Nginx
print_status "Installing Nginx..."
apt install -y nginx

# Create web directory
print_status "Creating web directory..."
mkdir -p /var/www/devhub

# Create Nginx configuration
print_status "Configuring Nginx..."
cat > /etc/nginx/sites-available/devhub << 'EOF'
server {
    listen 80;
    server_name devhubinc.com www.devhubinc.com;

    root /var/www/devhub;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
EOF

# Enable the site
ln -sf /etc/nginx/sites-available/devhub /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test and restart Nginx
print_status "Starting Nginx..."
nginx -t
systemctl restart nginx
systemctl enable nginx

# Install Cloudflared
print_status "Installing Cloudflared..."
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
dpkg -i cloudflared.deb
rm cloudflared.deb

# Create Cloudflared configuration directory
mkdir -p /etc/cloudflared
mkdir -p /root/.cloudflared

# Create Cloudflared configuration
print_status "Configuring Cloudflared..."
cat > /etc/cloudflared/config.yml << 'EOF'
tunnel: ad88d03a-d2bb-490a-b576-aa8bdaed6b3a
credentials-file: /root/.cloudflared/ad88d03a-d2bb-490a-b576-aa8bdaed6b3a.json

ingress:
  - hostname: pm.devhubinc.com
    service: https://192.168.1.10:8006
  - hostname: devhubinc.com
    service: http://127.0.0.1:80
  - hostname: www.devhubinc.com
    service: http://127.0.0.1:80
  - service: http_status:404
EOF

# Create Cloudflared systemd service
print_status "Setting up Cloudflared service..."
cat > /etc/systemd/system/cloudflared.service << 'EOF'
[Unit]
Description=Cloudflare Tunnel
After=network-online.target

[Service]
Type=notify
User=root
ExecStart=/usr/local/bin/cloudflared --config /etc/cloudflared/config.yml tunnel run
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
EOF

# Enable and start Cloudflared
systemctl enable cloudflared
systemctl start cloudflared

# Show status of services
print_status "Checking service statuses..."
systemctl status cloudflared --no-pager -n 10
systemctl status nginx --no-pager -n 10

# Create placeholder index.html for React app
cat > /var/www/devhub/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DevHubInc - Coming Soon</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 50px; }
        .container { max-width: 600px; margin: 0 auto; }
    </style>
</head>
<body>
    <div class="container">
        <h1>DevHubInc</h1>
        <p>Website is under construction...</p>
        <p>Replace this placeholder with your React app build files.</p>
    </div>
</body>
</html>
EOF

print_status "✅ Server setup completed successfully!"
print_status "Services configured:"
print_status "- Nginx running on port 80"
print_status "- Cloudflared tunnel configured with ID: ad88d03a-d2bb-490a-b576-aa8bdaed6b3a"
print_status ""
print_status "Next steps:"
print_status "1. Upload your React app build files to /var/www/devhub/"
print_status "2. Update DNS records to point to your Cloudflare tunnel"
print_status "3. Verify everything is working by visiting https://devhubinc.com"