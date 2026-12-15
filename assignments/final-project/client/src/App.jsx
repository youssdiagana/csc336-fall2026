import { useState, useEffect } from 'react'
import StockCard from './StockCard.jsx'
import WatchlistStats from './WatchlistStats.jsx'
import StockForm from './StockForm.jsx'
import StockFilter from './StockFilter.jsx'

function App() {
  // store the stock data and selected filters
  const [stocks, setStocks] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [sector, setSector] = useState("All");
  const [maxPrice, setMaxPrice] = useState("All");

  // load the watchlist when the page opens
  useEffect(() => {
    loadStocks("All", "All");
  }, []);

  // get stocks and sector data from the server
  async function loadStocks(selectedSector, selectedPrice) {
    let response = await fetch("/api/stocks?sector=" + selectedSector + "&maxPrice=" + selectedPrice);
    let stocks = await response.json();

    setStocks(stocks);

    let sectorResponse = await fetch("/api/sectors");
    let sectors = await sectorResponse.json();

    setSectors(sectors);
  }

  // send the new stock to the server
  async function addStock(newStock) {
    let response = await fetch("/api/stocks", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(newStock)
    });

    // reload the watchlist if the stock was saved
    if (response.ok) {
      await loadStocks(sector, maxPrice);
      return true;
    } else {
      alert("Could not add stock.");
      return false;
    }
  }

  // remove the selected stock
  async function removeStock(id) {
    let response = await fetch("/api/stocks/" + id, {
      method: "DELETE"
    });

    if (response.ok) {
      await loadStocks(sector, maxPrice);
    } else {
      alert("Could not remove stock.");
    }
  }

  // save changes made to an existing stock
  async function updateStock(id, updatedStock) {
    let response = await fetch("/api/stocks/" + id, {
      method: "PUT",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify(updatedStock)
    });

    if (response.ok) {
      await loadStocks(sector, maxPrice);
      return true;
    } else {
      alert("Could not update stock.");
      return false;
    }
  }

  // update the watchlist based on the selected filters
  async function filterStocks(selectedSector, selectedPrice) {
    setSector(selectedSector);
    setMaxPrice(selectedPrice);

    await loadStocks(selectedSector, selectedPrice);
  }

  return (
    <div>
      <h1>Stock Watchlist</h1>
      <p>Track and manage your investment ideas.</p>

      <WatchlistStats stocks={stocks} sectors={sectors} />

      <StockForm stock={null} onSave={addStock} />

      <StockFilter onFilter={filterStocks} />

      {/* display a card for each stock */}
      {
        stocks.map((stock) => (
          <StockCard
            key={stock._id}
            stock={stock}
            onRemove={removeStock}
            onUpdate={updateStock}
          />
        ))
      }
    </div>
  )
}

export default App