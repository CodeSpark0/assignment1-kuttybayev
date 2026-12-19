const http = require('http');
const { handleRequest } = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
  const start = Date.now();

  res.on('finish', () => {
    const duration = Date.now() - start;
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url} ${res.statusCode} - ${duration}ms`);
  });

  try {
    await handleRequest(req, res);
  } catch (err) {
    if (err.statusCode === 400) {
      sendError(res, 400, err.message);
    } else {
      console.error(err);
      sendError(res, 500, 'Internal server error');
    }
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
