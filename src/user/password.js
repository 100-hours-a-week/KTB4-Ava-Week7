import { patchPassword } from "../API.js";
import { returnMessage } from "../constants.js";

const oldPasswordInput = document.getElementById("old-password");
const oldPasswordError = document.getElementById("old-password-error");
const newPasswordInput = document.getElementById("new-password");
const newPasswordError = document.getElementById("new-password-error");
const passwordConfirmInput = document.getElementById("password-confirm");
const passwordConfirmError = document.getElementById("password-confirm-error");
const editButton = document.getElementById("edit");
const toast = document.getElementById("toast");

const setErrorMessage = (errorElement, message) => {
  errorElement.textContent = message;
  errorElement.classList.toggle("is-visible", message !== "");
};

// 비밀번호 검증
const passwordValidation = (password) => {
  // 8~20자리
  const lengthRegex = /^.{8,20}$/;
  // 대문자, 소문자, 숫자, 특수문자 각 최소 1개
  const charRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=])/;

  if (!lengthRegex.test(password)) return returnMessage.PASSWORD_POLICY_INVALID;
  else if (!charRegex.test(password))
    return returnMessage.PASSWORD_POLICY_INVALID;
  else return returnMessage.SUCCESS;
};

const validateOldPasswordInput = () => {
  if (!oldPasswordInput.value) {
    setErrorMessage(oldPasswordError, returnMessage.OLD_PASSWORD_REQUIRED);
    return;
  }

  setErrorMessage(oldPasswordError, returnMessage.SUCCESS);
};

const validateNewPasswordInput = () => {
  if (!newPasswordInput.value) {
    setErrorMessage(newPasswordError, returnMessage.NEW_PASSWORD_REQUIRED);
    return;
  }

  setErrorMessage(newPasswordError, passwordValidation(newPasswordInput.value));
};

const validatePasswordConfirmInput = () => {
  if (!passwordConfirmInput.value) {
    setErrorMessage(
      passwordConfirmError,
      returnMessage.PASSWORD_CONFIRM_REQUIRED,
    );
    return;
  }

  if (newPasswordInput.value !== passwordConfirmInput.value) {
    setErrorMessage(
      passwordConfirmError,
      returnMessage.PASSWORD_CONFIRM_NOT_SAME_AS_PASSWORD,
    );
    return;
  }

  setErrorMessage(passwordConfirmError, returnMessage.SUCCESS);
};

const validatePasswordForm = () => {
  validateOldPasswordInput();
  validateNewPasswordInput();
  validatePasswordConfirmInput();
};

const updateEditButtonState = () => {
  editButton.disabled =
    oldPasswordError.textContent.trim() !== "" ||
    newPasswordError.textContent.trim() !== "" ||
    passwordConfirmError.textContent.trim() !== "";
};

// 비밀번호 수정 버튼 클릭 핸들러
const handleClickEditButton = async () => {
  validatePasswordForm();
  updateEditButtonState();

  if (editButton.disabled) {
    return;
  }

  const oldPassword = oldPasswordInput.value;
  const newPassword = newPasswordInput.value;

  const isChangeSuccess = await patchPassword(oldPassword, newPassword);
  if (isChangeSuccess) {
    toast.style.display = "flex";
    setTimeout(() => {
      toast.style.display = "none";
    }, 1500);
    setTimeout(() => {
      window.location.reload();
    }, 1600);
  }
};

// 값이 없거나 비어있을 때 help text 추가
document.addEventListener("DOMContentLoaded", () => {
  validatePasswordForm();
  updateEditButtonState();
});

oldPasswordInput.addEventListener("input", () => {
  validateOldPasswordInput();
  updateEditButtonState();
});

newPasswordInput.addEventListener("input", () => {
  validateNewPasswordInput();
  validatePasswordConfirmInput();
  updateEditButtonState();
});

passwordConfirmInput.addEventListener("input", () => {
  validatePasswordConfirmInput();
  updateEditButtonState();
});

editButton.addEventListener("click", handleClickEditButton);
