const words = [
  { term: "HTML", description: "Webページの構造を定義するために使用されるマークアップ言語。" },
  { term: "CSS", description: "Webページのデザインやレイアウトを指定するための言語。" },
  { term: "JavaScript", description: "Webページに動的な動作を追加するためのプログラミング言語。" },
  { term: "タグ", description: "HTMLで文書の構造を表すために使用される要素。" },
  { term: "属性", description: "HTMLタグに追加情報を与えるもの。" },
  { term: "クラス", description: "複数の要素に共通のスタイルや処理を適用するための名前。" },
  { term: "ID", description: "HTML要素を一意に識別するための名前。" },
  { term: "イベント", description: "ユーザーの操作によって発生する動作。" },
  { term: "関数", description: "特定の処理をまとめて実行できる仕組み。" },
  { term: "変数", description: "データを保存するための入れ物。" },
  { term: "iTerm", description: "macOS用の高機能ターミナルアプリ。" },
  { term: "Docker", description: "実行環境をコンテナとして管理するツール。" },
  { term: "GitHub", description: "ソースコードを管理・共有するためのサービス。" }
];

const wordList = document.getElementById("wordList");
const description = document.getElementById("description");
const searchInput = document.getElementById("search");

// 一覧表示
words.forEach(word => {
  const li = document.createElement("li");
  li.textContent = word.term;
  li.addEventListener("click", () => {
    description.textContent = word.description;
    searchInput.value = word.term;
  });
  wordList.appendChild(li);
});

// 検索機能
searchInput.addEventListener("input", () => {
  const input = searchInput.value.trim();

  if (input === "") {
    description.textContent = "用語をクリック、または検索してください。";
    return;
  }

  const found = words.find(word => word.term === input);

  if (found) {
    description.textContent = found.description;
  } else {
    description.textContent = "該当する用語がありません。";
  }
});
