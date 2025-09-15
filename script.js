const API_KEY = "YOUR-API-KEY"; /// Paste your API key here. 
let explainBtn = document.querySelector("#explainBtn");

explainBtn.addEventListener("click", async () => {
   let code = document.getElementById("codeInput").value;
   let outputDiv = document.getElementById("output");

   outputDiv.innerHTML = "⌛ Explaining your code...";

   try {



   let response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`, {
        method: "POST",
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            "contents": [
      {
        "parts": [
          {
            "text": `Explain this JavaScript code in simple words: \n ${code}`
          }
        ]
      }
    ]
        }),
       });

       let data = await response.json();
   console.log(data);

   if(data.candidates){
      outputDiv.innerHTML = data.candidates[0].content.parts[0].text;
   }else{
      outputDiv.innerHTML = "No explanation received. Please try again.";
   }


   }
   catch(error) {
   outputDiv.innerHTML = "❌ Error: " + error.message;
   }


});