# dev 本地開發

- 連接埠：3000
- 可見度：公開

```json
{
  "scripts": {
    "dev": "nodemon index.js"
  }
}
```

## 線上部署 (SERVER)

```json
{
  "scripts": {
    "start": "node index.js"
  }
}
```

echo "# LINE-BOT-Test" >> README.md
git init
git add .
git commit -m "feat: add LINE BOT Chat"
git branch -M master
git remote add origin https://github.com/Chouwill/Chouwill-LINE-BOT-Test.gitgit push -u origin master
