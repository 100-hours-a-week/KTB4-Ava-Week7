import { getPosts } from "../API.js";
import { countFormatter } from "../utils/countFormatter.js";

const defaultProfileImageUrl = "../../assets/images/defaultProfileImage.png";

const postsList = document.getElementById("posts-list");
const fetchState = { isFetching: false, hasNext: true, cursorId: null };


const createAuthorAvatar = (post) => {
  const profileImageUrl = post.userImageUrl;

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

const createCommentCountBadge = (commentCount) => {
  const count = Number(commentCount);

  if (!Number.isFinite(count) || count <= 0) {
    return "";
  }

  return `<span class="comment-count-badge">[${countFormatter(count)}]</span>`;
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
          <div class="post-title-row">
            <h2 class="post-title">${post.title}</h2>
            ${createCommentCountBadge(post.commentCount)}
          </div>
          <div class="post-list-meta">
            <span class="post-author-inline">
              ${createAuthorAvatar(post)}
              <strong>${post.nickname}</strong>
            </span>
            <time datetime="${post.createdAt}">${dateTime}</time>
            <span>조회 ${countFormatter(post.viewCount)}</span>
            <span>좋아요 ${countFormatter(post.likeCount)}</span>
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
