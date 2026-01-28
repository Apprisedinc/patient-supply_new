# Apprised Marketing

Apprised Marketing Website.

## 🚀 Quick Start (EASIEST WAY)

**Just double-click `START.bat`** - It does everything automatically!

Or see `STARTUP_GUIDE.md` for detailed instructions.

> **🤖 AI Assistants:** Read `STARTUP_GUIDE.md` or `WHEN_USER_SAYS_START.md` for complete startup instructions!

## Installing the app

Run in terminal
```sh
npm install
```

## Running dev server

Run in terminal
```sh
npm run dev
```

Then open [http://localhost:3000/](http://localhost:3000/) to see your app.<br>

## Important Files

- `AI_STARTUP_GUIDE.md` - **For AI assistants** - Complete startup guide
- `README_AI.md` - Quick reference for AI assistants
- `START_HERE.md` - User-facing quick start guide
- `TROUBLESHOOTING.md` - Troubleshooting guide
- `check-admin-user.js` - Check database and user status
- `create-admin-user.js` - Create admin user script


## Updating live server

1. Upload all changes files to the server on 18.191.126.162 in the */opt/bitnami/apache/htdocs* directory. Don't upload node_modules folder or package.lock file to the server. 
2. Connect to server via ssh and run the following commands 

```sh
cd /opt/bitnami/apache/htdocs
sudo forever stop server.js
sudo npm run build
```

after the build is complete, run the following 
```sh
sudo forever start server.js
```
