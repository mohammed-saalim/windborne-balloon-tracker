# WindBorne Systems Application Submission

## How to Submit

Once you've deployed your site, make a POST request to:
`https://windbornesystems.com/career_applications.json`

## Option 1: Using PowerShell (Windows)

```powershell
$body = @{
    career_application = @{
        name = "Your Full Name"
        email = "your.email@example.com"
        role = "Junior Web Developer"
        notes = "I thrive in collaborative environments and love turning complex data into intuitive visualizations. I chose OpenWeather API because combining WindBorne's real-time balloon positions with meteorological context demonstrates how distributed atmospheric sensing can fill gaps in traditional weather observation networks."
        submission_url = "https://YOUR_USERNAME.github.io/windborne-balloon-constellation/"
        portfolio_url = "https://github.com/YOUR_USERNAME/your-best-project"
        resume_url = "https://drive.google.com/file/d/YOUR_RESUME_ID/view"
    }
} | ConvertTo-Json

$headers = @{
    "Content-Type" = "application/json"
}

$response = Invoke-WebRequest -Uri "https://windbornesystems.com/career_applications.json" -Method Post -Body $body -Headers $headers

Write-Host "Status Code: $($response.StatusCode)"
Write-Host "Response: $($response.Content)"
```

## Option 2: Using cURL (Linux/Mac/Windows)

```bash
curl -X POST https://windbornesystems.com/career_applications.json \
  -H "Content-Type: application/json" \
  -d '{
    "career_application": {
      "name": "Your Full Name",
      "email": "your.email@example.com",
      "role": "Junior Web Developer",
      "notes": "I thrive in collaborative environments and love turning complex data into intuitive visualizations. I chose OpenWeather API because combining WindBorne's real-time balloon positions with meteorological context demonstrates how distributed atmospheric sensing can fill gaps in traditional weather observation networks.",
      "submission_url": "https://YOUR_USERNAME.github.io/windborne-balloon-constellation/",
      "portfolio_url": "https://github.com/YOUR_USERNAME/your-best-project",
      "resume_url": "https://drive.google.com/file/d/YOUR_RESUME_ID/view"
    }
  }'
```

## Option 3: Using JavaScript (in browser console or Node.js)

```javascript
fetch('https://windbornesystems.com/career_applications.json', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    career_application: {
      name: "Your Full Name",
      email: "your.email@example.com",
      role: "Junior Web Developer",
      notes: "I thrive in collaborative environments and love turning complex data into intuitive visualizations. I chose OpenWeather API because combining WindBorne's real-time balloon positions with meteorological context demonstrates how distributed atmospheric sensing can fill gaps in traditional weather observation networks.",
      submission_url: "https://YOUR_USERNAME.github.io/windborne-balloon-constellation/",
      portfolio_url: "https://github.com/YOUR_USERNAME/your-best-project",
      resume_url: "https://drive.google.com/file/d/YOUR_RESUME_ID/view"
    }
  })
})
.then(response => {
  console.log('Status:', response.status);
  return response.json();
})
.then(data => console.log('Response:', data))
.catch(error => console.error('Error:', error));
```

## Before Submitting - Checklist

- [ ] **Deployed** your site to a public URL
- [ ] **Tested** the live site (all features work)
- [ ] **Filled in** all required fields above:
  - [ ] Your name
  - [ ] Your email
  - [ ] Your submission URL (the live site)
  - [ ] Your portfolio URL (a project you're proud of)
  - [ ] Your resume URL (Google Drive, Dropbox, etc.)
- [ ] **Customized** the "notes" field with your own collaboration strength
- [ ] **Verified** response status code is `200`

## Notes Field Tips

The "notes" field should contain:
1. **Your collaboration strength** (one sentence about what makes you good to work with)
2. **Why you chose the external API** (one sentence explaining your choice)

Example:
> "I excel at breaking down complex problems and communicating technical concepts clearly to both technical and non-technical team members. I chose OpenWeather API because combining real-time balloon positions with meteorological context creates a powerful demonstration of how distributed atmospheric sensing fills critical gaps in global weather observation networks, which directly aligns with WindBorne's mission."

## Portfolio URL

This should be a **single project** you're proud of (not a portfolio website):
- A GitHub repository of a project you built
- A live app you created
- An open-source contribution
- Anything that showcases your passion and skills

## Resume URL

Upload your resume to:
- Google Drive (make sure it's set to "Anyone with the link can view")
- Dropbox
- Your personal website
- GitHub (as a PDF in a repository)

## Success!

If you get **status code 200**, your application was successfully submitted! 🎉

WindBorne Systems commits to responding to all complete submissions, usually within a day or two.

Good luck! 🚀

