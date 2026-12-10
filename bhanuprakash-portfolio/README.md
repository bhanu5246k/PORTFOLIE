# K. Bhanuprakash — Full-stack Portfolio

A responsive personal portfolio built with HTML, CSS, vanilla JavaScript, Node.js, Express, and MongoDB.

## Features

- Responsive portfolio sections: About, Skills, Projects, Experience, Education, and Contact.
- Projects are loaded from MongoDB through `GET /api/projects`.
- Contact form submissions are validated and saved to MongoDB through `POST /api/contact`.
- Starter project records are inserted automatically the first time the database is empty.
- Basic API health endpoint at `GET /api/health`.

## Requirements

- Node.js 18 or newer
- A MongoDB database (MongoDB Atlas free cluster works)

## Run locally

1. Extract the ZIP and open the project folder in a terminal.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file by copying `.env.example`.
4. Replace `MONGODB_URI` with your MongoDB connection string. In MongoDB Atlas, create a database user and allow your development IP address in Network Access.
5. Start the app:

   ```bash
   npm run dev
   ```

6. Visit `http://localhost:3000`.

The first successful database connection inserts the three resume projects if the projects collection is empty.

## MongoDB Atlas quick setup

1. Create a free cluster at https://www.mongodb.com/atlas.
2. Create a database user and password.
3. Under Network Access, allow the IP address from which your deployed app will connect. For a quick test you can temporarily allow `0.0.0.0/0`, but restrict this for production where possible.
4. Copy the Node.js connection string and place it in `MONGODB_URI`. URL-encode special characters in the database password.

## Deploy on Render

This project serves both frontend and backend from one Node web service.

1. Push this folder to a GitHub repository.
2. In Render, create **New + → Web Service** and connect the repository.
3. Set **Build Command** to `npm install`.
4. Set **Start Command** to `npm start`.
5. Add environment variables:
   - `MONGODB_URI` = your MongoDB Atlas connection string
   - `NODE_ENV` = `production`
6. Deploy. Render supplies the `PORT` environment variable automatically.

After deployment, test `/api/health` on your Render URL.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Service and database status |
| GET | `/api/projects` | Read portfolio projects |
| POST | `/api/contact` | Save a contact message |

Example contact payload:

```json
{
  "name": "Alex",
  "email": "alex@example.com",
  "subject": "Collaboration",
  "message": "I'd like to discuss a project."
}
```

## Customization

- Edit text and links in `public/index.html`.
- Update colors and layout in `public/styles.css` (`:root` variables are at the top).
- Change the initial project records in `server.js` (`starterProjects`).
- Project records can also be edited in MongoDB Atlas. The public API currently supports reading projects and creating contact messages; it does not expose public project-editing or message-reading routes.

## Before publishing

- Verify your phone number and social profile URLs in `public/index.html`.
- Add a real resume download only after placing your final PDF in `public/` and adding a link.
- Consider adding spam protection (rate limiting / CAPTCHA), server-side logging, and an admin-only project editor before production use.
- Never commit `.env` or expose your MongoDB credentials.
