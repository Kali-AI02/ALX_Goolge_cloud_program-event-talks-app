const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, 'src');
const dataDir = path.join(__dirname, 'data');
const distDir = path.join(__dirname, 'dist');

// Ensure dist directory exists
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// Read source files
const htmlContent = fs.readFileSync(path.join(srcDir, 'index.html'), 'utf8');
const cssContent = fs.readFileSync(path.join(srcDir, 'style.css'), 'utf8');
const scriptContent = fs.readFileSync(path.join(srcDir, 'script.js'), 'utf8');
const talkData = fs.readFileSync(path.join(dataDir, 'talks.json'), 'utf8');

// Inject CSS
let finalHtml = htmlContent.replace(
    '<!-- CSS will be injected here -->',
    `<style>${cssContent}</style>`
);

// Inject Talk Data and JavaScript
// The scriptContent will reference window.TALK_DATA
finalHtml = finalHtml.replace(
    '<!-- Talk data and JavaScript will be injected here -->',
    `
    <script>
        window.TALK_DATA = ${talkData};
    </script>
    <script>${scriptContent}</script>
    `
);

// Write to dist
fs.writeFileSync(path.join(distDir, 'index.html'), finalHtml, 'utf8');

console.log('Successfully built dist/index.html');
