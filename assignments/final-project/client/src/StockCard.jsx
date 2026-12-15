import { useState } from 'react'
import StockForm from './StockForm.jsx'

function StockCard(props) {
  // keep track of whether the stock is being edited
  const [editing, setEditing] = useState(false);

  let stock = props.stock;

  // calculate the potential upside
  let upside = (stock.targetPrice - stock.price) / stock.price * 100;

  // round the upside to two decimal places
  upside = Math.floor(upside * 100 + 0.5) / 100;

  // remove the stock using its id
  function removeClicked() {
    props.onRemove(stock._id);
  }

  // open the edit form
  function editClicked() {
    setEditing(true);
  }

  // close the form without saving changes
  function cancelClicked() {
    setEditing(false);
  }

  // save the updated stock information
  async function saveChanges(updatedStock) {
    let saved = await props.onUpdate(stock._id, updatedStock);

    if (saved === true) {
      setEditing(false);
    }
  }

  let editForm = null;

  // only show the form when editing a stock
  if (editing === true) {
    editForm = (
      <div>
        <StockForm stock={stock} onSave={saveChanges} />
        <button onClick={cancelClicked}>Cancel</button>
      </div>
    );
  }

  return (
    <div className="stock-card">
      <h2>{stock.name} ({stock.ticker})</h2>
      <p>Sector: {stock.sector}</p>
      <p>Reference Price: ${stock.price}</p>
      <p>Target Price: ${stock.targetPrice}</p>
      <p>Potential Upside: {upside}%</p>
      <p>Research Notes: {stock.notes}</p>

      <button onClick={editClicked}>Edit</button>
      <button onClick={removeClicked}>Remove</button>

      {editForm}
    </div>
  )
}

export default StockCard