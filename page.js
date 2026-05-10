// script.js

function calculateDonation(){

  // Inputs

  let name = document.getElementById("name").value;

  let amount = parseFloat(
    document.getElementById("amount").value
  );

  let support = parseFloat(
    document.getElementById("support").value
  );

  // Validation

  if(name === "" || isNaN(amount) || isNaN(support)){

    alert("Please fill all fields!");

    return;

  }

  // Calculation

  let extraAmount = (amount * support) / 100;

  let totalDonation = amount + extraAmount;

  // Output

  document.getElementById("result").innerHTML = `

    <h5>
      Thank You, ${name} 💙
    </h5>

    <p>
      Donation Amount: ₹${amount}
    </p>

    <p>
      Extra Support: ₹${extraAmount}
    </p>

    <h4>
      Total Donation: ₹${totalDonation}
    </h4>

  `;

}