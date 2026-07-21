import { getUserInfo, patchUserInfo, deleteUser } from "../API.js";
import { returnMessage } from "../constants.js";

const defaultImageUrl = "../../assets/images/defaultProfileImage.png";

const filePreview = document.getElementById("profile-image-preview");
const fileInput = document.getElementById("profile-image");
const emailLabel = document.getElementById("email");
const oldNicknameLabel = document.getElementById("old-nickname");
const nicknameInput = document.getElementById("nickname");
const nicknameError = document.getElementById("nickname-error");
const editButton = document.getElementById("edit-button");
const deleteAccountButton = document.getElementById("delete-account-button");
const deleteModal = document.getElementById("delete-modal");
const deleteReasonInput = document.getElementById("delete-reason");
const deleteModalButtons = document.getElementById("modal-buttons");
const toast = document.getElementById("toast");

document.addEventListener("DOMContentLoaded", () => {
  fetchUserInfo();
  validateNicknameInput();
  updateEditButtonState();
});

const fetchUserInfo = async () => {
  const data = await getUserInfo();
  if (data !== null) {
    emailLabel.textContent = data.email;
    oldNicknameLabel.textContent = "현재 닉네임: " + data.nickname;
    filePreview.src =
      data.profileImageUrl !== null ? data.profileImageUrl : defaultImageUrl;
  }
};

// help text 적용
const setErrorMessage = (errorElement, message) => {
  errorElement.textContent = message;
  errorElement.classList.toggle("is-visible", message !== "");
};

const nicknameValidation = (nickname) => {
  if (nickname === "") return returnMessage.SUCCESS;
  if (nickname.length > 10) return returnMessage.NICKNAME_LENGTH_INVALID;
  if (/\s/.test(nickname)) return returnMessage.NICKNAME_NOT_ALLOW_SPACE;
  return returnMessage.SUCCESS;
};

const validateNicknameInput = () => {
  setErrorMessage(nicknameError, nicknameValidation(nicknameInput.value));
};

const updateEditButtonState = () => {
  const hasNicknameValue = nicknameInput.value.trim() !== "";
  const hasSelectedFile = fileInput.files.length > 0;
  const hasNicknameError = nicknameError.textContent.trim() !== "";

  editButton.disabled =
    hasNicknameError || (!hasNicknameValue && !hasSelectedFile);
};

const handleFileInputChange = () => {
  const file = fileInput.files[0] || null;

  if (file) {
    filePreview.src = URL.createObjectURL(file);
  }

  updateEditButtonState();
};

const handleClickEditButton = async (event) => {
  validateNicknameInput();
  updateEditButtonState();

  if (editButton.disabled) {
    return;
  }

  const nickname = nicknameInput.value;
  const file = fileInput.files[0] || null;

  const data = await patchUserInfo(nickname, file);

  if (data) {
    toast.style.display = "flex";
    setTimeout(() => {
      toast.style.display = "none";
    }, 1500);
  }
};

const handleClickDeleteAccountButton = async () => {
  const reason = deleteReasonInput.value.trim();
  const isSuccess = await deleteUser(reason);
  if (isSuccess) {
    alert(returnMessage.USER_DELETE_SUCCESS);
    window.location.href = "../login/login.html";
  }
};

editButton.addEventListener("click", handleClickEditButton);
nicknameInput.addEventListener("input", () => {
  validateNicknameInput();
  updateEditButtonState();
});
fileInput.addEventListener("change", handleFileInputChange);
deleteAccountButton.addEventListener("click", () => {
  deleteModal.style.display = "flex";
});

deleteReasonInput.addEventListener("input", () => {
  const confirmButton = deleteModalButtons.querySelector("#confirm");
  if (deleteReasonInput.value.trim() !== "") {
    confirmButton.removeAttribute("disabled");
  } else confirmButton.setAttribute("disabled", "");
});

deleteModalButtons.addEventListener("click", () => {
  if (event.target.id === "confirm") handleClickDeleteAccountButton();
  else deleteModal.style.display = "none";
});
