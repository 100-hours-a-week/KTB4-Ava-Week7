import { postRegister } from "../API.js";
import { returnMessage } from "../constants.js";

const fileInput = document.getElementById("profile-image");
const fileError = document.getElementById("profile-error");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("password-error");
const passwordConfirmInput = document.getElementById("password-confirm");
const passwordConfirmError = document.getElementById("password-confirm-error");
const nicknameInput = document.getElementById("nickname");
const nicknameError = document.getElementById("nickname-error");
const registerButton = document.getElementById("submit");

// help text 적용
const setErrorMessage = (errorElement, message) => {
  errorElement.textContent = message;
  errorElement.classList.toggle("is-visible", message !== "");
};

// 회원가입 버튼 활성화
const updateRegisterButtonState = () => {
  registerButton.disabled =
    emailError.textContent.trim() !== "" ||
    passwordError.textContent.trim() !== "" ||
    passwordConfirmError.textContent.trim() !== "" ||
    nicknameError.textContent.trim() !== "";
};

// 이메일 검증
const emailValidation = (email) => {
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  if (!regex.test(email)) return returnMessage.EMAIL_FORMAT_INVALID;
  else return returnMessage.SUCCESS;
};

const validateEmailInput = () => {
  if (!emailInput.value) {
    setErrorMessage(emailError, returnMessage.EMAIL_REQUIRED);
    return;
  }

  setErrorMessage(emailError, emailValidation(emailInput.value));
};

// 비밀번호 검증
const passwordValidation = (password) => {
  const regex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=])[A-Za-z\d!@#$%^&*()_+\-=]{8,20}$/;
  if (!regex.test(password)) return returnMessage.PASSWORD_POLICY_INVALID;
  else return passwordMatchedValidation();
};

const passwordMatchedValidation = () => {
  const password = passwordInput.value;
  const passwordConfirm = passwordConfirmInput.value;

  if (!passwordConfirmInput.value) {
    setErrorMessage(
      passwordConfirmError,
      returnMessage.PASSWORD_CONFIRM_REQUIRED,
    );
    return;
  }

  if (password !== passwordConfirm)
    setErrorMessage(passwordConfirmError, returnMessage.PASSWORD_NOT_MATCHED);
  else {
    setErrorMessage(passwordError, returnMessage.SUCCESS);
    setErrorMessage(passwordConfirmError, returnMessage.SUCCESS);
  }
};

const validatePasswordInput = () => {
  if (!passwordInput.value) {
    setErrorMessage(passwordError, returnMessage.PASSWORD_REQUIRED);
    return;
  }

  setErrorMessage(passwordError, passwordValidation(passwordInput.value));
};

// 닉네임 검증
const nicknameValidation = (nickname) => {
  const lengthRegex = /^.{11}$/;
  const regex = /\s/;

  if (lengthRegex.test(nickname)) return returnMessage.NICKNAME_LENGTH_INVALID;
  else if (regex.test(nickname)) return returnMessage.NICKNAME_NOT_ALLOW_SPACE;
  else return returnMessage.SUCCESS;
};

const validateNicknameInput = () => {
  if (!nicknameInput.value) {
    setErrorMessage(nicknameError, returnMessage.NICKNAME_REQUIRED);
    return;
  }

  setErrorMessage(nicknameError, nicknameValidation(nicknameInput.value));
};

// 프리뷰 표시/숨김
const handleFileInputChange = () => {
  const preview = document.getElementById("profile-image-preview");
  const file = fileInput.files[0];

  if (file) {
    const imageUrl = URL.createObjectURL(file);
    preview.removeAttribute("hidden");
    preview.src = imageUrl;
    fileError.textContent = "";
  } else {
    preview.setAttribute("hidden", "");
    fileInput.value = "";
    preview.src = "";
  }
};

// 회원가입 버튼 클릭 핸들러
const handleClickRegisterButton = async () => {
  const email = emailInput.value;
  const password = passwordInput.value;
  const passwordConfirm = passwordConfirmInput.value;

  const nickname = nicknameInput.value;
  const file = fileInput.files[0] || null;

  const data = await postRegister(email, password, nickname, file);

  if (data !== null) {
    alert("회원가입에 성공하였습니다.");
    window.location.href = "../login/login.html";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  fileError.textContent = returnMessage.SIGNUP_PROFILE_IMAGE_REQUIRED;
  emailError.textContent = returnMessage.EMAIL_REQUIRED;
  passwordError.textContent = returnMessage.PASSWORD_REQUIRED;
  passwordConfirmError.textContent = returnMessage.PASSWORD_CONFIRM_REQUIRED;
  nicknameError.textContent = returnMessage.NICKNAME_REQUIRED;
});

fileInput.addEventListener("change", handleFileInputChange);

emailInput.addEventListener("input", () => {
  validateEmailInput();
  updateRegisterButtonState();
});

passwordInput.addEventListener("input", () => {
  validatePasswordInput();
  updateRegisterButtonState();
});

passwordConfirmInput.addEventListener("input", () => {
  passwordMatchedValidation();
  updateRegisterButtonState();
});

nicknameInput.addEventListener("input", () => {
  validateNicknameInput();
  updateRegisterButtonState();
});

registerButton.addEventListener("click", handleClickRegisterButton);
