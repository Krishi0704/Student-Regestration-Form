/**
 * GitHub Repository File Updater Script
 * Uploads/Replaces all project files in Krishi0704/Student-Regestration-Form via GitHub REST API
 */

const fs = require('fs');
const path = require('path');

const REPO_OWNER = 'Krishi0704';
const REPO_NAME = 'Student-Regestration-Form';
const BRANCH = 'main';

// Get token from arguments or environment
const GITHUB_TOKEN = process.argv[2] || process.env.GITHUB_TOKEN;

if (!GITHUB_TOKEN) {
    console.error("❌ Error: GitHub Token missing.");
    console.log("Usage: node push_to_github.js <YOUR_GITHUB_PERSONAL_ACCESS_TOKEN>");
    process.exit(1);
}

const FILES_TO_SYNC = [
    'package.json',
    'vercel.json',
    'server.js',
    'index.html',
    'style.css',
    'script.js',
    '.gitignore',
    '.env.example',
    'README.md',
    'api/index.js',
    'public/index.html',
    'public/style.css',
    'public/script.js'
];

async function getFileSha(filePath) {
    try {
        const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${filePath}?ref=${BRANCH}`;
        const res = await fetch(url, {
            headers: {
                'Authorization': `Bearer ${GITHUB_TOKEN}`,
                'Accept': 'application/vnd.github.v3+json',
                'User-Agent': 'NodeJS-Uploader'
            }
        });
        if (res.ok) {
            const data = await res.json();
            return data.sha;
        }
    } catch (e) {
        // file doesn't exist
    }
    return null;
}

async function uploadFile(relativeFilePath) {
    const fullPath = path.join(__dirname, relativeFilePath);
    if (!fs.existsSync(fullPath)) {
        console.log(`⚠️ Skipping ${relativeFilePath} (File not found locally)`);
        return;
    }

    const contentBuffer = fs.readFileSync(fullPath);
    const base64Content = contentBuffer.toString('base64');
    const existingSha = await getFileSha(relativeFilePath);

    const payload = {
        message: `Update ${relativeFilePath} for Vercel deployment`,
        content: base64Content,
        branch: BRANCH
    };

    if (existingSha) {
        payload.sha = existingSha;
    }

    const url = `https://api.github.com/repos/${REPO_OWNER}/${REPO_NAME}/contents/${relativeFilePath}`;
    const res = await fetch(url, {
        method: 'PUT',
        headers: {
            'Authorization': `Bearer ${GITHUB_TOKEN}`,
            'Accept': 'application/vnd.github.v3+json',
            'Content-Type': 'application/json',
            'User-Agent': 'NodeJS-Uploader'
        },
        body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (res.ok) {
        console.log(`✅ Successfully updated: ${relativeFilePath}`);
    } else {
        console.error(`❌ Failed to update ${relativeFilePath}:`, data.message);
    }
}

async function run() {
    console.log(`🚀 Starting GitHub update for ${REPO_OWNER}/${REPO_NAME}...`);
    for (const file of FILES_TO_SYNC) {
        await uploadFile(file);
    }
    console.log(`\n🎉 All files have been processed! Check: https://github.com/${REPO_OWNER}/${REPO_NAME}`);
}

run();
