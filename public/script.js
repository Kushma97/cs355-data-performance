async function loadHits(pageID) {
  const response = await fetch(`/hits/${pageID}`);
  const data = await response.json();
  document.getElementById("hits").innerText = data.hits;
}