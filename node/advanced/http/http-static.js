const http = require('http')
const path = require('path')
const fs = require('fs')
const mime = require('mime')


const server = http.createServer((req, res) => {
  let filePath = path.resolve(__dirname, path.join('www', req.url)) // xxx/http/www/index.html
  
  if (fs.existsSync(filePath)) {  // 判断路径是否有对应的文件
    const stats = fs.statSync(filePath)  // 文件详情
    const isDir = stats.isDirectory()  // 是否是目录
    if (isDir) {
      filePath = path.join(filePath, 'index.html')
    }

    // 读取文件资源
    const content = fs.readFileSync(filePath)
    const {ext} = path.parse(filePath)

    // if (ext === '.png') {
    //   res.writeHead(200, {'Content-Type': 'image/png'})
    // } else {
    //   res.writeHead(200, {'Content-Type': 'text/html; charset=utf-8'})
    // }

    res.writeHead(200, {'Content-Type': mime.getType(ext)})
    return res.end(content)

  }

  res.writeHead(404, {'Content-Type': 'text/html; charset=utf-8'})
  res.end('<h1>404 Not Found</h1>')
})

server.listen(8080, () => {
  console.log('server is running at http://127.0.0.1:8080')
})
