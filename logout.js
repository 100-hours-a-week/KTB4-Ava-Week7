import "./header.js";
import { postLogout } from "./API.js";

const logoutButton = document.getElementById("logout");

const clearAuthStorage = () => {
  window.localStorage.removeItem("accessToken");
  window.localStorage.removeItem("refreshToken");
  window.localStorage.removeItem("userInfo");
};

const handleClickLogoutButton = async () => {

  const isLoggedOut = await postLogout();

  if (isLoggedOut) {
    clearAuthStorage();
    window.location.href = "../login/login.html";
  }
};

if (logoutButton) {
  logoutButton.addEventListener("click", handleClickLogoutButton);
}
