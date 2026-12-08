# Comments System Setup Guide

## What's Been Done

I've implemented a hybrid commenting system for your site:

### 1. **Old Disqus Comments → Static HTML** ✅
- Converted **471 comments** from your Disqus export to static HTML
- Added to **120 pages** (Pokemon chapters, blog posts, etc.)
- Comments are now permanently part of your site
- Styled to match your site's design with green gradient accents
- No external dependencies - comments load instantly

### 2. **New Comments → Giscus** ✅  
- Giscus commenting widget on every chapter, blog post, podcast episode and story page
- Uses GitHub Discussions (free, open-source, privacy-friendly)
- Comments are stored in your GitHub repository
- Supports reactions, markdown, code blocks
- Dark/light theme auto-switching

## Pages With Comments

Comments have been added to:
- Every Pokemon chapter and extra page
- Every blog post
- Every Rationally Writing episode
- Guardian, HPMOR Remix, Hearts and Minds, Because Prophecy

## How to Complete the Giscus Setup

All Giscus settings now live in one file, `comments.js`. Every page with
comments loads it, so nothing has to be edited page by page.

1. **Discussions**: already enabled on the repo.
2. **Install the Giscus app**: https://github.com/apps/giscus → Install →
   "Only select repositories" → `daystareld/daystareld.github.io`.
3. **Create a "Comments" category**: repo → Discussions → the pencil next to
   Categories → New category. Name it `Comments` and choose the
   **Announcement** format (only you and Giscus can start threads there,
   which stops people opening random discussions).
4. **Get the category ID**: on https://giscus.app enter the repo, pick the
   `Comments` category, and copy `data-category-id` (starts with `DIC_`).
5. Put it in `comments.js` in place of `REPLACE_WITH_CATEGORY_ID`.
   (`repoId` is already filled in.)

## Adding comments to a new page

Paste this just before `</main>`:

```html
<div class="new-comments-section">
    <h2 class="comments-title">Leave a Comment</h2>
    <p class="comments-note">Comments use GitHub Discussions, so you'll need a free GitHub account to post.</p>
    <div class="giscus"></div>
    <script src="/comments.js" defer></script>
</div>
```

## Testing

1. Start local server: `python -m http.server 8000`
2. Visit any page with comments, like: http://localhost:8000/pokemon/8/
3. You should see:
   - **Old comments** at the top (static HTML, always visible)
   - **Giscus widget** below (for new comments, requires GitHub login)

## What Visitors Will Experience

1. **Scroll to bottom** of any chapter/post
2. **See old comments** preserved from your WordPress site
3. **Click "Leave a Comment"** to add new comments via Giscus
4. **Sign in with GitHub** (one-time, secure)
5. **Write comment** using markdown, emojis, etc.
6. **Comment appears** in your GitHub Discussions AND on the page

## Benefits

✅ **No data loss** - Old comments preserved forever  
✅ **Free** - No monthly costs  
✅ **Privacy-friendly** - No tracking, open-source  
✅ **Git-based** - Comments backed up in your repo  
✅ **Spam protection** - GitHub login required  
✅ **Moderation** - You control all discussions  
✅ **Fast** - Lazy loading, won't slow down your site  

## Alternative: Static-Only Comments

If you prefer NOT to have new comments:
- Simply delete the Giscus sections from the pages
- Keep only the static old comments
- No setup needed!

## Questions?

- Giscus docs: https://giscus.app
- GitHub Discussions: https://docs.github.com/en/discussions
- To add comments to pages that don't have them yet, just ask!

