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
const fileName = document.getElementById("file-name");
const currentImage = document.getElementById("current-image");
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

const updateWriteButtonState = () => {
  writeButton.disabled =
    titleInput.value.trim() === "" || contentInput.value.trim() === "";
};

const validateWriteForm = () => {
  removeErrorMessage();
  updateWriteButtonState();
};

const getFileNameFromUrl = (url) => {
  if (!url) return "";

  const pathname = new URL(url, window.location.origin).pathname;
  return decodeURIComponent(pathname.split("/").pop());
};

const getTemporaryPostImageUrl = (post) => {
  return post?.postImageUrl || post?.imageUrl || null;
};

const getTemporaryPostInfo = async () => {
  const data = await getTemporaryPost();
  if (data === undefined) {
    return;
  }

  // 임시 글이 없으면 화면 진입 시 빈 글을 생성
  if (data === null) {
    const createdPost = await postTemporaryPost("", "", null);
    temporary.id = createdPost?.id ?? createdPost?.temporaryPostId ?? null;
    return;
  }

  const postImageUrl = getTemporaryPostImageUrl(data);

  temporary.id = data?.id ?? data?.temporaryPostId ?? null;
  titleInput.value = data.title || "";
  contentInput.value = data.content || "";
  fileName.textContent =
    getFileNameFromUrl(postImageUrl) || "선택된 이미지 없음";

  if (postImageUrl) {
    currentImage.src = postImageUrl;
    currentImage.hidden = false;
  }

  validateWriteForm();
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
  if (data) temporary.id = data.id ?? data.temporaryPostId ?? null;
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
  validateWriteForm();

  if (writeButton.disabled) {
    return;
  }

  const title = titleInput.value;
  const content = contentInput.value;
  const file = fileInput.files[0] || null;

  if (title.trim().length === 0 || content.trim().length === 0) {
    return alert(returnMessage.POST_TITLE_CONTENT_REQUIRED);
  }
  const data = await postPost(title, content, file, temporary.id);

  if (data) {
    clearInterval(timer);
    window.location.href = `./post-detail.html?postId=${data.id}`;
  }
};

const handleFileInputChange = () => {
  const file = fileInput.files[0] || null;
  fileName.textContent = file ? file.name : "선택된 이미지 없음";

  if (file) {
    currentImage.src = URL.createObjectURL(file);
    currentImage.hidden = false;
  }

  upsertTemporaryPost();
};

document.addEventListener("DOMContentLoaded", () => {
  validateWriteForm();
  getTemporaryPostInfo();
});

writeButton.addEventListener("click", handleWriteButton);
titleInput.addEventListener("input", validateWriteForm);
contentInput.addEventListener("input", validateWriteForm);
fileInput.addEventListener("change", handleFileInputChange);
