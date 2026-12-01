let formElement = document.querySelector("#formElement");

formElement.addEventListener("submit", async (e) => {
    // stops the form reload, so data can be sent w fetch
    e.preventDefault();

   // console.log("Form Submitted");

   let foodInput = document.querySelector("#foodInput")
   let userInput = document.querySelector("#userInput")

   //put the data in an object and send it in the body of a POST request
    let dataFromFrontEnd = {
        food: foodInput.value,
        user: userInput.value
   }

    let response = await fetch("/food", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(dataFromFrontEnd)
   })

//    let jsonFromServer = await response.json();
//    console.log(jsonFromServer.message);
});