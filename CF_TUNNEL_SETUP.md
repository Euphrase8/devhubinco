# Cloudflare Tunnel Setup Guide

This guide will help you configure Cloudflare Tunnel to expose both your Proxmox web UI and React website.

## Prerequisites

- Server with IP: 192.168.1.12 (Cloudflare Tunnel host)
- Proxmox host IP: 192.168.1.10
- SSH access as root user
- Domain names: pm.devhubinc.com, devhubinc.com, www.devhubinc.com

## Step A: Login to the Tunnel Server

First, SSH into your tunnel server:

```bash
ssh root@192.168.1.12
```

Enter your password: `Adventist@145`

## Step B: Install and Configure Cloudflared

### 1. Install cloudflared

```bash
# Download and install cloudflared
curl -L --output cloudflared.deb https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64.deb
sudo dpkg -i cloudflared.deb
```

### 2. Authenticate cloudflared with Cloudflare

```bash
cloudflared tunnel login
```

### 3. Create a tunnel

```bash
cloudflared tunnel create devhub-tunnel
```

**Note**: Use the provided tunnel ID: `ad88d03a-d2bb-490a-b576-aa8bdaed6b3a`

### 4. Create the configuration file

Edit `/etc/cloudflared/config.yml`:

```yaml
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
```

### 5. Create a systemd service for cloudflared

Create `/etc/systemd/system/cloudflared.service`:

```ini
[Unit]
Description=Cloudflare Tunnel
After=network-online.target

[Service]
Type=notify
User=root
ExecStart=/usr/local/bin/cloudflared --config /etc/cloudflared/config.yml proxy-dns --upstream https://1.1.1.1/dns-query --upstream https://1.0.0.1/dns-query
Restart=on-failure
RestartSec=5s

[Install]
WantedBy=multi-user.target
```

### 6. Enable and start the service

```bash
systemctl enable cloudflared
systemctl start cloudflared
systemctl status cloudflared -n 30
```

## Step C: Setup React Website on the Tunnel Server

### 1. Install Nginx

```bash
apt update
apt install nginx -y
```

### 2. Deploy your React app

First, build your React app locally:

```bash
cd /home/euphrase/Projects/devhubinco
npm run build
```

Then copy the build files to the server (from your local machine):

```bash
scp -r dist/* root@192.168.1.12:/var/www/devhub/
```

Or if building on the server:

```bash
# Install Node.js if not already installed
curl -fsSL https://deb.nodesource.com/setup_lts.x | bash -
apt-get install -y nodejs

# Clone your repository and build
git clone <your-repo-url> /tmp/react-app
cd /tmp/react-app
npm install
npm run build

# Copy to web directory
mkdir -p /var/www/devhub
cp -r dist/* /var/www/devhub/
```

### 3. Set proper permissions

```bash
chown -R www-data:www-data /var/www/devhub
chmod -R 755 /var/www/devhub
```

### 4. Create Nginx configuration

Create `/etc/nginx/sites-available/devhub`:

```nginx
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
}
```

### 5. Enable the site

```bash
ln -s /etc/nginx/sites-available/devhub /etc/nginx/sites-enabled/devhub
```

### 6. Remove default configurations

```bash
rm -f /etc/nginx/sites-enabled/default
```

### 7. Test and restart Nginx

```bash
nginx -t
systemctl restart nginx
systemctl status nginx -n 20
```

## Step D: DNS Configuration

In your Cloudflare dashboard, create DNS records pointing to your tunnel:

1. Go to your Cloudflare DNS settings
2. Create CNAME records:
   - `pm.devhubinc.com` → `<your-tunnel-id>.cfargotunnel.com`
   - `devhubinc.com` → `<your-tunnel-id>.cfargotunnel.com`
   - `www.devhubinc.com` → `<your-tunnel-id>.cfargotunnel.com`

## Step E: Verification Steps

### 1. Check tunnel status

```bash
systemctl status cloudflared -n 30
```

### 2. Check Nginx status

```bash
systemctl status nginx -n 20
```

### 3. Verify configuration files

```bash
cat /etc/cloudflared/config.yml
```

### 4. Test connectivity from the server

```bash
# Test Proxmox connectivity
curl -k https://192.168.1.10:8006

# Test if the tunnel works locally
curl -H "Host: pm.devhubinc.com" http://localhost
curl -H "Host: devhubinc.com" http://localhost
```

### 5. External verification

From an external network, verify:
- https://pm.devhubinc.com → Should show Proxmox login page
- https://devhubinc.com → Should show your React website

### 6. Check headers

```bash
curl -I https://pm.devhubinc.com
curl -I https://devhubinc.com
```

## Troubleshooting

### If Proxmox is not accessible:

1. Check if Proxmox is running on the target server:
   ```bash
   curl -k https://192.168.1.10:8006
   ```

2. Verify firewall settings on the Proxmox host

### If React app is not accessible:

1. Check if Nginx is serving the files:
   ```bash
   curl http://localhost
   ```

2. Verify the build files are in the correct location:
   ```bash
   ls -la /var/www/devhub/
   ```

### If tunnel is not connecting:

1. Check cloudflared logs:
   ```bash
   journalctl -u cloudflared -f
   ```

2. Verify the tunnel credentials file exists and has correct permissions:
   ```bash
   ls -la /root/.cloudflared/
   ```

## Commands Summary

```bash
# Start services
systemctl start cloudflared
systemctl start nginx

# Enable services to start on boot
systemctl enable cloudflared
systemctl enable nginx

# Check statuses
systemctl status cloudflared -n 30
systemctl status nginx -n 20

# Restart services
systemctl restart cloudflared
systemctl restart nginx

# Test configurations
nginx -t
```