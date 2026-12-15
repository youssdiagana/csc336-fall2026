function StockFilter(props) {
  // get the filters selected by the user
  function filterClicked(e) {
    e.preventDefault();

    let sector = e.target.sector.value;
    let maxPrice = e.target.maxPrice.value;

    // send the selected filters back to App
    props.onFilter(sector, maxPrice);
  }

  return (
    <div className="stock-filter">
      <form onSubmit={filterClicked}>

        <label>Filter by Sector: </label>

        <select name="sector">
          <option>All</option>
          <option>Technology</option>
          <option>Financials</option>
          <option>Healthcare</option>
          <option>Consumer Staples</option>
          <option>Consumer Discretionary</option>
          <option>Energy</option>
          <option>Industrials</option>
          <option>Materials</option>
          <option>Utilities</option>
          <option>Real Estate</option>
          <option>Communication Services</option>
        </select>

        <label>Reference Price: </label>

        <select name="maxPrice">
          <option value="All">Any Price</option>
          <option value="100">Under $100</option>
          <option value="250">Under $250</option>
          <option value="500">Under $500</option>
        </select>

        <button type="submit">Filter</button>

      </form>
    </div>
  )
}

export default StockFilter