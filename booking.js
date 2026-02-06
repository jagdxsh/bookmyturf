document.addEventListener("DOMContentLoaded", function () {

  const params = new URLSearchParams(window.location.search);
  const turf = params.get("turf");

  document.getElementById("turfName").innerText =
    turf ? "Turf: " + turf : "No turf received";

  document.getElementById("confirmBtn").addEventListener("click", async function () {

    const name = document.getElementById("username").value;

    if (name === "") {
      alert("Please enter your name");
      return;
    }

    // 🔹 Save booking in Supabase
    const { data, error } = await supabaseClient
      .from("bookings")
      .insert([
        {
          name: name,
          turf: turf
        }
      ]);

    if (error) {
      alert("Error saving booking ❌");
      console.log(error);
    } else {
      document.getElementById("message").innerText =
        `✅ Booking Confirmed, ${name}! See you on the turf!`;
    }

  });

});document.getElementById("confirmBtn").addEventListener("click", function () {
  alert("Button working");
});

