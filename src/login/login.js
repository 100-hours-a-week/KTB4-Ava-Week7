import { postLogin } from "../API.js";
import { returnMessage } from "../constants.js";

const loginButton = document.getElementById("login");
const emailInput = document.getElementById("email");
const emailError = document.getElementById("email-error");
const passwordInput = document.getElementById("password");
const passwordError = document.getElementById("password-error");

const setErrorMessage = (errorElement, message) => {
  errorElement.textContent = message;
  errorElement.classList.toggle("is-visible", message !== "");
};

const updateLoginButtonState = () => {
  loginButton.disabled =
    emailError.textContent.trim() !== "" ||
    passwordError.textContent.trim() !== "";
};

// 이메일 검증
const emailValidation = (email) => {
  // 이메일 형식 체크
  const regex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/;
  if (!regex.test(email)) return returnMessage.EMAIL_FORMAT_INVALID;
  else return returnMessage.SUCCESS;
};

// 비밀번호 검증
const passwordValidation = (password) => {
  const regex =
    /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=])[A-Za-z\d!@#$%^&*()_+\-=]{8,20}$/;
  if (!regex.test(password)) return returnMessage.PASSWORD_POLICY_INVALID;
  else return returnMessage.SUCCESS;
};

const validateEmailInput = () => {
  if (!emailInput.value) {
    setErrorMessage(emailError, returnMessage.EMAIL_REQUIRED);
    return;
  }

  setErrorMessage(emailError, emailValidation(emailInput.value));
};

const validatePasswordInput = () => {
  if (!passwordInput.value) {
    setErrorMessage(passwordError, returnMessage.PASSWORD_REQUIRED);
    return;
  }

  setErrorMessage(passwordError, passwordValidation(passwordInput.value));
};

const handleLoginButton = async () => {

  const email = emailInput.value;
  const password = passwordInput.value;
  const data = await postLogin(email, password);

  if (data !== null) {
    localStorage.setItem(
      "userInfo",
      JSON.stringify({
        id: data.id,
        nickname: data.nickname,
        profileImageUrl: data.profileImageUrl,
      }),
    );
    localStorage.setItem("accessToken", JSON.stringify(data.accessToken));
    window.location.href = "../post/posts.html";
  }
};

document.addEventListener("DOMContentLoaded", () => {
  validateEmailInput();
  validatePasswordInput();
  updateLoginButtonState();
});

emailInput.addEventListener("input", () => {
  validateEmailInput();
  updateLoginButtonState();
});

passwordInput.addEventListener("input", () => {
  validatePasswordInput();
  updateLoginButtonState();
});

loginButton.addEventListener("click", handleLoginButton);
