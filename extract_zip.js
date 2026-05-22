const fs = require('fs');
const path = require('path');
const AdmZip = require('adm-zip');

const zipPath = `C:\\Users\\Usuário\\Desktop\\WhatSaaS v1.0.5\\codecanyon-61257201-whatsaas-multitenant-whatsapp-sales-support-chatbots-flow-builder-api-access\\whatsaas-v1.0.5.zip`;

console.log('Checking if zip file exists at:', zipPath);
if (!fs.existsSync(zipPath)) {
  console.error('Error: Zip file does not exist.');
  process.exit(1);
}

try {
  const zip = new AdmZip(zipPath);
  const zipEntries = zip.getEntries();
  console.log(`Zip file successfully opened. Total entries: ${zipEntries.length}`);

  console.log('\nAll entries in zip:');
  zipEntries.forEach(entry => {
    console.log(' -', entry.entryName);
  });

  // We want to search for components/dashboard, components/chat/utils, etc.
  const targetSubstrings = [
    'components/dashboard/',
    'components/chat/utils',
    'components/chat/CallModal',
    'components/templates/WhatsAppPreview'
  ];

  // Let's extract target directories to a temporary location or directly to the project!
  // Wait, let's extract them directly to a temporary folder inside the workspace first so we can verify.
  const tempExtractPath = path.join(__dirname, 'temp_extracted');
  console.log('\nExtracting matching entries to:', tempExtractPath);
  
  if (!fs.existsSync(tempExtractPath)) {
    fs.mkdirSync(tempExtractPath, { recursive: true });
  }

  let extractedCount = 0;
  zipEntries.forEach(entry => {
    const entryName = entry.entryName;
    // We are looking for anything in the source folder that contains components/dashboard or components/chat/utils
    // Note that the zip might have a top-level directory like "whatsaas-v1.0.5/" or similar.
    // Let's extract any file whose entry name ends with or contains components/dashboard/ or components/chat/utils
    if (entryName.includes('components/dashboard/') || entryName.includes('components/chat/utils')) {
      if (!entry.isDirectory) {
        // Find where components/ starts in the entryName
        const compIndex = entryName.indexOf('components/');
        if (compIndex !== -1) {
          const relativePath = entryName.substring(compIndex);
          const destPath = path.join(__dirname, relativePath);
          const destDir = path.dirname(destPath);
          
          if (!fs.existsSync(destDir)) {
            fs.mkdirSync(destDir, { recursive: true });
          }
          
          fs.writeFileSync(destPath, entry.getData());
          console.log(`Extracted: ${relativePath} -> ${destPath}`);
          extractedCount++;
        }
      }
    }
  });

  console.log(`\nSuccessfully extracted ${extractedCount} files directly to the project!`);

} catch (err) {
  console.error('An error occurred while reading the zip:', err);
}
