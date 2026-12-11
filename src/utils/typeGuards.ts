// ======== 保存データの形を確かめる関数（型ガード） ========

// 文字列かどうか
export function isString(value: unknown): value is string {
  return typeof value === "string";
}

// 文字列だけの配列かどうか
export function isStringArray(value: unknown): value is string[]{
  //     配列かどうか              全て文字列か
  return Array.isArray(value) && value.every(isString);
}