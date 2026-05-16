let imgBox = document.getElementById("imgBox");
let qrImg = document.getElementById("QRimage");
let qrtext = document.getElementById("qrText");

function generateQR() {
  if (qrtext.value.length > 0) {
    qrImg.src = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(qrtext.value)}`;
    imgBox.classList.add('show-img');
  } else {
    qrtext.classList.add('error');
    setTimeout(() => {
      qrtext.classList.remove('error');
    }, 1000);
  }
}


function shareQR() {
  const qrUrl = qrImg.src;

  if (!qrUrl || qrUrl === window.location.href) {
    alert("Please generate a QR code first!");
    return;
  }

  if (navigator.share) {
    navigator.share({
      title: "My QR Code",
      text: "Here is a QR code I generated!",
      url: qrUrl
    })
    .then(() => console.log("QR Code shared successfully"))
    .catch((error) => console.error("Error sharing:", error));
  } else {
    alert("Sharing not supported on this browser.");
  }
}

