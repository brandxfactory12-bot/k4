import fs from 'fs';
import https from 'https';

const download = (url: string, dest: string) => {
  return new Promise<void>((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return download(response.headers.location as string, dest).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlink(dest, () => {});
      reject(err);
    });
  });
};

async function main() {
  await download("https://images.unsplash.com/photo-1581182800629-7d90925ad072?q=80&w=2940&auto=format&fit=crop", "./public/chefs.jpg");
  console.log("Download complete");
}

main();
