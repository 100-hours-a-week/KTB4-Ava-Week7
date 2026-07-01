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

// 비밀번호 수정 버튼 클릭 핸들러
const handleClickEditButton = async () => {
  const oldPassword = oldPasswordInput.value;
  const newPassword = newPasswordInput.value;
  const passwordConfirm = passwordConfirmInput.value;

  if (newPassword !== passwordConfirm) {
    newPasswordError.textContent = returnMessage.PASSWORD_CONFIRM_NOT_MATCHED;
    passwordConfirmError.textContent =
      returnMessage.PASSWORD_CONFIRM_NOT_SAME_AS_PASSWORD;
  }

  newPasswordError.textContent = passwordValidation(newPassword);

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
  if (!oldPasswordInput.value)
    oldPasswordError.textContent = returnMessage.OLD_PASSWORD_REQUIRED;
  if (!newPasswordInput.value)
    newPasswordError.textContent = returnMessage.NEW_PASSWORD_REQUIRED;
  if (!passwordConfirmInput.value)
    passwordConfirmError.textContent = returnMessage.PASSWORD_CONFIRM_REQUIRED;
});

oldPasswordInput.addEventListener("input", () => {
  if (oldPasswordInput.value) oldPasswordError.textContent = "";
  else oldPasswordError.textContent = returnMessage.OLD_PASSWORD_REQUIRED;
});

newPasswordInput.addEventListener("input", () => {
  if (newPasswordInput.value) newPasswordError.textContent = "";
  else newPasswordError.textContent = returnMessage.NEW_PASSWORD_REQUIRED;
});

passwordConfirmInput.addEventListener("input", () => {
  if (passwordConfirmInput.value) passwordConfirmError.textContent = "";
  else
    passwordConfirmError.textContent = returnMessage.PASSWORD_CONFIRM_REQUIRED;
});

editButton.addEventListener("click", handleClickEditButton);
