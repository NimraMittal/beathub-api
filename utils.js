const fs = require('fs').promises;
const getGreeting = async () => {
    const content = await fs.readFile('greeting.txt', 'utf8');
    return content;
};
module.exports = getGreeting; 