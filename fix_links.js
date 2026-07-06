const fs = require('fs');
const path = require('path');

const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Replace href="/" with href="./"
  content = content.replace(/href="\/"/g, 'href="./"');
  
  // Replace href="/something" with href="./something"
  content = content.replace(/href="\/([^"]+)"/g, 'href="./$1"');
  
  // Replace src="/something" with src="./something"
  content = content.replace(/src="\/([^"]+)"/g, 'src="./$1"');
  
  fs.writeFileSync(filePath, content, 'utf8');
  console.log(`Updated links in ${file}`);
});
