function handleclick() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || !password) {
    alert("Iltimos, bo'sh maydonni to'ldiring");
    return;
  }

  if (password.length < 8) {
    alert("Parol kamida 8 ta belgidan iborat bo'lsin")
    return
  } else {
    setTimeout(()=>{
      window.location.href = 'https://t.me/dasturlash_web07'
    }, 2000)
  }



  
}
