let net;
let uploadedImage;

// Load MobileNet model when page loads
async function loadModel() {
  document.getElementById("result").innerText = "Loading model...";
  net = await mobilenet.load();
  document.getElementById("result").innerText = "Model loaded ✅";
}
loadModel();

// Preview uploaded image
document.getElementById("imageUpload").addEventListener("change", function(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      document.getElementById("preview").innerHTML = `<img id="uploadedImage" src="${e.target.result}">`;
    };
    reader.readAsDataURL(file);
  }
});

// Classify image
async function classifyImage() {
  const image = document.getElementById("uploadedImage");
  if (!image) {
    alert("Please upload an image first!");
    return;
  }
  const result = await net.classify(image);
  document.getElementById("result").innerText = 
    `Prediction: ${result[0].className} \n Confidence: ${(result[0].probability * 100).toFixed(2)}%`;
}
