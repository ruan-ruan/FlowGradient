const fs = require('fs');
const { minify } = require('uglify-js');

// 读取源文件
const sourceCode = fs.readFileSync('src/index.js', 'utf8');

// 压缩代码
const result = minify(sourceCode, {
  compress: true,
  mangle: true
});

if (result.error) {
  console.error('压缩失败:', result.error);
  process.exit(1);
}

// 写入压缩文件
fs.writeFileSync('dist/flow-gradient.min.js', result.code);
console.log('构建成功！');
