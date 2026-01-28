#!/bin/bash

# AWS Lightsail Setup Script for Apprised Marketing Website
# Run this script on your Lightsail instance after uploading your code

set -e  # Exit on error

echo "=========================================="
echo "  Apprised Marketing - Lightsail Setup"
echo "=========================================="
echo ""

# Colors for output
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Check if running as root
if [ "$EUID" -eq 0 ]; then 
   echo -e "${RED}Please do not run as root. Run as regular user.${NC}"
   exit 1
fi

# Get instance IP (if available)
INSTANCE_IP=$(curl -s http://169.254.169.254/latest/meta-data/public-ipv4 2>/dev/null || echo "localhost")

echo -e "${YELLOW}Step 1: Updating system packages...${NC}"
sudo apt-get update -qq
sudo apt-get upgrade -y -qq

echo -e "${YELLOW}Step 2: Checking Node.js installation...${NC}"
if ! command -v node &> /dev/null; then
    echo "Installing Node.js 18.20.4 (LTS - Recommended)..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
else
    NODE_VERSION=$(node --version)
    echo -e "${GREEN}Node.js already installed: $NODE_VERSION${NC}"
    # Warn if using Node.js 24+ with older dependencies
    if [[ "$NODE_VERSION" == v2[4-9]* ]]; then
        echo -e "${YELLOW}⚠️  Using Node.js 24+. This works but Node.js 18.20.4 (LTS) is recommended for better compatibility.${NC}"
    fi
fi

echo -e "${YELLOW}Step 3: Checking MongoDB installation...${NC}"
if ! command -v mongod &> /dev/null; then
    echo "Installing MongoDB 5.0 (compatible with this system)..."
    # Use MongoDB 5.0 which is compatible with newer Ubuntu versions
    wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-5.0.gpg
    echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-5.0.gpg ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
    sudo apt-get update -qq
    sudo apt-get install -y mongodb-org
    sudo systemctl start mongod
    sudo systemctl enable mongod
    echo -e "${GREEN}MongoDB installed and started${NC}"
else
    echo -e "${GREEN}MongoDB already installed${NC}"
    sudo systemctl start mongod || true
fi

echo -e "${YELLOW}Step 4: Checking PM2 installation...${NC}"
if ! command -v pm2 &> /dev/null; then
    echo "Installing PM2..."
    sudo npm install -g pm2
    echo -e "${GREEN}PM2 installed${NC}"
else
    echo -e "${GREEN}PM2 already installed: $(pm2 --version)${NC}"
fi

echo -e "${YELLOW}Step 5: Installing project dependencies...${NC}"
if [ -f "package.json" ]; then
    npm install
    echo -e "${GREEN}Dependencies installed${NC}"
else
    echo -e "${RED}ERROR: package.json not found!${NC}"
    echo "Make sure you're in the project directory."
    exit 1
fi

echo -e "${YELLOW}Step 6: Checking .env file...${NC}"
if [ ! -f ".env" ]; then
    echo "Creating .env file..."
    cat > .env << EOF
DB=mongodb://localhost:27017/apprised-dashboard
HOST=http://${INSTANCE_IP}:3000
emailpassword=
EOF
    echo -e "${GREEN}.env file created${NC}"
    echo -e "${YELLOW}⚠️  Please edit .env file to update HOST with your domain (if applicable)${NC}"
else
    echo -e "${GREEN}.env file already exists${NC}"
fi

echo -e "${YELLOW}Step 7: Creating admin user...${NC}"
if [ -f "create-admin-user.js" ]; then
    node create-admin-user.js || echo -e "${YELLOW}Admin user may already exist${NC}"
else
    echo -e "${YELLOW}create-admin-user.js not found, skipping...${NC}"
fi

echo -e "${YELLOW}Step 8: Building application...${NC}"
npm run build
echo -e "${GREEN}Build completed${NC}"

echo -e "${YELLOW}Step 9: Setting up PM2...${NC}"
# Stop existing PM2 process if running
pm2 delete apprised-marketing 2>/dev/null || true

# Start application with PM2
pm2 start npm --name "apprised-marketing" -- start
pm2 save

# Setup PM2 startup script
STARTUP_CMD=$(pm2 startup | grep -o 'sudo.*')
if [ ! -z "$STARTUP_CMD" ]; then
    echo -e "${YELLOW}Run this command to enable PM2 on startup:${NC}"
    echo -e "${GREEN}$STARTUP_CMD${NC}"
fi

echo ""
echo "=========================================="
echo -e "${GREEN}Setup Complete!${NC}"
echo "=========================================="
echo ""
echo "Application Status:"
pm2 status
echo ""
echo "View logs with: pm2 logs apprised-marketing"
echo ""
echo -e "${YELLOW}Next Steps:${NC}"
echo "1. Open port 3000 in Lightsail Networking tab"
echo "2. Access your site at: http://${INSTANCE_IP}:3000"
echo "3. Admin login: http://${INSTANCE_IP}:3000/dashboard/login"
echo "   Username: admin"
echo "   Password: admin123"
echo ""
echo "To update HOST in .env, edit the file and restart:"
echo "  nano .env"
echo "  pm2 restart apprised-marketing"
echo ""
