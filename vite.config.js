import process from 'node:process'
import { Buffer } from 'node:buffer'
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

function localApiPlugin() {
  return {
    name: 'local-vercel-api',
    configureServer(server) {
      const env = loadEnv(server.config.mode, process.cwd(), '');
      for (const [key, val] of Object.entries(env)) {
        if (!(key in process.env)) {
          process.env[key] = val;
        }
      }

      server.middlewares.use(async (req, res, next) => {
        const urlPath = req.url?.split('?')[0];
        if (urlPath !== '/api/apply' && urlPath !== '/api/contact') {
          return next();
        }

        try {
          const chunks = [];
          for await (const chunk of req) {
            chunks.push(chunk);
          }
          const rawBody = Buffer.concat(chunks).toString('utf8');
          if (rawBody) {
            try {
              req.body = JSON.parse(rawBody);
            } catch {
              req.body = {};
            }
          } else {
            req.body = {};
          }

          const hasResendKey =
            Boolean(process.env.RESEND_API_KEY) &&
            process.env.RESEND_API_KEY !== 're_your_api_key_here';

          const vercelRes = {
            statusCode: 200,
            status(code) {
              this.statusCode = code;
              return this;
            },
            json(payload) {
              if (!hasResendKey && this.statusCode === 500 && payload?.success === false) {
                const { resumeAttachment, ...safeBody } = req.body || {};
                console.log(`[local-vercel-api] Dev mock 200 for ${urlPath} (RESEND_API_KEY not set):`, {
                  ...safeBody,
                  resumeAttachment: resumeAttachment
                    ? { filename: resumeAttachment.filename, size: resumeAttachment.size }
                    : undefined
                });
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(
                  JSON.stringify({
                    success: true,
                    message: 'Dev mode: submission received and logged locally (RESEND_API_KEY not set).',
                    confirmationEmailSent: false
                  })
                );
                return;
              }
              res.statusCode = this.statusCode;
              res.setHeader('Content-Type', 'application/json');
              res.end(JSON.stringify(payload));
            },
            setHeader(name, value) {
              res.setHeader(name, value);
            }
          };

          const mod = await server.ssrLoadModule(`.${urlPath}.js`);
          await mod.default(req, vercelRes);
        } catch (err) {
          console.error(`Local API error (${urlPath}):`, err);
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json');
          res.end(JSON.stringify({ success: false, message: 'Local API handler failed.' }));
        }
      });
    }
  };
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), localApiPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('gsap')) {
              return 'vendor-gsap';
            }
            if (id.includes('framer-motion')) {
              return 'vendor-framer';
            }
            return 'vendor'; // react, react-dom, react-router-dom, etc.
          }
        }
      }
    }
  }
})
