module.exports = {
  apps: [
    {
      name: 'dialyflow-backend',
      script: './backend/server.js',

      env: {
        NODE_ENV: 'development',
        DEBUG: 'true'
      },

      env_production: {
        NODE_ENV: 'production',
        DEBUG: 'false',
        // API_KEY: 'asdfasdfasd', // Add if valid
        PORT: 5000
      },

      env_staging: {
        NODE_ENV: 'staging',
        DEBUG: 'true',
        // API_KEY: 'asdfadsfsd', // Add if valid
        PORT: 5001
      }
    },
    {
      name: 'dialyflow-frontend',
      script: 'serve',
      args: '-s frontend/build -l 3000',
      env: {
        NODE_ENV: 'production'
      }
    }
  ]
};
