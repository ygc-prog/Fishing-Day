// ======== お気に入りの釣り場を管理するフック ========

import { isStringArray } from "../utils/typeGuards";
import { useLocalStorage } from "./useLocalStorage";

export function useFavorites(){
  // お気に入り登録した釣り場のID
  const [favoriteIds, setFavoriteIds] = useLocalStorage<string[]>("favorite", [], isStringArray);

  // 登録済みなら削除、未登録なら登録
  const toggleFavorite = (id: string) => {
    setFavoriteIds((ids) => 
      ids.includes(id) ? ids.filter((item) => item !== id) : [id, ...ids]
    );
  };

  // 登録されているかどうか
  const isFavorite = (id: string): boolean => favoriteIds.includes(id);

  return {favoriteIds, toggleFavorite, isFavorite};
}