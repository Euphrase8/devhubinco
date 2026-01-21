# Quick Reference Commands

## Essential Commands for DevHubInc Setup

### SSH Access
```bash
ssh root@192.168.1.12
# Password: Adventist@145
```

### Service Management

#### Cloudflared
```bash
# Status
systemctl status cloudflared -n 30

# Start/Stop/Restart
systemctl start cloudflared
systemctl stop cloudflared
systemctl restart cloudflared

# Enable/disable auto-start
systemctl enable cloudflared
systemctl disable cloudflared
```

#### Nginx
```bash
# Status
systemctl status nginx -n 20

# Start/Stop/Restart
systemctl start nginx
systemctl stop nginx
systemctl restart nginx

# Test configuration
nginx -t

# Reload configuration
nginx -s reload
```

### File Locations

#### Configuration Files
```bash
# Cloudflared config
/etc/cloudflared/config.yml

# Nginx site config
/etc/nginx/sites-available/devhub

# Enabled sites
/etc/nginx/sites-enabled/

# Web files
/var/www/devhub/
```

#### Log Files
```bash
# Cloudflared logs
journalctl -u cloudflared -f

# Nginx error log
tail -f /var/log/nginx/error.log

# Nginx access log
tail -f /var/log/nginx/access.log
```

### Testing Commands

#### Local Testing (on server)
```bash
# Test Proxmox connectivity
curl -k https://192.168.1.10:8006

# Test local React site
curl http://localhost

# Test with specific host header
curl -H "Host: devhubinc.com" http://localhost
curl -H "Host: pm.devhubinc.com" http://localhost
```

#### External Testing
```bash
# Test React site externally
curl -I https://devhubinc.com
curl -I https://www.devhubinc.com

# Test Proxmox site externally
curl -I https://pm.devhubinc.com
```

### Deployment Commands

#### Manual React Deployment
```bash
# Build locally
npm run build

# Copy files to server
rsync -avz --delete dist/ root@192.168.1.12:/var/www/devhub/

# Set permissions
ssh root@192.168.1.12 "chown -R www-data:www-data /var/www/devhub && chmod -R 755 /var/www/devhub"

# Restart Nginx
ssh root@192.168.1.12 "nginx -t && systemctl restart nginx"
```

#### Using Deployment Script
```bash
# Run the automated deployment script
./scripts/deploy.sh
```

### Verification Commands

#### Automated Verification
```bash
# Run the verification script
./scripts/verify-setup.sh
```

#### Manual Verification
```bash
# Check configuration files
cat /etc/cloudflared/config.yml
cat /etc/nginx/sites-available/devhub

# Check service statuses
systemctl is-active cloudflared
systemctl is-active nginx

# Check listening ports
netstat -tlnp | grep ':80\|:443'
ss -tlnp | grep ':80\|:443'
```

### DNS Verification
```bash
# Check domain resolution
dig devhubinc.com
dig pm.devhubinc.com
dig www.devhubinc.com

# Check specifically for Cloudflare
nslookup devhubinc.com 1.1.1.1
```

### Firewall Commands (if needed)
```bash
# Allow HTTP/HTTPS
ufw allow 80/tcp
ufw allow 443/tcp

# Allow Proxmox (if on same server)
ufw allow 8006/tcp

# Check firewall status
ufw status
```

### Troubleshooting

#### Common Issues

1. **Cloudflared not starting**
   ```bash
   # Check logs
   journalctl -u cloudflared --no-pager
   
   # Check config syntax
   cloudflared tunnel validate
   
   # Check credentials file
   ls -la /root/.cloudflared/
   ```

2. **Nginx not serving content**
   ```bash
   # Check config
   nginx -t
   
   # Check file permissions
   ls -la /var/www/devhub/
   
   # Check if files exist
   ls -la /var/www/devhub/index.html
   ```

3. **Domains not resolving**
   ```bash
   # Check DNS records in Cloudflare dashboard
   # Ensure CNAME records point to your tunnel ID
   # Wait for DNS propagation (can take up to 24 hours)
   ```

4. **Proxmox not accessible**
   ```bash
   # Check Proxmox service on target server
   ssh root@192.168.1.10 "systemctl status pveproxy"
   
   # Check firewall on Proxmox host
   ssh root@192.168.1.10 "iptables -L"
   ```

### Emergency Recovery

#### Quick Restart All Services
```bash
systemctl restart cloudflared
systemctl restart nginx
systemctl status cloudflared nginx
```

#### Restore Default Nginx Config
```bash
# Remove current config
rm -f /etc/nginx/sites-enabled/devhub

# Re-enable default
ln -s /etc/nginx/sites-available/default /etc/nginx/sites-enabled/

# Restart
nginx -t && systemctl restart nginx
```

### Performance Monitoring
```bash
# Check system resources
htop
df -h
free -h

# Check network connections
netstat -an | grep :80
ss -s

# Monitor specific process
ps aux | grep nginx
ps aux | grep cloudflared
```

Remember to always backup configuration files before making changes!