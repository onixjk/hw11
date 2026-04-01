import http from 'http';

const users = [
    { id: 1, name: "Alice", age: 25 },
    { id: 2, name: "Bob", age: 30 },
    { id: 3, name: "Charlie", age: 22 }
];

const requestStats = {
    totalRequests: 0,
    routes: {
        '/hello': 0,
        '/users': 0,
        '/about': 0
    }
}

const server = http.createServer((req, res) => {
    console.log(`[${req.method}] ${req.url} at ${new Date().toLocaleString()}`);

    if (requestStats.routes.hasOwnProperty(req.url)) {
        requestStats.totalRequests ++;
        requestStats.routes[req.url] ++;
    }

    if (req.url.startsWith('/users/')) {
        const userId = Number(req.url.split('/').at(-1));
        const user = users.find(u => u.id === userId);

        if (user) {
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(user));
        } else {
            res.writeHead(404);
            res.end('User not found');
        }
        return;
    }

    switch (req.url) {
        case '/hello':
            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end('Hello from my server!');
            break;
        case '/time':
            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end(`Current time is: ${new Date().getHours()}:${new Date().getMinutes()}`);
            break;
        case '/about':
            res.writeHead(200, {'Content-Type': 'text/plain'});
            res.end('My name is Alexander, I study Back-end');
            break;
        case '/users':
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(users));
            break;
        case '/stats':
            res.writeHead(200, {'Content-Type': 'application/json'});
            res.end(JSON.stringify(requestStats));
            break;
        default:
            res.writeHead(404);
            res.end('Page not found');
            break
    }
});

server.listen(4000);