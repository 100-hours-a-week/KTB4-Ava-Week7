import { getPosts } from "../API.js";

const defaultProfileImageUrl = "../../assets/images/defaultProfileImage.png";

const postsList = document.getElementById("posts-list");
const fetchState = { isFetching: false, hasNext: true, cursorId: null };

const getAuthorProfileImageUrl = (post) => {
  return (
    post.profileImageUrl || post.authorProfileImageUrl || post.avatarUrl || null
  );
};

const createAuthorAvatar = (post) => {
  const profileImageUrl = getAuthorProfileImageUrl(post);

  if (!profileImageUrl) {
    return `<span class="avatar-dot">
      <img src="${defaultProfileImageUrl}" alt="" class="avatar-image" />
    </span>`;
  }

  return `
    <span class="avatar-dot">
      <img src="${profileImageUrl}" alt="" class="avatar-image" />
    </span>
  `;
};

const fetchPostsData = async () => {
  fetchState.isFetching = true;

  const data = await getPosts(fetchState.cursorId);
  if (data !== null) {
    fetchState.isFetching = false;
    fetchState.hasNext = data.pagination.hasNext;
    fetchState.cursorId = data.pagination.nextCursorId;
    data.posts.forEach((post) => {
      const newCard = document.createElement("a");
      const createdAt = post.createdAt.split("T");
      const dateTime = createdAt[0] + " " + createdAt[1].slice(0, 8);
      newCard.href = `./post-detail.html?postId=${post.id}`;
      newCard.className = "post-card";
      newCard.innerHTML = `
          <h2 class="post-title">${post.title}</h2>
          <div class="post-summary">
            <span>좋아요 ${post.likeCount}</span>
            <span>댓글 ${post.commentCount}</span>
            <span>조회수 ${post.viewCount}</span>
            <time datetime="${post.createdAt}">${dateTime}</time>
          </div>
          <div class="post-author">
            ${createAuthorAvatar(post)}
            <strong>${post.nickname}</strong>
          </div>
        `;

      postsList.appendChild(newCard);
    });
  }
};

document.addEventListener("DOMContentLoaded", () => {
  fetchPostsData();
});

window.addEventListener("scroll", () => {
  if (fetchState.isFetching || !fetchState.hasNext) {
    return;
  }
  if (window.innerHeight + window.scrollY >= document.body.offsetHeight) {
    fetchPostsData();
  }
});
