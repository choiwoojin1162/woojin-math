// 사이트가 하위 주소(/이름/)에 올라가도 파일을 찾게 앞부분을 붙인다.
export const url = (p: string) => import.meta.env.BASE_URL.replace(/\/$/, '') + p;
