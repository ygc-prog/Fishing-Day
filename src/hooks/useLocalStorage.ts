// ======== localStorage に保存しながら使える useState ========

import { useEffect, useState, type Dispatch, type SetStateAction } from "react";

// 保存データの目印
const STORAGE_PREFIX = "fishingday:v1:";

// 保存済みの値を読む（なければ初期値）
function readStorage<T>(
  key: string, // 保存名
  initialValue: T, // 初期値
  isValid: (value: unknown) => value is T // 読んだ値が正しいか
): T {
  try{
    const text = localStorage.getItem(STORAGE_PREFIX + key);
    if(text === null) return initialValue;
    const value: unknown = JSON.parse(text);
    return isValid(value) ? value : initialValue;
  } catch {
    return initialValue;
  }
}

export function useLocalStorage<T>(
  key: string, // 保存名
  initialValue: T, // 初期値、データがない時の値
  isValid: (value: unknown) => value is T // 読んだ値が正しいか
): [T, Dispatch<SetStateAction<T>>] {
  // 初回のみ実行
  const [value, setValue] = useState<T>(() => readStorage(key, initialValue, isValid));

  // 値が変わったら保存
  useEffect(() => {
    try{
      localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
    } catch {
      // 保存できなくてもアプリがそのまま動く
    }
  }, [key, value])

  return [value, setValue];
}