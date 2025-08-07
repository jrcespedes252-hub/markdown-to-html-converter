const fs = require('fs');
const markdownit = require('markdown-it')();

const markdownFilePath = process.argv[2]; // input .md file
const htmlFilePath = process.argv[3]; // output .html file

if (!markdownFilePath || !htmlFilePath) {
    console.error('Usage: node convert.js <input.md> <output.html>');
    process.exit(1);
}

fs.readFile(markdownFilePath, 'utf8', (err, data) => {
    if (err) {
        console.error('Error reading Markdown file:', err);
        return;
    }

    const htmlBody = markdownit.render(data);

    const fullHtml = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Converted Markdown</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            max-width: 800px;
            margin: 2rem auto;
            padding: 2rem;
            background-color: #fefefe;
            line-height: 1.6;
            color: #333;
        }
        h1, h2, h3 {
            color: #2c3e50;
        }
        code, pre {
            background-color: #f4f4f4;
            padding: 0.5rem;
            border-radius: 4px;
            font-family: monospace;
        }
        a {
            color: #3498db;
            text-decoration: none;
        }
        a:hover {
            text-decoration: underline;
        }
        blockquote {
            margin-left: 0;
            padding-left: 1rem;
            border-left: 4px solid #ccc;
            color: #555;
        }
    </style>
</head>
<body>
${htmlBody}
</body>
</html>
`;

    fs.writeFile(htmlFilePath, fullHtml, 'utf8', (err) => {
        if (err) {
            console.error('Error writing HTML file:', err);
            return;
        }
        console.log('✅ Markdown converted to HTML with styles!');
    });
});