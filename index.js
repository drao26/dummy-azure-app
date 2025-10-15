const express = require('express');
const app = express();
const port = process.env.PORT || 8080;

app.get('/', (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Azure App Service Test</title>
      <style>
        body {
          font-family: Arial, sans-serif;
          display: flex;
          justify-content: center;
          align-items: center;
          height: 100vh;
          margin: 0;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        }
        .container {
          text-align: center;
          background: white;
          padding: 50px;
          border-radius: 10px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
        }
        h1 {
          color: #333;
          margin-bottom: 20px;
        }
        .status {
          color: #28a745;
          font-size: 24px;
          font-weight: bold;
        }
        .info {
          margin-top: 20px;
          color: #666;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <h1>🎉 Azure App Service is Working!</h1>
        <div class="status">✅ Deployment Successful</div>
        <div class="info">
          <p>Your dummy application is running correctly on Azure App Service.</p>
          <p>Timestamp: ${new Date().toISOString()}</p>
        </div>
      </div>
    </body>
    </html>
  `);
});

app.get('/health', (req, res) => {
  res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Dummy app listening on port ${port}`);
});
