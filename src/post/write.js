import { returnMessage } from "../constants.js";
import {
  postPost,
  getTemporaryPost,
  postTemporaryPost,
  patchTemporaryPost,
} from "../API.js";

const writeButton = document.getElementById("write");
const titleInput = document.getElementById("post-title");
const contentInput = document.getElementById("post-content");
const fileInput = document.getElementById("post-image");
const fieldError = document.getElementById("field-error");
const temporary = { id: null };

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

const getTemporaryPostInfo = async () => {
  const data = await getTemporaryPost();
  if (data !== null) {
    temporary.id = data?.id;
    titleInput.value = data.title;
    contentInput.value = data.content;
    removeErrorMessage();
  }
};

// 제목 검증
const titleValidate = (title) => {
  const regex = /^.{26}$/;
  return regex.test(title);
};

// 게시글 임시저장
const writeTemporaryPost = async () => {
  const title = titleInput.value;
  const content = contentInput.value;
  const file = fileInput.files[0] || null;
  const data = await postTemporaryPost(title, content, file);
  if (data) temporary.id = data.id;
};

// 게시글 임시저장 수정
const updateTemporaryPost = async () => {
  const title = titleInput.value;
  const content = contentInput.value;
  const file = fileInput.files[0] || null;

  const data = await patchTemporaryPost(title, content, file, temporary.id);
};

const upsertTemporaryPost = () => {
  if (temporary.id === null) {
    writeTemporaryPost();
  } else {
    updateTemporaryPost();
  }
};

const timer = setInterval(upsertTemporaryPost, 30000);

const handleWriteButton = async () => {
  const title = titleInput.value;
  const content = contentInput.value;
  const file = fileInput.files[0] || null;

  if (title.length === 0 && content.length === 0) {
    return alert(returnMessage.POST_TITLE_CONTENT_REQUIRED);
  }
  const data = await postPost(title, content, file, temporary.id);

  if (data) {
    clearInterval(timer);
    window.location.href = `./post-detail.html?postId=${data.id}`;
  }
};

document.addEventListener("DOMContentLoaded", () => {
  getTemporaryPostInfo();
});

writeButton.addEventListener("click", handleWriteButton);
titleInput.addEventListener("input", removeErrorMessage);
contentInput.addEventListener("input", removeErrorMessage);
fileInput.addEventListener("change", upsertTemporaryPost);
