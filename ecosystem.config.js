// PM2 Ecosystem Configuration File
// Use with: pm2 start ecosystem.config.js

module.exports = {
  apps: [{
    name: 'apprised-marketing',
    script: 'npm',
    args: 'start',
    cwd: '/home/bitnami/apprised-marketing', // Update this path to your project directory
    instances: 1,
    autorestart: true,
    watch: false,
    max_memory_restart: '500M',
    env: {
      NODE_ENV: 'production',
      NODE_OPTIONS: '--openssl-legacy-provider'
    },
    error_file: './logs/pm2-error.log',
    out_file: './logs/pm2-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
    merge_logs: true,
    time: true
  }]
};
