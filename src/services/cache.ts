// ======== 取得したデータをlocalStorageに一時保存する（キャッシュ） ========

import type { Maybe } from "../types/common";

// このアプリのキャッシュである目印
const CACHE_PREFIX = "fishingday:cache:v1:";

// 有効時間 今回は1時間
const CACHE_TTL_MS = 60 * 60 * 1000 ;

// 保存する型
type CacheEntry<T> = {
  savedAt: number; // 保存した時刻
  data: T;
}

// 保存してから1時間以内かどうか
function isFresh(savedAt: number): boolean {
  const age = Date.now() - savedAt;
  return age >= 0 && age < CACHE_TTL_MS;
}

// 保存する時の名前を作る
export function createCacheKey(
  apiName: string,
  spotId: string,
  date: string
): string {
  return `${CACHE_PREFIX}${apiName}:${spotId}:${date}`;
}

// キャッシュを読む 1時間以内のものがあればそれを返す
export function readCache<T>(key: string): Maybe<T> {
  try {
    const text = localStorage.getItem(key);
    if(text === null) return null; // 中身がない場合
    // 保存データ JSON形式から値へ
    const entry = JSON.parse(text) as CacheEntry<T>;
    // 保存データが1時間以内のものなら返す
    return isFresh(entry.savedAt) ? entry.data : null;
  } catch {
    return null; 
  }
}

// いらないキャッシュを消す
function removeExpiredCache():void{
  Object.keys(localStorage) // 中身を配列に
    .filter((key) => key.startsWith(CACHE_PREFIX)) // 目印でソート
    .filter((key) => readCache(key) === null) // 読めないキャッシュ
    .forEach((key) => localStorage.removeItem(key));
}

// キャッシュに保存
export function writeCache<T>(
  key: string,
  data: T
): void {
  try {
    removeExpiredCache(); // 保存する前に不要なものを削除
    // 新しいキャッシュデータ
    const entry: CacheEntry<T> = {savedAt: Date.now(), data};
    localStorage.setItem(key, JSON.stringify(entry)); // JSONにして保存
  } catch(error) {
    console.warn(error); // 警告 アプリは動き続ける
  }
}

// キャッシュがあれば返す、なければ取得して保存する
export async function loadWithCache<T>(
  key: string,
  load: () => Promise<T> // キャッシュがない時に取得する関数
): Promise<T> {
  const cached = readCache<T>(key);
  if(cached !== null) return cached; // キャッシュ有り

  const data = await load();
  writeCache(key, data);

  return data;
}