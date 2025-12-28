// server/test-login.js
const fetch = require('node-fetch');

async function testLogin() {
  console.log("... Attempting to Login as Rahul ...");

  try {
    const response = await fetch('http://localhost:4000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: "rahul.test5@example.com", // This must match the email you registered earlier
        password: "securePassword123"
      })
    });

    const data = await response.json();
    console.log("\nServer Response:", data);
    
    if (data.token) {
        console.log("\n✅ SUCCESS: Received Security Token!");
        console.log("   User Serology Status:", data.user.serology);
    } else {
        console.log("\n❌ FAILED: No token received.");
    }

  } catch (error) {
    console.error("Test Failed:", error);
  }
}

testLogin();