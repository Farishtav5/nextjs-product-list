# what ever is inside app will be treated by app-router & routes will be created for that

# to avoid this we need to create a private folder, name stars with _, used for the utilities, components & constants  

# route grouping -> grouping of routes & skipping that common folder name, by adding (), check auth folder

# drawbacks of SSR
1. data from api must be loaded first before redering the html
2. server & client side should match, we need to load the JS for the entire page
3. hydartion process does it in one go one, no pauses (waterfall)

# SSG -> static site generation 
SSG means HTML is generated at build time, not on every user request.
Next.js decides it automatically for each route during next build what to generate, SSG or SSR
If the page renders using only information available at build time, the HTML is saved and served to everyone. That's SSG.
If the page needs information that only exists when a real request arrives, it can't be prerendered. Next.js marks it to render on the server for each request. That's SSR (dynamic).
In case of [...slug] & [id], bcz these are dynamic, it can't produce the HTML ahead of time. It renders when a request comes in, so it's SSR.

# When your Server Component page receives updated search parameters, it can fetch new data and return an updated UI. Its Client Components can also re-render, but they don't necessarily remount or lose their state.