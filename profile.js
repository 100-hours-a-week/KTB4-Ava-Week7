import { getUserInfo, patchUserInfo, deleteUser } from "../API.js";
import { returnMessage } from "../constants.js";

const defaultImageUrl = "../../assets/images/defaultProfileImage.png";

const filePreview = document.getElementById("profile-image-preview");
const fileInput = document.getElementById("profile-image");
const emailLabel = document.getElementById("email");
const oldNicknameLabel = document.getElementById("old-nickname");
const nicknameInput = document.getElementById("nickname");
const editButton = document.getElementById("edit-button");
const deleteAccountButton = document.getElementById("delete-account-button");
const deleteModal = document.getElementById("delete-modal");
const deleteReasonInput = document.getElementById("delete-reason");
const deleteModalButtons = document.getElementById("modal-buttons");
const toast = document.getElementById("toast");

document.addEventListener("DOMContentLoaded", () => {
  fetchUserInfo();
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

const handleClickEditButton = async (event) => {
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
  const isSuccess = await deleteUser();
  if (isSuccess) {
    alert(returnMessage.USER_DELETE_SUCCESS);
    window.location.href = "../login/login.html";
  }
};

editButton.addEventListener("click", handleClickEditButton);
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
