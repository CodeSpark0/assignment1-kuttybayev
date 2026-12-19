function sendJson(res, statusCode, body) {
  res.writeHead(statusCode, { 'Content-Type': 'application/json; charset=utf-8' });
  res.end(JSON.stringify(body));
}

function sendError(res, statusCode, message, details) {
  const error = { status: statusCode, message: message };
  if (details) {
    error.details = details;
  }
  sendJson(res, statusCode, { error: error });
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let data = '';
    req.on('data', (chunk) => {
      data += chunk;
    });
    req.on('end', () => {
      let body;
      try {
        body = JSON.parse(data);
      } catch (err) {
        const error = new Error('Invalid JSON');
        error.statusCode = 400;
        return reject(error);
      }
      if (body === null || typeof body !== 'object' || Array.isArray(body)) {
        const error = new Error('Body must be a JSON object');
        error.statusCode = 400;
        return reject(error);
      }
      resolve(body);
    });
    req.on('error', reject);
  });
}

module.exports = { sendJson, sendError, parseBody };
