<script>
  document.addEventListener("DOMContentLoaded", function() {
    const dropdown = document.querySelector(".dropdown");
    const button = dropdown.querySelector(".dropbtn");

    button.addEventListener("click", function(e) {
      e.preventDefault(); 
      dropdown.classList.toggle("active");
    });

    // Close when clicking outside
    document.addEventListener("click", function(e) {
      if (!dropdown.contains(e.target)) {
        dropdown.classList.remove("active");
      }
    });
  });
</script>