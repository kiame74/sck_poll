import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* 빌드 결과 폴더를 .next에서 dist로 변경 */
  distDir: 'dist',
  /* 정적 웹사이트로 배포하기 위한 설정 */
  output: 'export',
  /* 경로 끝에 슬래시를 추가하여 정적 호스팅 환경에서 폴더 구조로 인식되게 함 */
  trailingSlash: true,
};

export default nextConfig;
