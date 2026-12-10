import { useState } from "react";

// on/off 상태를 반대로 치환하는 커스텀 함수 hook
export function useToggle(initial = false) {
  // 처음 값으로 on 상태를 설정
  const [on, setOn] = useState(initial);
  // 이전 값을 반대로 변경
  const toggle = () => setOn((prev) => !prev);
  // 상태, 함수 반환
  return { on, toggle };
}

// const { on, toggle } = useToggle();
