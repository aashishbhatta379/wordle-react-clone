# Publish this project as a public GitHub repository

This package cannot publish to your personal GitHub account without your authentication. From the project directory:

```bash
git init
git add .
git commit -m "Build React Wordle clone"
gh repo create wordle-react-clone --public --source=. --remote=origin --push
```

If GitHub CLI (`gh`) is not installed, create a new **public** repository at https://github.com/new, then run:

```bash
git remote add origin https://github.com/YOUR-USERNAME/wordle-react-clone.git
git branch -M main
git push -u origin main
```

Replace `YOUR-USERNAME`, confirm repository visibility is **Public**, and paste the resulting repository URL into the report before submission.
