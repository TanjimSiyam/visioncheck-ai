VISIONCHECK AI — PHONE/GITHUB FLAT VERSION

এই version-এ কোনো folder নেই।

GitHub repository root-এ সরাসরি এই 4টি file upload করুন:
1. index.html
2. worker.js
3. wrangler.toml
4. SETUP-BANGLA.txt

তারপর Commit changes দিন।

IMPORTANT:
Cloudflare Worker deploy configuration may need the static asset directory to match your deployment layout. 
If the Cloudflare dashboard asks for a build/output directory, use the repository root and follow the included wrangler.toml.

API secrets:
SIGHTENGINE_API_USER
SIGHTENGINE_API_SECRET

এগুলো GitHub file-এ লিখবেন না। Cloudflare Worker Secrets-এ সেট করবেন।
