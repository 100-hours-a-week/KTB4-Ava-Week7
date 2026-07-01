const defaultImageUrl = "../../assets/images/defaultProfileImage.png";

const filePreviews = document.querySelectorAll(".header-avatar");

const userInfo = localStorage.getItem("userInfo");
const parseUserInfo = JSON.parse(userInfo || "{}");
const profileImageUrl = parseUserInfo?.profileImageUrl;

filePreviews.forEach((filePreview) => {
  filePreview.src = profileImageUrl !== null ? profileImageUrl : defaultImageUrl;
});
