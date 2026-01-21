#!/bin/bash

# COMPLETE DevHubInc Server Setup Script
# RUN THIS DIRECTLY ON YOUR SERVER: ssh root@192.168.1.12
# Then: wget https://raw.githubusercontent.com/your-repo/main/setup-complete.sh && chmod +x setup-complete.sh && ./setup-complete.sh

set -e  # Exit on any error

echo "🚀 STARTING COMPLETE DEVHUBINC SETUP"
echo "====================================="
date

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
BLUE='\033[0;34m'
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

print_section() {
    echo -e "${BLUE}[SECTION]${NC} $1"
}

# Configuration
TUNNEL_ID="ad88d03a-d2bb-490a-b576-aa8bdaed6b3a"
PROXMOX_IP="192.168.1.10"
WEB_ROOT="/var/www/devhub"

print_section "1. SYSTEM UPDATE AND PACKAGE INSTALLATION"

# Update system
print_status "Updating system packages..."
apt update && apt upgrade -y

# Install required packages
print_status "Installing required packages..."
apt install -y \
    nginx \
    curl \
    rsync \
    dnsutils \
    net-tools \
    systemd

print_section "2. NGINX CONFIGURATION"

# Stop nginx temporarily during setup
systemctl stop nginx

# Create web directory
print_status "Creating web directory structure..."
mkdir -p $WEB_ROOT
mkdir -p /etc/nginx/sites-available
mkdir -p /etc/nginx/sites-enabled

# Create Nginx configuration
print_status "Creating Nginx configuration..."
cat > /etc/nginx/sites-available/devhub << EOF
server {
    listen 80;
    server_name devhubinc.com www.devhubinc.com;

    root $WEB_ROOT;
    index index.html index.htm;

    location / {
        try_files \$uri \$uri/ /index.html;
    }

    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header Referrer-Policy "strict-origin-when-cross-origin" always;
    
    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        add_header Vary "Accept-Encoding";
    }

    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/x-javascript application/xml+rss application/json;
}
EOF

# Enable the site and remove defaults
print_status "Enabling site configuration..."
ln -sf /etc/nginx/sites-available/devhub /etc/nginx/sites-enabled/
rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
print_status "Testing Nginx configuration..."
nginx -t

print_section "3. CLOUDFLARED INSTALLATION"

# Download and install cloudflared
print_status "Downloading and installing cloudflared..."
CLOUDFLARED_URL="https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb"
wget -O /tmp/cloudflared.deb "$CLOUDFLARED_URL"
dpkg -i /tmp/cloudflared.deb
rm /tmp/cloudflared.deb

# Create directories
print_status "Creating cloudflared directories..."
mkdir -p /etc/cloudflared
mkdir -p /root/.cloudflared

print_section "4. CLOUDFLARED CONFIGURATION"

# Create cloudflared configuration
print_status "Creating cloudflared configuration..."
cat > /etc/cloudflared/config.yml << EOF
tunnel: $TUNNEL_ID
credentials-file: /root/.cloudflared/${TUNNEL_ID}.json

ingress:
  - hostname: pm.devhubinc.com
    service: https://$PROXMOX_IP:8006
  - hostname: devhubinc.com
    service: http://127.0.0.1:80
  - hostname: www.devhubinc.com
    service: http://127.0.0.1:80
  - service: http_status:404
EOF

# Set proper permissions
chmod 600 /etc/cloudflared/config.yml

print_section "5. SYSTEMD SERVICE CONFIGURATION"

# Create systemd service
print_status "Creating systemd service for cloudflared..."
cat > /etc/systemd/system/cloudflared.service << 'EOF'
[Unit]
Description=Cloudflare Tunnel
After=network-online.target
Wants=network-online.target

[Service]
Type=notify
User=root
ExecStart=/usr/local/bin/cloudflared --config /etc/cloudflared/config.yml tunnel run
Restart=on-failure
RestartSec=5s
Environment=TUNNEL_TOKEN=
Environment=TUNNEL_CRED_FILE=/root/.cloudflared/ad88d03a-d2bb-490a-b576-aa8bdaed6b3a.json

[Install]
WantedBy=multi-user.target
EOF

print_section "6. PLACEHOLDER WEBSITE"

# Create temporary index.html
print_status "Creating placeholder website..."
cat > $WEB_ROOT/index.html << 'EOF'
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DevHubInc - Setup Complete</title>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { 
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
        }
        .container {
            text-align: center;
            background: rgba(255, 255, 255, 0.1);
            backdrop-filter: blur(10px);
            padding: 3rem;
            border-radius: 20px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
            max-width: 600px;
            margin: 2rem;
        }
        h1 { 
            font-size: 2.5rem; 
            margin-bottom: 1rem;
            text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
        }
        p { 
            font-size: 1.2rem; 
            margin-bottom: 1.5rem;
            line-height: 1.6;
        }
        .status {
            background: rgba(255, 255, 255, 0.2);
            padding: 1rem;
            border-radius: 10px;
            margin: 1rem 0;
        }
        .domains {
            background: rgba(255, 255, 255, 0.15);
            padding: 1.5rem;
            border-radius: 10px;
            margin-top: 1.5rem;
        }
        .domain-list {
            text-align: left;
            margin-top: 1rem;
        }
        .domain-list div {
            margin: 0.5rem 0;
            padding: 0.5rem;
            background: rgba(255, 255, 255, 0.1);
            border-radius: 5px;
        }
        .success { color: #4ade80; }
        .warning { color: #fbbf24; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 DevHubInc</h1>
        <p>Infrastructure Setup Complete!</p>
        
        <div class="status">
            <div class="success">✅ Server configuration complete</div>
            <div class="success">✅ Nginx configured and running</div>
            <div class="success">✅ Cloudflared tunnel ready</div>
        </div>

        <div class="domains">
            <h2>Your Domains:</h2>
            <div class="domain-list">
                <div><strong>🌐 Website:</strong> https://devhubinc.com</div>
                <div><strong>🌐 Website:</strong> https://www.devhubinc.com</div>
                <div><strong>🖥️ Proxmox:</strong> https://pm.devhubinc.com</div>
            </div>
        </div>

        <p style="margin-top: 2rem; font-size: 1rem;">
            Next step: Deploy your React application to /var/www/devhub
        </p>
    </div>
</body>
</html>
EOF

# Set proper permissions
chown -R www-data:www-data $WEB_ROOT
chmod -R 755 $WEB_ROOT

print_section "7. SERVICE STARTUP AND VERIFICATION"

# Enable services
print_status "Enabling services..."
systemctl enable nginx
systemctl enable cloudflared

# Start services
print_status "Starting services..."
systemctl start nginx
sleep 2
systemctl start cloudflared

# Wait a moment for services to initialize
sleep 5

print_section "8. FINAL VERIFICATION"

# Check service statuses
print_status "Checking service statuses..."

NGINX_STATUS=$(systemctl is-active nginx)
CLOUDFLARED_STATUS=$(systemctl is-active cloudflared)

echo ""
echo "=== SERVICE STATUS ==="
if [[ "$NGINX_STATUS" == "active" ]]; then
    echo "✅ Nginx: ACTIVE"
else
    echo "❌ Nginx: $NGINX_STATUS"
fi

if [[ "$CLOUDFLARED_STATUS" == "active" ]]; then
    echo "✅ Cloudflared: ACTIVE"
else
    echo "❌ Cloudflared: $CLOUDFLARED_STATUS"
fi

# Test local connectivity
echo ""
echo "=== LOCAL CONNECTIVITY TESTS ==="

# Test Nginx
NGINX_TEST=$(curl -s -o /dev/null -w '%{http_code}' http://localhost/)
if [[ "$NGINX_TEST" == "200" ]]; then
    echo "✅ Nginx responding: HTTP 200"
else
    echo "❌ Nginx test failed: HTTP $NGINX_TEST"
fi

# Test Proxmox connectivity (if available)
PROXMOX_TEST=$(curl -k -s -o /dev/null -w '%{http_code}' https://$PROXMOX_IP:8006 2>/dev/null || echo "timeout")
if [[ "$PROXMOX_TEST" =~ ^(200|401|403)$ ]]; then
    echo "✅ Proxmox reachable: HTTP $PROXMOX_TEST"
else
    echo "⚠️  Proxmox test result: HTTP $PROXMOX_TEST"
fi

# Display configuration summary
echo ""
echo "=== CONFIGURATION SUMMARY ==="
echo "Tunnel ID: $TUNNEL_ID"
echo "Web Root: $WEB_ROOT"
echo "Proxmox Target: https://$PROXMOX_IP:8006"
echo ""

# Show next steps
echo "=== NEXT STEPS ==="
echo "1. In Cloudflare dashboard, create CNAME records pointing to:"
echo "   ${TUNNEL_ID}.cfargotunnel.com"
echo "2. Deploy your React app to $WEB_ROOT"
echo "3. Test externally: curl -I https://devhubinc.com"
echo ""

print_status "🎉 SETUP COMPLETE!"
print_status "Visit https://devhubinc.com to see your placeholder site"
print_status "Check https://pm.devhubinc.com for Proxmox access"

# Final timestamp
echo ""
echo "Setup completed at: $(date)"