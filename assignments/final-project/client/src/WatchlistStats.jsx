function WatchlistStats(props) {
  let stocks = props.stocks;
  let sectors = props.sectors;
  let totalUpside = 0;

  // add up the potential upside of each stock
  for (let stock of stocks) {
    let upside = (stock.targetPrice - stock.price) / stock.price * 100;

    totalUpside = totalUpside + upside;
  }

  let averageUpside = 0;

  // calculate the average upside of the displayed stocks
  if (stocks.length > 0) {
    averageUpside = totalUpside / stocks.length;
  }

  // round the average to two decimal places
  averageUpside = Math.floor(averageUpside * 100 + 0.5) / 100;

  // create a bar based on the number of stocks in a sector
  function makeBar(count) {
    let bar = "";
    let number = 0;

    // add one line for each stock
    while (number < count) {
      bar = bar + "|";
      number = number + 1;
    }

    return bar;
  }

  return (
    <div className="watchlist-stats">
      <h2>Watchlist Overview</h2>
      <p>Displayed Stocks: {stocks.length}</p>
      <p>Average Potential Upside: {averageUpside}%</p>

      <h3>Watchlist by Sector</h3>

      {/* display the number of stocks in each sector */}
      {
        sectors.map((sector) => (
          <div key={sector._id} className="sector-row">
            <p>{sector._id}: {sector.count}</p>
            <p className="sector-bar">{makeBar(sector.count)}</p>
          </div>
        ))
      }
    </div>
  )
}

export default WatchlistStats