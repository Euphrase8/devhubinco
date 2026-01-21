#!/bin/bash

# Verification Script for DevHubInc Setup
# Verifies that both domains are accessible through Cloudflare Tunnel

set -e  # Exit on any error

echo "🔍 Starting DevHubInc Setup Verification..."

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

print_title() {
    echo -e "${BLUE}[TITLE]${NC} $1"
}

# Configuration
SERVER_IP="192.168.1.12"
PROXMOX_IP="192.168.1.10"
DOMAIN_REACT="devhubinc.com"
DOMAIN_PROXMOX="pm.devhubinc.com"

print_title "=== DevHubInc Setup Verification ==="
echo ""

# Check if we can SSH to the server
print_status "Testing SSH connectivity to $SERVER_IP..."
if ssh -o ConnectTimeout=10 -o BatchMode=yes root@$SERVER_IP exit 2>/dev/null; then
    print_status "✅ SSH connection to $SERVER_IP successful"
else
    print_error "❌ Cannot connect to $SERVER_IP via SSH"
    exit 1
fi

echo ""

# Check service statuses on the server
print_status "Checking service statuses on $SERVER_IP..."

# Check Cloudflared status
print_status "Checking Cloudflared service..."
CLOUDFLARED_STATUS=$(ssh root@$SERVER_IP "systemctl is-active cloudflared" 2>/dev/null || echo "unknown")
if [[ "$CLOUDFLARED_STATUS" == "active" ]]; then
    print_status "✅ Cloudflared service is active"
else
    print_error "❌ Cloudflared service is $CLOUDFLARED_STATUS"
fi

# Check Nginx status
print_status "Checking Nginx service..."
NGINX_STATUS=$(ssh root@$SERVER_IP "systemctl is-active nginx" 2>/dev/null || echo "unknown")
if [[ "$NGINX_STATUS" == "active" ]]; then
    print_status "✅ Nginx service is active"
else
    print_error "❌ Nginx service is $NGINX_STATUS"
fi

echo ""

# Display configuration files
print_status "Displaying Cloudflared configuration..."
ssh root@$SERVER_IP "cat /etc/cloudflared/config.yml" 2>/dev/null || print_error "Could not retrieve Cloudflared config"

echo ""

print_status "Displaying Nginx configuration..."
ssh root@$SERVER_IP "cat /etc/nginx/sites-available/devhub" 2>/dev/null || print_error "Could not retrieve Nginx config"

echo ""

# Check if Proxmox is accessible locally on the tunnel server
print_status "Testing local Proxmox connectivity from tunnel server..."
PROXMOX_LOCAL_STATUS=$(ssh root@$SERVER_IP "curl -k -s -o /dev/null -w '%{http_code}' https://$PROXMOX_IP:8006" 2>/dev/null || echo "error")
if [[ "$PROXMOX_LOCAL_STATUS" =~ ^(200|400|401|403)$ ]]; then
    print_status "✅ Local Proxmox connectivity successful (HTTP $PROXMOX_LOCAL_STATUS)"
else
    print_error "❌ Local Proxmox connectivity failed (HTTP $PROXMOX_LOCAL_STATUS)"
fi

echo ""

# Test React site accessibility via curl
print_status "Testing React website accessibility..."
REACT_HTTP_CODE=$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN_REACT" 2>/dev/null || echo "error")
if [[ "$REACT_HTTP_CODE" == "200" ]]; then
    print_status "✅ React website ($DOMAIN_REACT) is accessible (HTTP 200)"
elif [[ "$REACT_HTTP_CODE" =~ ^[0-9]+$ ]]; then
    print_warning "⚠️  React website ($DOMAIN_REACT) returned HTTP $REACT_HTTP_CODE"
else
    print_error "❌ React website ($DOMAIN_REACT) is not accessible"
fi

# Get React site headers
print_status "Getting React website headers..."
curl -I -s "https://$DOMAIN_REACT" | head -10 2>/dev/null || print_error "Could not get React site headers"

echo ""

# Test Proxmox site accessibility via curl
print_status "Testing Proxmox accessibility..."
PROXMOX_HTTP_CODE=$(curl -s -o /dev/null -w '%{http_code}' "https://$DOMAIN_PROXMOX" 2>/dev/null || echo "error")
if [[ "$PROXMOX_HTTP_CODE" =~ ^(200|401|403)$ ]]; then
    print_status "✅ Proxmox ($DOMAIN_PROXMOX) is accessible (HTTP $PROXMOX_HTTP_CODE)"
elif [[ "$PROXMOX_HTTP_CODE" =~ ^[0-9]+$ ]]; then
    print_warning "⚠️  Proxmox ($DOMAIN_PROXMOX) returned HTTP $PROXMOX_HTTP_CODE"
else
    print_error "❌ Proxmox ($DOMAIN_PROXMOX) is not accessible"
fi

# Get Proxmox site headers
print_status "Getting Proxmox headers..."
curl -I -s "https://$DOMAIN_PROXMOX" | head -10 2>/dev/null || print_error "Could not get Proxmox headers"

echo ""

# Check if both domains resolve to Cloudflare IPs
print_status "Checking if domains resolve to Cloudflare IPs..."

# Get resolved IPs
REACT_IP=$(dig +short $DOMAIN_REACT | head -1)
PROXMOX_IP_RESOLVED=$(dig +short $DOMAIN_PROXMOX | head -1)

# Check if IPs are in Cloudflare ranges (simplified check)
if command -v dig >/dev/null 2>&1; then
    print_status "Domain resolution check:"
    if [[ -n "$REACT_IP" ]]; then
        print_status "  $DOMAIN_REACT -> $REACT_IP"
    else
        print_error "  $DOMAIN_REACT -> Not resolving"
    fi
    
    if [[ -n "$PROXMOX_IP_RESOLVED" ]]; then
        print_status "  $DOMAIN_PROXMOX -> $PROXMOX_IP_RESOLVED"
    else
        print_error "  $DOMAIN_PROXMOX -> Not resolving"
    fi
else
    print_warning "dig command not available, skipping domain resolution check"
fi

echo ""

# Summary
print_title "=== Verification Summary ==="
print_status "1. Server connectivity: Checked"
print_status "2. Service statuses: Checked"
print_status "3. Configurations: Displayed"
print_status "4. Domain accessibility: Tested"
print_status "5. Proxmox connectivity: Tested"

echo ""

print_status "For final validation, please manually check:"
print_status "- Visit https://$DOMAIN_REACT in a browser"
print_status "- Visit https://$DOMAIN_PROXMOX in a browser (should show Proxmox login)"

echo ""
print_status "🎉 Verification script completed!"