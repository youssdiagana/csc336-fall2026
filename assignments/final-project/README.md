https://stock-watchlist-p0bu.onrender.com/

Stock Watchlist

As a finance major and a analyst of the Student Managed Investment Fund (SMIF), I decided to build an application related to my interest. The website allows you to add, edit, and remove stocks, enter reference prices and price targets, and save research notes. It also calculates potential upside, displays stocks by sector, and allows users to filter their watchlist.

Going Deeper

I chose to do more MongoDB. I implemented filtering by sector and reference price using query operators, sorting by ticker, and aggregation using $group, $sum, and $sort to count stocks by sector and display the results visually.

Relevant files:
- `server/server.js` — MongoDB filtering, sorting, and aggregation.
- `client/src/StockFilter.jsx` — Sector and price filters.
- `client/src/WatchlistStats.jsx` — Sector visualization and summary statistics.
- `client/src/App.jsx` — Loading and updating data from the server.