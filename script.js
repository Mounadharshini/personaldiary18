// Dark Mode Toggle
function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
  }
  
  // Save Personal Details to LocalStorage
  document.getElementById("detailsForm")?.addEventListener("submit", function(e) {
    e.preventDefault();
    const details = {
      name: document.getElementById("name").value,
      dob: document.getElementById("dob").value,
      address: document.getElementById("address").value,
      hobbies: document.getElementById("hobbies").value,
      favQuote: document.getElementById("favQuote").value
    };
    localStorage.setItem("userDetails", JSON.stringify(details));
    alert("Details Saved Successfully!");
  });
  
  // Load Personal Details in Profile Page
  window.addEventListener("load", function() {
    const details = JSON.parse(localStorage.getItem("userDetails"));
    if(details) {
      document.getElementById("displayName")?.innerText = details.name;
      document.getElementById("displayDob")?.innerText = "DOB: " + details.dob;
      document.getElementById("displayAddress")?.innerText = "Address: " + details.address;
      document.getElementById("displayHobbies")?.innerText = "Hobbies: " + details.hobbies;
      document.getElementById("displayQuote")?.innerText = details.favQuote;
    }
  });
  
  // Clear Data
  function clearAllData() {
    if(confirm("Are you sure you want to clear all data?")) {
      localStorage.clear();
      alert("All data cleared!");
      location.reload();
    }
  }
  
  // Export Diary Data
  function exportDiary() {
    const data = localStorage.getItem("userDetails");
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
  
    const a = document.createElement("a");
    a.href = url;
    a.download = "my-diary-backup.json";
    a.click();
    URL.revokeObjectURL(url);
  }
  
  // Import Diary Data
  function importDiary() {
    const input = document.createElement("input");
    input.type = "file";
    input.accept = ".json";
    input.onchange = (e) => {
      const file = e.target.files[0];
      if(file) {
        const reader = new FileReader();
        reader.onload = (e) => {
          localStorage.setItem("userDetails", e.target.result);
          alert("Backup Restored Successfully!");
          location.reload();
        };
        reader.readAsText(file);
      }
    };
    input.click();
  }
  
  // Scroll to Top Button
  const scrollTopBtn = document.createElement("button");
  scrollTopBtn.id = "scrollTopBtn";
  scrollTopBtn.innerHTML = "⬆";
  document.body.appendChild(scrollTopBtn);
  
  scrollTopBtn.onclick = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  window.onscroll = function() {
    if (document.documentElement.scrollTop > 100) {
      scrollTopBtn.style.display = "block";
    } else {
      scrollTopBtn.style.display = "none";
    }
  };
  
  // Loader Animation (optional)
  window.addEventListener("load", function() {
    const loader = document.querySelector(".loader-wrapper");
    if(loader) loader.style.display = "none";
  });
  