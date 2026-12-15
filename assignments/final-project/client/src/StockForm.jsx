function StockForm(props) {
  let heading = "Add a Stock";
  let buttonText = "Add Stock";
  let instructions = "Enter the stock information.";

  // change the form depending on whether a stock is being added or edited
  if (props.stock !== null) {
    heading = "Edit Stock";
    buttonText = "Save Changes";
    instructions = "Leave fields blank to keep existing values.";
  }

  // get the information entered in the form
  async function submitStock(e) {
    e.preventDefault();

    let form = e.target;

    let ticker = form.ticker.value.trim();
    let name = form.name.value.trim();
    let sector = form.sector.value;
    let price = form.price.value;
    let targetPrice = form.targetPrice.value;
    let notes = form.notes.value;

    // keep the original values if fields are left blank when editing
    if (props.stock !== null) {
      if (ticker === "") {
        ticker = props.stock.ticker;
      }

      if (name === "") {
        name = props.stock.name;
      }

      if (sector === "") {
        sector = props.stock.sector;
      }

      if (price === "") {
        price = props.stock.price;
      }

      if (targetPrice === "") {
        targetPrice = props.stock.targetPrice;
      }

      if (notes === "") {
        notes = props.stock.notes;
      }
    }

    // make sure the required information is entered
    if (ticker === "" || name === "" || sector === "") {
      alert("Please enter the stock information.");
      return;
    }

    // make sure both prices are greater than zero
    if (Number(price) <= 0 || Number(targetPrice) <= 0) {
      alert("Please enter valid prices.");
      return;
    }

    // create an object with the stock information
    let newStock = {
      ticker: ticker,
      name: name,
      sector: sector,
      price: Number(price),
      targetPrice: Number(targetPrice),
      notes: notes
    };

    // pass the stock information back to the parent component
    let saved = await props.onSave(newStock);

    // clear the form after saving
    if (saved === true) {
      form.ticker.value = "";
      form.name.value = "";
      form.sector.value = "";
      form.price.value = "";
      form.targetPrice.value = "";
      form.notes.value = "";
    }
  }

  return (
    <div className="stock-form">
      <h2>{heading}</h2>
      <p>{instructions}</p>

      <form onSubmit={submitStock}>

        <input name="ticker" placeholder="Ticker" />

        <input name="name" placeholder="Company Name" />

        <select name="sector">
          <option value="">Select Sector</option>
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

        <input name="price" type="number" min="0.01"
          step="0.01" placeholder="Reference Price" />

        <input name="targetPrice" type="number" min="0.01"
          step="0.01" placeholder="Target Price" />

        <textarea name="notes"
          placeholder="Research Notes"></textarea>

        <button type="submit">{buttonText}</button>

      </form>
    </div>
  )
}

export default StockForm