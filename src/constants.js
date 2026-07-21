export const returnMessage = Object.freeze({
  SUCCESS: "",

  // 공통
  EMAIL_REQUIRED: "이메일을 입력해주세요.",
  EMAIL_FORMAT_INVALID:
    "올바른 이메일 주소 형식을 입력해주세요. (예: example@adapterz.kr)",
  EMAIL_DUPLICATED: "중복된 이메일 입니다.",
  PASSWORD_REQUIRED: "비밀번호를 입력해주세요",
  PASSWORD_POLICY_INVALID:
    "비밀번호는 8자 이상, 20자 이하이며, 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 포함해야 합니다.",
  PASSWORD_NOT_MATCHED: "비밀번호가 다릅니다.",
  USER_NOT_FOUND: "사용자를 찾을 수 없습니다.",
  NO_UPDATE_FIELDS: "최소 1개 이상의 필드가 수정되어야 합니다.",
  INTERNAL_SERVER_ERROR:
    "서버 내부에 오류가 발생했습니다. 잠시 후 다시 요청해주세요.",

  // 로그인
  INVALID_CREDENTIALS: "아이디 또는 비밀번호를 확인해주세요",

  // 회원가입
  SIGNUP_PROFILE_IMAGE_REQUIRED: "프로필 사진을 추가해주세요.",

  // 비밀번호 확인
  PASSWORD_CONFIRM_REQUIRED: "비밀번호를 한번 더 입력해주세요",
  PASSWORD_CONFIRM_NOT_MATCHED: "비밀번호 확인과 다릅니다.",
  PASSWORD_CONFIRM_NOT_SAME_AS_PASSWORD: "비밀번호와 다릅니다.",

  // 닉네임
  NICKNAME_REQUIRED: "닉네임을 입력해주세요.",
  NICKNAME_DUPLICATED: "중복된 닉네임 입니다.",
  NICKNAME_NOT_ALLOW_SPACE: "띄어쓰기를 없애주세요",
  NICKNAME_LENGTH_INVALID: "닉네임은 최대 10자까지 작성 가능합니다.",

  // 게시글
  POST_TITLE_CONTENT_REQUIRED: "제목, 내용을 모두 작성해주세요",
  POST_UPDATE_FORBIDDEN: "본인의 게시글만 수정할 수 있습니다.",
  POST_DELETE_FORBIDDEN: "본인의 게시글만 삭제할 수 있습니다.",
  POST_NOT_FOUND: "게시글을 찾을 수 없습니다.",
  POST_ALREADY_REPORTED: "이미 신고한 게시글입니다.",

  // 댓글
  COMMENT_DELETE_FORBIDDEN: "본인의 댓글만 삭제할 수 있습니다.",
  COMMENT_ALREADY_DELETED: "삭제된 댓글입니다.",
  COMMENT_UPDATE_FORBIDDEN: "본인이 작성한 댓글만 수정할 수 있습니다.",
  PARENT_COMMENT_NOT_FOUND: "원본 댓글을 찾을 수 없습니다.",
  COMMENT_NOT_FOUND: "댓글을 찾을 수 없습니다.",

  // 비밀번호 변경
  OLD_PASSWORD_REQUIRED: "이전 비밀번호를 입력해주세요",
  NEW_PASSWORD_REQUIRED: "새로운 비밀번호를 입력해주세요",
  PASSWORD_CHANGE_SUCCESS: "비밀번호가 변경되었습니다.",
  INVALID_OLD_PASSWORD: "이전 비밀번호가 틀렸습니다.",

  // 임시저장
  TEMPORARY_POST_UPDATE_FORBIDDEN: "본인의 임시저장 글이 아닙니다.",
  TEMPORARY_POST_NOT_FOUND: "임시저장 된 글을 찾을 수 없습니다.",

  // 파일
  INVALID_FILE_PATH: "파일 경로가 아닙니다.",
  FILE_UPLOAD_FAILED: "파일 업로드에 실패했습니다.",
  INVALID_EXTENSION: "허용하는 확장자는 jpg, jpeg, png, gif, webp 입니다.",

  // 인증
  TOKEN_EXPIRED: "토큰이 만료되었거나 유효하지 않습니다. 다시 로그인해주세요",
  UNAUTHORIZED: "인증이 필요합니다.",
  NOT_ACCESS_TOKEN: "액세스 토큰이 아닙니다.",

  // 회원
  USER_DELETE_SUCCESS: "회원 탈퇴되었습니다.",
});

export const reportReason = Object.freeze({
  SPAM: "스팸",
  DUPLICATE_CONTENT: "중복 콘텐츠",
  ABUSE: "욕설 및 비방",
  SEXUAL_CONTENT: "성적 콘텐츠",
  VIOLENT_CONTENT: "폭력적 콘텐츠",
  ILLEGAL_CONTENT: "불법 콘텐츠",
  PERSONAL_INFO_EXPOSURE: "개인정보 노출",
  COPYRIGHT_INFRINGEMENT: "저작권 침해",
  OFF_TOPIC: "주제와 무관한 콘텐츠",
  OTHER: "기타",
});
