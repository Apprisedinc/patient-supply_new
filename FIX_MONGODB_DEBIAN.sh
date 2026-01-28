#!/bin/bash

# Fix MongoDB installation for Debian Bookworm
# This installs libssl1.1 and MongoDB

echo "Installing libssl1.1 for Debian Bookworm..."

# Download and install libssl1.1
wget http://security.debian.org/debian-security/pool/updates/main/o/openssl/libssl1.1_1.1.1n-0+deb11u5_amd64.deb -O /tmp/libssl1.1.deb 2>/dev/null

if [ ! -f /tmp/libssl1.1.deb ]; then
    # Try alternative source
    wget http://ftp.debian.org/debian/pool/main/o/openssl1.1/libssl1.1_1.1.1n-0+deb11u5_amd64.deb -O /tmp/libssl1.1.deb 2>/dev/null
fi

if [ -f /tmp/libssl1.1.deb ]; then
    echo "Installing libssl1.1..."
    sudo dpkg -i /tmp/libssl1.1.deb || sudo apt-get install -f -y
    echo "libssl1.1 installed successfully"
else
    echo "Could not download libssl1.1. Trying alternative method..."
    # Add Debian Bullseye repository temporarily for libssl1.1
    echo "deb http://deb.debian.org/debian bullseye main" | sudo tee /etc/apt/sources.list.d/bullseye-libssl.list
    sudo apt-get update
    sudo apt-get install -y -t bullseye libssl1.1
    sudo rm /etc/apt/sources.list.d/bullseye-libssl.list
    sudo apt-get update
fi

echo "Installing MongoDB..."
# Use MongoDB's Debian repository
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo gpg --dearmor -o /usr/share/keyrings/mongodb-server-6.0.gpg
echo "deb [ arch=amd64,arm64 signed-by=/usr/share/keyrings/mongodb-server-6.0.gpg ] https://repo.mongodb.org/apt/debian bullseye/mongodb-org/6.0 main" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list

sudo apt-get update
sudo apt-get install -y mongodb-org

sudo systemctl start mongod
sudo systemctl enable mongod

echo "MongoDB installation complete!"
sudo systemctl status mongod
