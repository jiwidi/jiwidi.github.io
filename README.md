# jaimefh.com

Run `npm ci`, then `npm run dev`. Use Node 22.20 or later.
Run `npm test` and `npm run build` before a release.

GitHub Actions checks pull requests. After a merge to `master`, it copies the original photos to the private R2 bucket `jaimefh-originals`.
It then deploys the `jaimefh` Worker and the static files. The gallery links to the original files on the same domain.
The Worker serves only photos in the current manifest. The upload keeps older files in R2.

The GitHub environment `cloudflare` permits deployments from `master` only. It holds the account ID and the credentials for this Worker and bucket.
Cloudflare manages the custom domain and the www redirect. To repeat a deployment, run the Cloudflare workflow on `master`.
