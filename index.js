require('dotenv').config()

const express = require('express')

const app = express()

const port = 3000

const githubData = {
    
  "login": "Sa763200",
  "id": 207215999,
  "node_id": "U_kgDODFndfw",
  "avatar_url": "https://avatars.githubusercontent.com/u/207215999?v=4",
  "gravatar_id": "",
  "url": "https://api.github.com/users/Sa763200",
  "html_url": "https://github.com/Sa763200",
  "followers_url": "https://api.github.com/users/Sa763200/followers",
  "following_url": "https://api.github.com/users/Sa763200/following{/other_user}",
  "gists_url": "https://api.github.com/users/Sa763200/gists{/gist_id}",
  "starred_url": "https://api.github.com/users/Sa763200/starred{/owner}{/repo}",
  "subscriptions_url": "https://api.github.com/users/Sa763200/subscriptions",
  "organizations_url": "https://api.github.com/users/Sa763200/orgs",
  "repos_url": "https://api.github.com/users/Sa763200/repos",
  "events_url": "https://api.github.com/users/Sa763200/events{/privacy}",
  "received_events_url": "https://api.github.com/users/Sa763200/received_events",
  "type": "User",
  "user_view_type": "public",
  "site_admin": false,
  "name": null,
  "company": null,
  "blog": "",
  "location": null,
  "email": null,
  "hireable": null,
  "bio": null,
  "twitter_username": null,
  "public_repos": 3,
  "public_gists": 0,
  "followers": 0,
  "following": 0,
  "created_at": "2025-04-11T13:48:54Z",
  "updated_at": "2025-08-15T03:38:06Z"
}

app.get('/', (req, res) => {
  res.send('saurabh kushwaha!')
})

app.get('/twitter' , (req, res) => {
    res.send('saurabhdotcom')
})

app.get('/login' , (req, res) => {
     res.send('<h1>login at my website </h1>')
})

app.get('/youtube' , (req, res) => {
    res.send('<h2>saurabh kushwaha you tube channel</h2>')
})

app.get('/github' , (req , res) => {
    res.json(githubData)
})


app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${port}`)
})
