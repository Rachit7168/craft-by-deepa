const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const links = [
  "https://www.instagram.com/p/DamqSQAqfIr/",
  "https://www.instagram.com/p/DaaN4SeqA8G/",
  "https://www.instagram.com/p/DaHhXjdq203/",
  "https://www.instagram.com/p/DaKrflzCpvj/",
  "https://www.instagram.com/p/DaKrSNNijoE/"
];

const destDir = path.join(__dirname, 'public', 'instagram');
if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

function fetchImageInfo(url, index) {
  try {
    const cmd = `curl -s -A "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" "${url}"`;
    const html = execSync(cmd).toString();
    const match = html.match(/<meta property="og:image" content="(.*?)"/);
    if (match && match[1]) {
      let imgUrl = match[1].replace(/&amp;/g, '&');
      return { id: `ig_${index + 1}`, link: url, imgUrl };
    }
  } catch (e) {
    console.error("Error running curl", e);
  }
  return null;
}

function run() {
  const posts = [];
  for (let i = 0; i < links.length; i++) {
    console.log(`Fetching data for ${links[i]}...`);
    const info = fetchImageInfo(links[i], i);
    if (info) {
      const ext = info.imgUrl.split('?')[0].split('.').pop() || 'jpg';
      const filename = `${info.id}.${ext}`;
      const destPath = path.join(destDir, filename);
      console.log(`Downloading image to ${filename}`);
      try {
        execSync(`curl -s -o "${destPath}" "${info.imgUrl}"`);
        posts.push({
          id: info.id,
          link: info.link,
          image: `/instagram/${filename}`
        });
      } catch (e) {
        console.error("Failed to download", filename);
      }
    } else {
      console.log(`Could not find og:image for ${links[i]}`);
    }
  }
  fs.writeFileSync(path.join(__dirname, 'src', 'instagram_data.json'), JSON.stringify(posts, null, 2));
  console.log('Done!');
}

run();
