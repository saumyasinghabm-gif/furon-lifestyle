# FURON LIFESTYLE Website Starter

## Files
- `index.html` — page structure and website content
- `style.css` — colors, layout, responsive design and product illustrations
- `script.js` — mobile navigation, category selection and inquiry form demo
- `images/furon-logo.jpg` — the logo supplied in this chat

## Run locally
1. Extract the ZIP.
2. Open the `furon-lifestyle-website` folder.
3. Double-click `index.html` to preview it in your browser.

For a better workflow, open the folder in Visual Studio Code and use the Live Server extension.

## Before publishing
1. Replace the CSS-made illustrative product/lab visuals with the client's approved product and factory photos if available.
2. Verify all company details, manufacturing capabilities, certifications, and claims.
3. In `script.js`, replace `YOUR-EMAIL@example.com` with the client's real inquiry email.
4. The form currently opens an email draft using `mailto:`; it does not securely store or submit inquiries to a database. For a production form, connect a backend or a form service.
5. Add the client's real phone, address, social links, privacy policy and terms as needed.
6. The Google Fonts import requires an internet connection; system fallback fonts are provided.
# Docker

Build and start the website at `http://localhost:8080`:

```powershell
docker compose up -d --build
```

Check its status and logs:

```powershell
docker compose ps
docker compose logs website
```

Stop the local deployment:

```powershell
docker compose down
```

