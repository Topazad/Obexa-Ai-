// Smooth scroll to sections
function scrollToSection(id) {
    document.getElementById(id).scrollIntoView({ behavior: 'smooth' });
  }
  
  // Wallet Connect Logic
  const connectWalletBtn = document.getElementById("connectWalletBtn");
  
  async function connectWallet() {
    if (window.ethereum) {
      try {
        const accounts = await ethereum.request({ method: 'eth_requestAccounts' });
        const walletAddress = accounts[0];
        connectWalletBtn.textContent = "Connected ✅";
        connectWalletBtn.disabled = true;
        console.log("Wallet connected:", walletAddress);
        alert(`Wallet Connected: ${walletAddress}`);
      } catch (error) {
        console.error("Wallet connection error:", error);
        alert("Connection failed. Please try again.");
      }
    } else {
      alert("MetaMask not detected! Please install MetaMask.");
    }
  }
  
  connectWalletBtn.addEventListener("click", connectWallet);
  
  // Handle Contact Form (basic placeholder)
  document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Thank you for contacting OBEX AI! We'll get back to you soon.");
  });