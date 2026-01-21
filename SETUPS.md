# 📘 Complete DevHubInc Infrastructure Setup Guide

This comprehensive guide will teach you everything about setting up your infrastructure with Proxmox, Cloudflare Tunnel, and Nginx.

## 📚 Table of Contents
1. [Introduction](#introduction)
2. [Understanding Proxmox](#understanding-proxmox)
3. [Understanding Cloudflare Tunnel](#understanding-cloudflare-tunnel)
4. [Understanding Nginx](#understanding-nginx)
5. [Complete Infrastructure Setup](#complete-infrastructure-setup)
6. [React App Deployment](#react-app-deployment)
7. [Troubleshooting](#troubleshooting)
8. [Maintenance](#maintenance)

## Introduction

This guide covers setting up a complete infrastructure using:
- **Proxmox**: Virtualization platform for hosting VMs/Containers
- **Cloudflare Tunnel**: Secure tunnel to expose internal services to the internet
- **Nginx**: Web server for serving your React application

## Understanding Proxmox

### What is Proxmox?
Proxmox VE (Virtual Environment) is an open-source server virtualization management platform. It combines KVM hypervisor and LXC containers, storage management, and HA clustering functionality.

### Key Components:
- **PVE Proxy (pveproxy)**: Web interface running on port 8006
- **Storage**: Manages disks, ISO images, and backups
- **Network**: Bridge networking, VLANs, firewalls
- **VMs/LXC**: Virtual machines and containers

### Proxmox Web Interface Access:
- Default URL: `https://<IP>:8006`
- Uses self-signed certificates (hence the TLS verification issue)

### Common Proxmox Commands:
```bash
# Check Proxmox services
systemctl status pveproxy

# View cluster status
pvecm status

# List VMs
qm list

# List containers
pct list

# Check system resources
pveperf
```

## Understanding Cloudflare Tunnel

### What is Cloudflare Tunnel?
Cloudflare Tunnel creates secure, encrypted connections between your infrastructure and Cloudflare's global network without exposing your origin server's IP address.

### How It Works:
1. **cloudflared** runs on your server
2. Establishes outbound-only connection to Cloudflare
3. Routes traffic through Cloudflare to your services
4. Keeps your origin IP private

### Configuration Structure:
```yaml
tunnel: <tunnel-id>
credentials-file: <path-to-creds>

ingress:
  - hostname: example.com
    service: http://localhost:port
  - service: http_status:404
```

### Key Concepts:
- **Tunnel ID**: Unique identifier for your tunnel
- **Credentials**: Authentication file for tunnel
- **Ingress Rules**: Define how traffic is routed
- **Origin Request**: Configuration for connecting to your services

## Understanding Nginx

### What is Nginx?
Nginx is a high-performance web server, reverse proxy, and load balancer that can handle thousands of concurrent connections efficiently.

### Key Concepts:
- **Server blocks**: Similar to Apache's virtual hosts
- **Locations**: Define how requests are handled
- **Proxying**: Forward requests to other services
- **Static files**: Serve HTML, CSS, JS files

### Nginx Configuration Structure:
```nginx
server {
    listen 80;
    server_name example.com;
    
    location / {
        # Handle requests
    }
}
```

## Complete Infrastructure Setup

### Prerequisites
- Server with Ubuntu 22.04
- Static IP address
- Domain names registered with Cloudflare
- SSH access as root

### Step 1: Server Preparation

#### Update System
```bash
# Update package lists
sudo apt update && sudo apt upgrade -y

# Install essential packages
sudo apt install -y curl wget nginx systemd
```

#### Check Firewall
```bash
# Check firewall status
sudo ufw status

# Allow SSH, HTTP, HTTPS if needed
sudo ufw allow 22/tcp
sudo ufw allow 80/tcp
sudo ufw allow 443/tcp
```

### Step 2: Install Cloudflared

```bash
# Download and install cloudflared
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb
rm cloudflared.deb

# Verify installation
cloudflared --version
```

### Step 3: Create Cloudflare Tunnel

#### Authenticate with Cloudflare
```bash
# Login to Cloudflare (opens browser)
cloudflared tunnel login
```

#### Create a Named Tunnel
```bash
# Create tunnel (note the tunnel ID)
cloudflared tunnel create homelab
```

### Step 4: Configure Cloudflared

#### Create Configuration Directory
```bash
sudo mkdir -p /etc/cloudflared
sudo mkdir -p /root/.cloudflared
```

#### Create Configuration File
```bash
sudo tee /etc/cloudflared/config.yml > /dev/null << 'EOF'
tunnel: ad88d03a-d2bb-490a-b576-aa8bdaed6b3a
credentials-file: /root/.cloudflared/ad88d03a-d2bb-490a-b576-aa8bdaed6b3a.json

ingress:
  - hostname: pm.devhubinc.com
    service: https://192.168.1.10:8006
    originRequest:
      noTLSVerify: true
  - hostname: devhubinc.com
    service: http://127.0.0.1:80
  - hostname: www.devhubinc.com
    service: http://127.0.0.1:80
  - service: http_status:404
EOF
```

#### Set Permissions
```bash
sudo chmod 600 /etc/cloudflared/config.yml
```

### Step 5: Create Systemd Service for Cloudflared

```bash
sudo tee /etc/systemd/system/cloudflared.service > /dev/null << 'EOF'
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
```

#### Enable and Start Cloudflared
```bash
sudo systemctl enable cloudflared
sudo systemctl start cloudflared
sudo systemctl status cloudflared
```

### Step 6: Configure Nginx

#### Create Web Directory
```bash
sudo mkdir -p /var/www/devhub
sudo chown -R www-data:www-data /var/www/devhub
sudo chmod -R 755 /var/www/devhub
```

#### Create Nginx Configuration
```bash
sudo tee /etc/nginx/sites-available/devhub > /dev/null << 'EOF'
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
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
        add_header Vary "Accept-Encoding";
    }
}
EOF
```

#### Enable Site and Test Configuration
```bash
# Enable the site
sudo ln -sf /etc/nginx/sites-available/devhub /etc/nginx/sites-enabled/

# Remove default site if exists
sudo rm -f /etc/nginx/sites-enabled/default

# Test configuration
sudo nginx -t

# Start/restart Nginx
sudo systemctl enable nginx
sudo systemctl start nginx
sudo systemctl status nginx
```

### Step 7: Create Placeholder Website
```bash
sudo tee /var/www/devhub/index.html > /dev/null << 'EOF'
<!DOCTYPE html>
<html>
<head>
    <title>DevHubInc - Setup Complete</title>
    <style>
        body { font-family: Arial, sans-serif; text-align: center; padding: 50px; background: #f0f0f0; }
        .container { max-width: 600px; margin: 0 auto; background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
        h1 { color: #333; }
        .success { color: green; }
        .domains { margin: 20px 0; padding: 15px; background: #e8f5e8; border-radius: 5px; }
    </style>
</head>
<body>
    <div class="container">
        <h1>🚀 DevHubInc Setup Complete!</h1>
        <p class="success">✅ Server configuration successful</p>
        
        <div class="domains">
            <h2>Your Domains:</h2>
            <p><strong>Website:</strong> https://devhubinc.com</p>
            <p><strong>Website:</strong> https://www.devhubinc.com</p>
            <p><strong>Proxmox:</strong> https://pm.devhubinc.com</p>
        </div>
        
        <p>Next: Deploy your React app to /var/www/devhub</p>
    </div>
</body>
</html>
EOF

sudo chown -R www-data:www-data /var/www/devhub
sudo chmod -R 755 /var/www/devhub
```

### Step 8: DNS Configuration in Cloudflare

1. **Log into Cloudflare Dashboard**
2. **Select your domain (devhubinc.com)**
3. **Go to DNS section**
4. **Create these records:**

| Type | Name | Content | Proxy Status |
|------|------|---------|--------------|
| CNAME | `devhubinc.com` | `<your-tunnel-id>.cfargotunnel.com` | Orange Cloud |
| CNAME | `www` | `<your-tunnel-id>.cfargotunnel.com` | Orange Cloud |
| CNAME | `pm` | `<your-tunnel-id>.cfargotunnel.com` | Orange Cloud |

**Important**: The orange cloud icon means "Proxied" through Cloudflare, which is required for tunnels.

## React App Deployment

### Method 1: Local Build and Deploy

#### On Your Local Machine:
```bash
# Build your React app
cd /path/to/your/react/app
npm run build

# Deploy using rsync
rsync -avz --delete dist/ root@192.168.1.12:/var/www/devhub/

# Set permissions
ssh root@192.168.1.12 "chown -R www-data:www-data /var/www/devhub && chmod -R 755 /var/www/devhub"

# Restart Nginx
ssh root@192.168.1.12 "systemctl restart nginx"
```

### Method 2: Server-Side Build

#### On Your Server:
```bash
# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_lts.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone your repository
git clone <your-repo-url> /tmp/react-app
cd /tmp/react-app

# Install dependencies and build
npm install
npm run build

# Deploy to web directory
sudo rm -rf /var/www/devhub/*
sudo cp -r dist/* /var/www/devhub/
sudo chown -R www-data:www-data /var/www/devhub
sudo chmod -R 755 /var/www/devhub

# Restart Nginx
sudo systemctl restart nginx
```

### Method 3: Automated Deployment Script

Create a deployment script for easier future deployments:

```bash
# Create deployment script
cat > ~/deploy-react.sh << 'EOF'
#!/bin/bash

# Configuration
SERVER="root@192.168.1.12"
REMOTE_PATH="/var/www/devhub"

echo "Building React app..."
npm run build

echo "Deploying to server..."
rsync -avz --delete dist/ $SERVER:$REMOTE_PATH/

echo "Setting permissions..."
ssh $SERVER "chown -R www-data:www-data $REMOTE_PATH && chmod -R 755 $REMOTE_PATH"

echo "Restarting Nginx..."
ssh $SERVER "systemctl restart nginx"

echo "✅ Deployment complete!"
EOF

chmod +x ~/deploy-react.sh
```

## Verification and Testing

### Check Service Statuses
```bash
# Check Cloudflared
systemctl status cloudflared

# Check Nginx
systemctl status nginx

# Check both at once
systemctl status cloudflared nginx
```

### Test Local Connectivity
```bash
# Test Nginx locally
curl http://localhost

# Test Proxmox locally (if on tunnel server)
curl -k https://192.168.1.10:8006
```

### Check Configuration Files
```bash
# Cloudflared config
cat /etc/cloudflared/config.yml

# Nginx config
cat /etc/nginx/sites-available/devhub

# Test Nginx config
nginx -t
```

### External Testing
```bash
# Check headers
curl -I https://devhubinc.com
curl -I https://pm.devhubinc.com

# Check response codes
curl -s -o /dev/null -w "%{http_code}" https://devhubinc.com
curl -s -o /dev/null -w "%{http_code}" https://pm.devhubinc.com
```

## Troubleshooting

### Common Issues and Solutions

#### 1. Cloudflared Certificate Issues
**Problem**: `tls: failed to verify certificate: x509: certificate signed by unknown authority`
**Solution**: Add `noTLSVerify: true` to originRequest in config.yml

#### 2. Nginx Not Starting
**Problem**: `nginx: [emerg] bind() to 0.0.0.0:80 failed`
**Solution**: Check if another service is using port 80
```bash
sudo lsof -i :80
sudo kill -9 <PID>  # Kill conflicting process
```

#### 3. Domain Not Resolving
**Problem**: Browser shows "site not found"
**Solution**: Check DNS records are "Proxied" (orange cloud) not "DNS only" (gray cloud)

#### 4. 502 Bad Gateway
**Problem**: Cloudflare shows 502 error
**Solution**: 
- Check if cloudflared service is running
- Verify ingress rules in config.yml
- Ensure destination services are accessible

### Debugging Commands

#### Cloudflared Debugging
```bash
# View logs
journalctl -u cloudflared -f

# Test tunnel configuration
cloudflared tunnel validate

# Check tunnel connections
cloudflared tunnel list
```

#### Nginx Debugging
```bash
# View error logs
tail -f /var/log/nginx/error.log

# View access logs
tail -f /var/log/nginx/access.log

# Test configuration
nginx -t

# Reload configuration
nginx -s reload
```

#### Network Debugging
```bash
# Check listening ports
netstat -tlnp | grep -E ':(80|443|8006)'

# Check connectivity
telnet 192.168.1.10 8006
curl -v http://localhost
```

## Maintenance

### Regular Maintenance Tasks

#### 1. System Updates
```bash
# Update system regularly
sudo apt update && sudo apt upgrade -y

# Update cloudflared
cloudflared update
sudo systemctl restart cloudflared
```

#### 2. Log Rotation
```bash
# Check log sizes
du -sh /var/log/nginx/*

# Nginx log rotation is handled by logrotate
cat /etc/logrotate.d/nginx
```

#### 3. Backup Configuration
```bash
# Backup important configs
sudo cp /etc/cloudflared/config.yml ~/backup-cloudflared-config.yml
sudo cp /etc/nginx/sites-available/devhub ~/backup-nginx-config
```

### Monitoring

#### Check Service Health
```bash
# Create monitoring script
cat > ~/check-services.sh << 'EOF'
#!/bin/bash

echo "=== Service Status ==="
systemctl is-active cloudflared && echo "✅ Cloudflared: Running" || echo "❌ Cloudflared: Stopped"
systemctl is-active nginx && echo "✅ Nginx: Running" || echo "❌ Nginx: Stopped"

echo -e "\n=== Resource Usage ==="
free -h
df -h

echo -e "\n=== Recent Logs ==="
journalctl -u cloudflared --no-pager -n 5
journalctl -u nginx --no-pager -n 5
EOF

chmod +x ~/check-services.sh
```

### Security Best Practices

1. **Keep software updated**
2. **Use strong passwords/SSH keys**
3. **Regularly rotate tunnel credentials**
4. **Monitor logs for suspicious activity**
5. **Use SSL certificates when possible**

### Performance Optimization

#### Nginx Performance Tuning
```bash
# Edit main nginx config
sudo nano /etc/nginx/nginx.conf

# Add these optimizations:
worker_processes auto;
worker_connections 1024;
gzip on;
```

#### Cloudflared Performance
```bash
# Add performance options to config.yml
originRequest:
  noTLSVerify: true
  http2Origin: true
```

This comprehensive guide provides everything you need to understand and maintain your infrastructure. You now have the knowledge to set up, deploy, troubleshoot, and maintain your complete DevHubInc infrastructure with Proxmox, Cloudflare Tunnel, and Nginx.