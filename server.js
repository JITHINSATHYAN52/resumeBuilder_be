const jsonServer = require('json-server')

// create a server
const server = jsonServer.create()

// middleware for configs-like json parsing ,stringify,resource sharing b/w orgins etc

const middleware = jsonServer.defaults()

const route = jsonServer.router('db.json')



server.use(middleware)
server.use(route)

const PORT = process.env.PORT || 3000

server.listen(PORT,()=>{
    console.log("Server is successfully running in ",PORT)
})
