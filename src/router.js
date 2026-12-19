const handlers = require('./handlers');
const { sendError } = require('./utils');

async function handleRequest(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  let path = url.pathname;
  if (path.length > 1 && path.endsWith('/')) {
    path = path.slice(0, -1);
  }
  const parts = path.split('/').filter(Boolean);
  const method = req.method;

  if (path === '/') {
    if (method === 'GET') return handlers.getInfo(req, res);
    return notAllowed(res, 'GET');
  }

  if (path === '/api/events') {
    if (method === 'GET') return handlers.getAllEvents(req, res, url.searchParams);
    if (method === 'POST') return handlers.createEvent(req, res);
    return notAllowed(res, 'GET, POST');
  }

  if (parts.length === 3 && parts[0] === 'api' && parts[1] === 'events') {
    const id = parts[2];
    if (method === 'GET') return handlers.getEventById(req, res, id);
    if (method === 'PUT') return handlers.replaceEvent(req, res, id);
    if (method === 'PATCH') return handlers.updateEvent(req, res, id);
    if (method === 'DELETE') return handlers.deleteEvent(req, res, id);
    return notAllowed(res, 'GET, PUT, PATCH, DELETE');
  }

  sendError(res, 404, 'Route not found');
}

function notAllowed(res, allowed) {
  res.setHeader('Allow', allowed);
  sendError(res, 405, 'Method not allowed');
}

module.exports = { handleRequest };
