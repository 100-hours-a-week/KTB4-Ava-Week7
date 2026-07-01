import {
  getPostDetail,
  getComments,
  patchPost,
  deletePost,
  postComment,
  patchComment,
  deleteComment,
  postPostReport,
  postPostLike,
} from "../API.js";
import { returnMessage } from "../constants.js";

const params = new URLSearchParams(window.location.search);
const postId = params.get("postId");

const postContainer = document.getElementById("post-container");
const commentContainer = document.getElementById("comments-list");

const postReportButton = document.getElementById("report");
const reportModal = document.getElementById("report-modal");
const reportModalButtons = document.getElementById("report-modal-button");

const postLikeButton = document.getElementById("post-like");

const postEditButton = document.getElementById("edit");
const postDeleteButton = document.getElementById("delete");
const postDeleteModal = document.getElementById("post-delete-modal");
const postDeleteModalButtons = document.getElementById(
  "post-delete-modal-buttons",
);

const commentWriteButton = document.getElementById("comment");
const commentTextarea = document.getElementById("comment-input");
const commentDeleteModal = document.getElementById("comment-delete-modal");
const commentWrapper = document.getElementById("comments-list");

const deleteCommentId = { id: null };
const editCommentId = { id: null };

const fetchPostDetail = async () => {
  const data = await getPostDetail(postId);

  if (data !== null) {
    const title = document.getElementById("post-title");
    const nickname = document.getElementById("author-nickname");
    const datetime = document.getElementById("datetime");
    const content = document.getElementById("post-content");
    const file = document.getElementById("post-image");
    const likeCount = document.getElementById("like-count");
    const viewCount = document.getElementById("view-count");
    const commentCount = document.getElementById("comment-count");

    // post의 header 영역
    const createdAt = data.createdAt.split("T");
    const newDatetime = createdAt[0] + " " + createdAt[1].slice(0, 8);
    title.textContent = data.title;
    nickname.textContent = data.nickname;
    datetime.setAttribute("datetime", data.createdAt);
    datetime.textContent = newDatetime;
    postEditButton.href = `./edit.html?postId=${data.id}`;

    // post의 content 영역 채우기
    content.textContent = data.content;
    likeCount.textContent = data.likeCount;
    viewCount.textContent = data.viewCount;
    commentCount.textContent = data.commentCount;

    if (data.isEdited) {
      const postEdited = document.getElementById("post-edited");
      postEdited.removeAttribute("hidden");
    }

    if (data.imageUrl !== null) file.src = data.imageUrl;
    else file.parentElement.style.display = "none";
  }
};

const getFormattedDate = (dateString) => {
  const createdAt = dateString.split("T");
  return createdAt[0] + " " + createdAt[1].slice(0, 8);
};

const createCommentElement = (comment, isReply = false) => {
  const newComment = document.createElement("post");
  const dateTime = getFormattedDate(comment.createdAt);
  const isDeleted = comment.content === returnMessage.COMMENT_ALREADY_DELETED;

  newComment.className = isReply
    ? "comment-item comment-item--reply"
    : "comment-item";
  newComment.dataset.id = comment.id;
  newComment.innerHTML = `
          <span class="avatar-dot"></span>
          <div class="comment-main">
            <div class="comment-header">
              <strong class="comment-author">${comment.nickname}</strong>
              <time class="comment-date" datetime="${comment.createdAt}">
                ${dateTime}
              </time>
              <div class="comment-actions">
                ${
                  !isReply || !isDeleted
                    ? `<button
                      class="small-outline-btn comment-reply"
                      type="button"
                      id="reply"
                      data-comment-id="${comment.id}"
                    >
                      답글
                    </button>`
                    : ``
                }
                ${
                  isDeleted
                    ? ``
                    : `<button class="small-outline-btn comment-edit" type="button" id="comment-edit" data-comment-id="${comment.id}">
                  수정
                </button>
                <button class="small-outline-btn comment-delete" type="button" id="comment-delete" data-comment-id="${comment.id}">
                  삭제
                </button>`
                }
              </div>
            </div>
            <p class="comment-content" id="comment-content-${comment.id}">${comment.content}</p>
            <div class="reply-input-group" data-parent-comment-id="${comment.parentId ?? comment.id}" hidden>
              <textarea
                class="reply-input"
                id="reply-input-${comment.id}"
                data-parent-comment-id="${comment.parentId ?? comment.id}"
                placeholder="답글을 남겨주세요!"
                maxlength="500"
              ></textarea>
              <button class="reply-submit-btn" type="button"id="reply-write-button" 
                data-parent-comment-id="${comment.parentId ?? comment.id}" disabled>
                답글 등록
              </button>
            </div>
          </div>`;

  const replies = comment.comments;

  if (replies.length > 0) {
    const repliesContainer = document.createElement("div");
    repliesContainer.className = "comment-replies";

    replies.forEach((reply) => {
      repliesContainer.appendChild(createCommentElement(reply, true));
    });

    newComment.querySelector(".comment-main").appendChild(repliesContainer);
  }

  return newComment;
};

const fetchComments = async () => {
  const data = await getComments(postId);

  if (data !== null) {
    data.forEach((comment) => {
      commentContainer.appendChild(createCommentElement(comment));
    });
  }
};

// 게시글 신고
const confirmReportPost = async () => {
  const selectedReportReason = reportModal.querySelector(
    'input[name="post-report-reason"]:checked',
  ).value;
  const data = await postPostReport(postId, selectedReportReason);
};

// 게시글 좋아요
const handleClickPostLikeButton = async () => {
  const data = await postPostLike(postId);
  if (data) window.location.reload();
};

// 댓글 작성
const writeComment = async () => {
  const content = commentTextarea.value;
  const data = await postComment(postId, content);
  if (data) window.location.reload();
};

// 댓글 수정
const editComment = async (event) => {
  const content = commentTextarea.value;

  const data = await patchComment(content, postId, editCommentId.id);
  if (data) window.location.reload();
};

// 게시글 삭제
const confirmDeletePost = async () => {
  const data = await deletePost(postId);
  if (data) {
    window.location.href = "./posts.html";
  }
};

// 댓글 등록/수정 버튼 클릭 핸들러
const handleClickCommentWriteButton = () => {
  if (commentWriteButton.textContent === "댓글 수정") editComment();
  else writeComment();
};

// 답글 버튼 클릭 핸들러 - 대댓글 입력 폼 visible
const handleClickReplyButton = async () => {
  const commentId = event.target.dataset.commentId;
  const commentGroup =
    event.currentTarget.querySelectorAll(".reply-input-group");
  const comment = Array.from(commentGroup).find(
    (node) => node.dataset.parentCommentId === String(commentId),
  );
  comment.removeAttribute("hidden");
};

// 답글 등록 버튼 클릭 핸들러
const handleClickReplyWriteButton = async () => {
  const commentId = event.target.dataset.parentCommentId;
  const content = event.target.parentNode.querySelector("textarea").value;
  const data = await postComment(postId, content, commentId);
  if (data) window.location.reload();
};

// 댓글 삭제 버튼 클릭 핸들러
const handleClickConfirmCommentDelete = () => {
  // 삭제 성공했을 때만 reload
  if (deleteComment(postId, deleteCommentId.id)) {
    window.location.reload();
  }
};

// 댓글 버튼 활성화 핸들러
const handleInputCommentTextarea = () => {
  if (commentTextarea.value.trim().length > 0)
    commentWriteButton.disabled = false;
  else commentWriteButton.disabled = true;
};

// 답글 버튼 활성화 핸들러
const handleInputReplyTextarea = () => {
  const replyWriteButton = event.target.parentNode.querySelector("button");
  if (event.target.value.trim().length > 0) {
    replyWriteButton.disabled = false;
  } else replyWriteButton.disabled = true;
};

// 초기값 세팅
document.addEventListener("DOMContentLoaded", () => {
  fetchPostDetail();
  fetchComments();
  handleInputCommentTextarea();
});

postDeleteButton.addEventListener("click", () => {
  postDeleteModal.style.display = "flex";
});

postDeleteModalButtons.addEventListener("click", () => {
  if (event.target.id === "confirm") confirmDeletePost();
  else postDeleteModal.style.display = "none";
});

commentTextarea.addEventListener("input", handleInputCommentTextarea);
commentWriteButton.addEventListener("click", handleClickCommentWriteButton);
commentDeleteModal.addEventListener("click", (event) => {
  if (event.target.id === "confirm") handleClickConfirmCommentDelete();
  else commentDeleteModal.style.display = "none";
});

postReportButton.addEventListener("click", () => {
  reportModal.style.display = "flex";
});
reportModalButtons.addEventListener("click", () => {
  if (event.target.id === "report-cancel") reportModal.style.display = "none";
  else confirmReportPost();
});
postLikeButton.addEventListener("click", handleClickPostLikeButton);

// 동적 이벤트 위임
commentContainer.addEventListener("click", (event) => {
  event.preventDefault();

  if (event.target.id === "reply") {
    handleClickReplyButton();
  }

  // 댓글 수정
  if (event.target.id === "comment-edit") {
    editCommentId.id = event.target.dataset.commentId;
    const content = event.currentTarget.querySelector(
      `#comment-content-${editCommentId.id}`,
    ).textContent;
    commentTextarea.textContent = content;
    commentWriteButton.textContent = "댓글 수정";
  }

  // 모달 표시
  if (event.target.id === "comment-delete") {
    commentDeleteModal.style.display = "flex";
    deleteCommentId.id = event.target.dataset.commentId;
  }

  // 답글 등록
  if (event.target.id === "reply-write-button") {
    handleClickReplyWriteButton();
  }
});

// 답글 등록 버튼 활성화
commentContainer.addEventListener("input", (event) => {
  if (event.target.id.includes("reply-input")) {
    handleInputReplyTextarea();
  }
});
