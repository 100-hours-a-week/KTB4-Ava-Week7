import { returnMessage } from "./constants.js";
import { customFetch } from "./fetchInterceptor.js";

export const URI = {
  LOGIN: `/auth/login`, // 로그인
  LOGOUT: `/auth/logout`, // 로그아웃
  TOKEN_REFRESH: `/auth/refresh`, // 토큰 리프레시

  USER_REGISTER: `/users/register`, // 회원가입
  USER_ME: `/users/me`, // 회원 정보 조회, 회원 정보 수정, 회원 탈퇴
  USER_PASSWORD: `/users/me/password`, // 비밀번호 수정

  POSTS: `/posts`, // 게시글 목록 조회, 게시글 저장
  POST_DETAIL: `/posts/{postId}`, // 게시글 상세 조회, 게시글 수정, 게시글 삭제
  POST_LIKE: `/posts/{postId}/like`, // 게시글 좋아요
  POST_REPORT: `/posts/{postId}/report`, // 게시글 신고

  POST_COMMENTS: `/posts/{postId}/comments`, // 댓글 조회, 댓글 작성
  POST_COMMENT_DETAIL: `/posts/{postId}/comments/{commentId}`, // 댓글 수정, 댓글 삭제

  TEMPORARY_POSTS: `/temporary-posts`, // 임시저장 조회, 임시저장 작성
  TEMPORARY_POST_DETAIL: `/temporary-posts/{temporaryId}`, // 임시저장 수정
};

// 로그인
export const postLogin = async (email, password) => {
  try {
    const response = await customFetch(URI.LOGIN, false, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    if (response.status === 401) {
      throw new Error(returnMessage.INVALID_CREDENTIALS);
    }

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 로그아웃
export const postLogout = async () => {
  try {
    const response = await customFetch(URI.LOGOUT, true, {
      method: "POST",
    });

    return response.ok;
  } catch (error) {
    alert(error.message);
    return false;
  }
};

// 회원가입
export const postRegister = async (email, password, nickname, file) => {
  try {
    const requestBody = new FormData();

    requestBody.append("email", email);
    requestBody.append("password", password);
    requestBody.append("nickname", nickname);
    requestBody.append("file", file);

    const response = await customFetch(URI.USER_REGISTER, false, {
      method: "POST",
      body: requestBody,
    });

    const result = await response.json();
    const message = result.message?.toUpperCase();

    if (response.status === 409)
      throw new Error(returnMessage[message] ?? result.message);

    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 회원 정보 조회
export const getUserInfo = async () => {
  try {
    const response = await customFetch(URI.USER_ME, true, {
      method: "GET",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 회원 정보 수정
export const patchUserInfo = async (nickname, file) => {
  try {
    const requestBody = new FormData();

    if (nickname.trim() !== "") {
      requestBody.append("nickname", nickname);
    }

    if (file) {
      requestBody.append("file", file);
    }

    const response = await customFetch(URI.USER_ME, true, {
      method: "PATCH",
      body: requestBody,
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 비밀번호 수정
export const patchPassword = async (oldPassword, newPassword) => {
  try {
    const response = await customFetch(URI.USER_PASSWORD, true, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        oldPassword: oldPassword,
        newPassword: newPassword,
      }),
    });

    const result = await response.json();
    return response.ok;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 회원 탈퇴
export const deleteUser = async (reason) => {
  return true;
  try {
    const response = await customFetch(URI.USER_ME, true, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ reason: reason }),
    });

    const result = await response.json().catch(() => null);

    if (!response.ok) {
      throw new Error(
        returnMessage[result?.message?.toUpperCase()] ?? result?.message,
      );
    }

    return true;
  } catch (error) {
    alert(error.message);
    return false;
  }
};

// 게시글 목록
export const getPosts = async (cursorId) => {
  const uri = cursorId
    ? URI.POSTS + "?" + new URLSearchParams({ cursorId })
    : URI.POSTS;
  try {
    const response = await customFetch(uri, true, {
      method: "GET",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 상세 조회
export const getPostDetail = async (postId) => {
  try {
    const uri = URI.POST_DETAIL.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "GET",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 작성
export const postPost = async (title, content, file, temporaryId) => {
  try {
    const requestBody = new FormData();

    requestBody.append("title", title);
    requestBody.append("content", content);
    if (file) {
      requestBody.append("file", file);
    }

    // temporaryId가 없으면 넣지 않도록
    if (temporaryId !== null && temporaryId !== undefined) {
      requestBody.append("temporaryPostId", temporaryId);
    }

    const response = await customFetch(URI.POSTS, true, {
      method: "POST",
      body: requestBody,
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(
        returnMessage[result.message?.toUpperCase()] ?? result.message,
      );
    }

    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 수정
export const patchPost = async (
  postId,
  title = null,
  content = null,
  file = null,
) => {
  try {
    const requestBody = new FormData();

    requestBody.append("title", title);
    requestBody.append("content", content);
    if (file !== null) {
      requestBody.append("file", file);
    }
    const uri = URI.POST_DETAIL.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "PATCH",
      body: requestBody,
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 삭제
export const deletePost = async (id) => {
  try {
    const uri = URI.POST_DETAIL.replace("{postId}", id);
    const response = await customFetch(uri, true, {
      method: "DELETE",
    });

    if (response.status === 403) {
      throw new Error(returnMessage.POST_DELETE_FORBIDDEN);
    } else if (response.status === 404) {
      throw new Error(returnMessage.POST_NOT_FOUND);
    }

    return true;
  } catch (error) {
    alert(error.message);
    return false;
  }
};

// 게시글 임시저장 조회
export const getTemporaryPost = async () => {
  try {
    const response = await customFetch(URI.TEMPORARY_POSTS, true, {
      method: "GET",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    // 정상적인 data:null과 요청 실패를 호출부에서 구분한다.
    return undefined;
  }
};

// 게시글 임시저장 작성
export const postTemporaryPost = async (title, content, file) => {
  try {
    const requestBody = new FormData();

    requestBody.append("title", title);
    requestBody.append("content", content);
    if (file) {
      requestBody.append("file", file);
    }
    const response = await customFetch(URI.TEMPORARY_POSTS, true, {
      method: "POST",
      body: requestBody,
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 임시저장 수정
export const patchTemporaryPost = async (title, content, file, temporaryId) => {
  try {
    const requestBody = new FormData();

    requestBody.append("title", title);
    requestBody.append("content", content);
    if (file) {
      requestBody.append("file", file);
    }

    const uri = URI.TEMPORARY_POST_DETAIL.replace("{temporaryId}", temporaryId);
    const response = await customFetch(uri, true, {
      method: "PATCH",
      body: requestBody,
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 댓글 작성
export const postComment = async (postId, content, parentId = null) => {
  try {
    const uri = URI.POST_COMMENTS.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: content, parentId: parentId }),
    });
    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 댓글 조회
export const getComments = async (postId, content) => {
  try {
    const uri = URI.POST_COMMENTS.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "GET",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 댓글 수정
export const patchComment = async (content, postId, commentId) => {
  try {
    const uri = URI.POST_COMMENT_DETAIL.replace("{postId}", postId);
    const finalUri = uri.replace("{commentId}", commentId);
    const response = await customFetch(finalUri, true, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ content: content }),
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 댓글 삭제 완료
export const deleteComment = async (postId, commentId) => {
  try {
    const uri = URI.POST_COMMENT_DETAIL.replace("{postId}", postId);
    const finalUri = uri.replace("{commentId}", commentId);
    const response = await customFetch(finalUri, true, {
      method: "DELETE",
    });

    if (response.status === 403)
      throw new Error(returnMessage.COMMENT_DELETE_FORBIDDEN);

    return true;
  } catch (error) {
    alert(error.message);
    return false;
  }
};
// 게시글 신고
export const postPostReport = async (postId, reportReason) => {
  try {
    const uri = URI.POST_REPORT.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ reason: reportReason }),
    });

    if (response.status === 404) throw new Error(returnMessage.POST_NOT_FOUND);
    if (response.status === 409)
      throw new Error(returnMessage.POST_ALREADY_REPORTED);

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};

// 게시글 좋아요 (완료)
export const postPostLike = async (postId) => {
  try {
    const uri = URI.POST_LIKE.replace("{postId}", postId);
    const response = await customFetch(uri, true, {
      method: "POST",
    });

    const result = await response.json();
    return result.data;
  } catch (error) {
    alert(error.message);
    return null;
  }
};
