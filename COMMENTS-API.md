# Supabase comments setup

The comments page uses Supabase's REST API directly, so the static website can be hosted on GitHub Pages or another static host.

## 1. Create a Supabase project

Create a project in the [Supabase Dashboard](https://supabase.com/dashboard). From the project's **Connect** dialog or **Project Settings → API Keys**, copy the project URL and the public publishable key (or legacy anon key).

## 2. Create and secure the comments table

Open the project's **SQL Editor**, paste the contents of [`supabase-comments.sql`](./supabase-comments.sql), and run it. The script creates the table, enables row-level security, and grants visitors permission only to read and insert comments. Database constraints validate name and comment lengths.

Comments are public and appear immediately. The public key is intended for browser use; never use a `service_role` or secret key in website files. This basic policy does not provide spam prevention or moderation. Before using the form on a public production site, add CAPTCHA/rate limiting (for example with an Edge Function) and a review process if needed.

## 3. Connect the website

Set the project URL and public anon/publishable key in [`comments-config.js`](./comments-config.js):

```js
window.PAULINO_SUPABASE_URL = "https://your-project-id.supabase.co";
window.PAULINO_SUPABASE_ANON_KEY = "your-public-anon-or-publishable-key";
```

Save and deploy the site. Comments are fetched newest-first and limited to the latest 100. If the API is missing or fails, the page displays an error instead of claiming a comment was saved.

Each client should configure their own Supabase project URL and public key. Supabase applies the table's row-level-security policies to all requests.
