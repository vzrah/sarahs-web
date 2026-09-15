const fs = require('fs');
const path = require('path');

// 1. Set your PNG filename here
const imageName = '1.png';

try {
  const filePath = path.join(__dirname, imageName);

  // Verify the file actually exists before running
  if (!fs.existsSync(filePath)) {
    throw new Error(
      `Could not find "${imageName}" in this folder. Double check the spelling!`,
    );
  }

  // 2. Read the PNG image file
  const imageBuffer = fs.readFileSync(filePath);
  const base64String = imageBuffer.toString('base64');

  // 3. Format into a complete PNG Data URL
  // PNG supports transparency, so alpha/transparency will be preserved
  const imageLink = `data:image/png;base64,${base64String}`;

  // 4. Save the formatted link to your text file
  const outputPath = path.join(__dirname, 'base64-result.txt');
  fs.writeFileSync(outputPath, imageLink, 'utf8');

  // 5. Calculate and print out statistics
  const fileSizeBytes = fs.statSync(filePath).size;
  const fileSizeMB = (fileSizeBytes / (1024 * 1024)).toFixed(2);
  const charLength = imageLink.length;

  console.log('=== SUCCESS ===');
  console.log(`Original Image Size : ${fileSizeMB} MB`);
  console.log(
    `Total Text Length   : ${charLength.toLocaleString()} characters`,
  );
  console.log('--------------------------------------------------');
  console.log('Open "base64-result.txt" in VS Code to get your code.');

  if (charLength > 2000000) {
    console.log('\n⚠️ WARNING: Your string is over 2,000,000 characters.');
    console.log(
      'Browsers may have trouble rendering very large Base64 strings.',
    );
  } else {
    console.log('\n✅ Your PNG Base64 string looks good!');
  }
} catch (error) {
  console.error('❌ Error:', error.message);
}
