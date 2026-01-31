// PM2 Ecosystem Configuration File
// On server: pm2 start ecosystem.config.js
// cwd is the directory where you run pm2 (your app folder).

module.exports = {
  apps: [{
    name: 'apprised-marketing',
    script: 'server-production.js',
    cwd: process.cwd(),
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      PORT: '3000',
      NODE_OPTIONS: '--openssl-legacy-provider'
    },
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    time: true
  }]
};
