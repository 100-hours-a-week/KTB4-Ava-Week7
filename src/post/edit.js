import { getPostDetail, patchPost } from "../API.js";
import { returnMessage } from "../constants.js";

const params = new URLSearchParams(window.location.search);
const postId = params.get("postId");
const backButton = document.getElementById("back-button");
const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const fileInput = document.getElementById("file");
const fileName = document.getElementById("file-name");
const editButton = document.getElementById("edit");
const fieldError = document.getElementById("field-error");

// help text 적용
const setErrorMessage = (message) => {
  fieldError.textContent = message;
  fieldError.classList.toggle("is-visible", message !== "");
};

const removeErrorMessage = () => {
  if (contentInput.value.trim() !== "" && titleInput.value.trim() !== "")
    setErrorMessage("");
  else setErrorMessage(returnMessage.POST_TITLE_CONTENT_REQUIRED);
};

const getFileNameFromUrl = (url) => {
  if (!url) return "";

  const pathname = new URL(url, window.location.origin).pathname;
  return decodeURIComponent(pathname.split("/").pop());
};

const fetchPostDetail = async () => {
  const data = await getPostDetail(postId);

  if (data !== null) {
    titleInput.value = data.title;
    contentInput.value = data.content;
    fileName.textContent = getFileNameFromUrl(data.imageUrl);
    removeErrorMessage();
  }
};

// 수정하기 버튼 클릭 핸들러
const handleClickEditButton = async () => {
  const title = titleInput.value;
  const content = contentInput.value;
  const file = fileInput.files[0] || null;

  const data = await patchPost(postId, title, content, file);
  if (data) {
    window.location.href = `./post-detail.html?postId=${postId}`;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  fetchPostDetail();
  backButton.href = `./post-detail.html?postId=${postId}`;
});

fileInput.addEventListener("change", () => {
  const file = fileInput.files[0] || null;
  fileName.textContent = file ? file.name : "";
});

titleInput.addEventListener("input", removeErrorMessage);
contentInput.addEventListener("input", removeErrorMessage);
editButton.addEventListener("click", handleClickEditButton);
