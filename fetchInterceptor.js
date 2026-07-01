import { URI } from "./API.js";
import { returnMessage } from "./constants.js";

const BASE_URL = "http://localhost:8080";

const getStoredAccessToken = () => {
  const storedAccessToken = localStorage.getItem("accessToken");

  if (!storedAccessToken) {
    return null;
  }

  try {
    const parsedAccessToken = JSON.parse(storedAccessToken);

    if (typeof parsedAccessToken === "string") {
      return parsedAccessToken;
    }

    return parsedAccessToken?.accessToken ?? null;
  } catch {
    return storedAccessToken;
  }
};

const setStoredAccessToken = (token) => {
  localStorage.setItem("accessToken", JSON.stringify(token));
};

const clearAuthStorage = () => {
  localStorage.removeItem("accessToken");
  localStorage.removeItem("userInfo");
};

const redirectToLogin = () => {
  clearAuthStorage();

  if (typeof window !== "undefined") {
    alert(returnMessage.TOKEN_EXPIRED);
    window.location.href = "../login/login.html";
  }
};

// 토큰 리프레시
const refreshAccessToken = async () => {
  const accessToken = getStoredAccessToken();
  const headers = {
    Authorization: accessToken ? `Bearer ${accessToken}` : "",
  };
  const response = await fetch(
    new URL(URI.TOKEN_REFRESH, BASE_URL).toString(),
    {
      method: "POST",
      headers,
      credentials: "include",
    },
  );
  const result = await response.json().catch(() => null);

  if (!response.ok) {
    throw response;
  }

  const newAccessToken = result?.data?.accessToken;

  if (!newAccessToken) {
    throw response;
  }

  setStoredAccessToken(newAccessToken);

  return newAccessToken;
};

// BASE_URL와 헤더 설정 래퍼
export const createFetch = (baseURL, defaultOptions) => {
  return async (url, withToken = false, options = {}) => {
    const fullURL = new URL(url, baseURL).toString();
    const mergedOptions = {
      ...defaultOptions,
      ...options,
      headers: {
        ...defaultOptions?.headers,
        ...options?.headers,
      },
    };

    return withToken
      ? fetchWithToken(fullURL, mergedOptions)
      : fetch(fullURL, mergedOptions);
  };
};

const fetchWithToken = async (url, options, hasRetried = false) => {
  const accessToken = getStoredAccessToken();
  const response = await fetch(url, {
    ...options,
    headers: {
      ...options.headers,
      Authorization: accessToken ? `Bearer ${accessToken}` : "",
    },
  });

  if (response.status === 401 && !hasRetried) {
    try {
      const newAccessToken = await refreshAccessToken();

      // 기존 요청 다시 실행
      return fetchWithToken(
        url,
        {
          ...options,
          headers: {
            ...options.headers,
            Authorization: `Bearer ${newAccessToken}`,
          },
        },
        true,
      );
    } catch (error) {
      redirectToLogin();
      throw error;
    }
  }

  if (response.status === 401) {
    redirectToLogin();
  }

  // 토큰 만료 에러가 아닌 경우 response 객체 반환
  return response;
};

export const customFetch = createFetch(BASE_URL, {
  credentials: "include",
});
