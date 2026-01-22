const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function(app) {
  app.use(
    '/api',
    createProxyMiddleware({
      target: 'https://web-feed-the-monster.onrender.com',
      changeOrigin: true,
    })
  );
};