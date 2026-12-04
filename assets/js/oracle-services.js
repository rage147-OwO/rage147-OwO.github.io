const copyApi = document.getElementById("copy-api");
const copyNote = document.getElementById("copy-note");
const copyFeedback = document.getElementById("copy-feedback");

copyApi.hidden = false;
copyApi.addEventListener("click", async () => {
  const address = copyApi.dataset.address;
  try {
    await navigator.clipboard.writeText(address);
    copyNote.textContent = "API 주소 복사 완료";
    copyFeedback.textContent = "CLIProxyAPI 주소를 복사했습니다.";
  } catch {
    copyNote.textContent = address;
    copyFeedback.textContent = "표시된 API 주소를 복사해 주세요.";
  }
});
