// Deployment script for GitHub Pages
// This script helps prepare the repository for GitHub Pages deployment

const fs = require('fs');
const path = require('path');

// Create .nojekyll file to ensure GitHub Pages doesn't use Jekyll
fs.writeFileSync(path.join(__dirname, '.nojekyll'), '');

// Create GitHub Pages workflow
const workflow = `name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]
  pull_request:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Deploy to GitHub Pages
      uses: peaceiris/actions-gh-pages@v3
      with:
        github_token: \${{ secrets.GITHUB_TOKEN }}
        publish_dir: .`;

// Create .github/workflows directory if it doesn't exist
const workflowsDir = path.join(__dirname, '.github', 'workflows');
if (!fs.existsSync(workflowsDir)) {
    fs.mkdirSync(workflowsDir, { recursive: true });
}

// Write the workflow file
fs.writeFileSync(path.join(workflowsDir, 'deploy.yml'), workflow);

console.log('✅ GitHub Pages deployment setup complete!');
console.log('📝 Next steps:');
console.log('1. Commit and push these changes to GitHub');
console.log('2. Enable GitHub Pages in repository settings');
console.log('3. Select source as "GitHub Actions"');
console.log('4. Your site will be deployed at: https://[username].github.io/[repo-name]');
