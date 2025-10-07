const fs = require('fs');

// Create a readable stream
const readStream = fs.createReadStream('./docs/blog2.txt', { encoding: 'utf8' });
// creating write stream 
const writeStream = fs.createWriteStream('./docs/blog4.txt');

// Listen for 'data' events
readStream.on('data', (chunk) => {
  console.log('----- New chunk -----');
  console.log(chunk);
  writeStream.write('\n LEARNING NODEJS \n')
  writeStream.write(chunk)
});

// Listen for 'end' event
readStream.on('end', () => {
  console.log(' Finished reading file.');
});

// Handle errors
readStream.on('error', (err) => {
  console.error(' Error reading file:', err);
});
