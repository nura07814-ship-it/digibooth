const video = document.getElementById('video');
const canvas = document.getElementById('canvas');
const context = canvas.getContext('2d');

let filters = ['none', 'grayscale(100%)', 'sepia(100%)', 'invert(100%)', 'contrast(150%)'];
let currentFilter = 0;

// Aktifkan kamera
navigator.mediaDevices.getUserMedia({ video: true })
  .then(stream => {
    video.srcObject = stream;
  })
  .catch(err => {
    alert("Kamera tidak bisa diakses: " + err);
  });

// Ambil foto
function takePhoto() {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  // Tambahkan filter
  context.filter = filters[currentFilter];
  context.drawImage(video, 0, 0, canvas.width, canvas.height);

  // Tambahkan overlay digicam (timestamp)
  context.font = "16px Arial";
  context.fillStyle = "white";
  const now = new Date().toLocaleString();
  context.fillText(now, 10, canvas.height - 10);

  // Auto-download
  const link = document.createElement('a');
  link.download = `photo_${Date.now()}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// Ganti filter
function changeFilter() {
  currentFilter = (currentFilter + 1) % filters.length;
  video.style.filter = filters[currentFilter];
}
