# AGENTS.md — Todo App 実装ガイド

## プロジェクト概要

- **プロジェクト名**: Todo App
- **バージョン**: 1.0.0
- **技術スタック**: React + TypeScript + Vite
- **目的**: React / TypeScript の基礎を学びながら、TodoアプリをSTEP形式で実装する。

---

## ディレクトリ構成

```
src/
├── App.tsx          # 全体管理・State保持
├── main.tsx         # エントリーポイント
├── index.css
├── components/
│   ├── TodoForm.tsx    # 入力欄・追加ボタン
│   ├── TodoItem.tsx    # Todo1件表示
│   ├── TodoList.tsx    # Todo一覧表示
│   └── TodoSummary.tsx # 件数表示
└── types/
    └── todo.ts          # Todo型定義
```

---

## データモデル

```ts
// types/todo.ts
interface Todo {
  id: number;
  title: string;
  completed: boolean;
}
```

---

## コンポーネント仕様

### `App.tsx`
- 全Stateを保持する最上位コンポーネント
- `todos: Todo[]` と `title: string` を useState で管理

### `TodoForm`
| Props  | 型                      |
|--------|-------------------------|
| onAdd  | (title: string) => void |

### `TodoList`
| Props    | 型                       |
|----------|--------------------------|
| todos    | Todo[]                   |
| onDelete | (id: number) => void     |
| onToggle | (id: number) => void     |

### `TodoItem`
| Props    | 型                       |
|----------|--------------------------|
| todo     | Todo                     |
| onDelete | (id: number) => void     |
| onToggle | (id: number) => void     |

### `TodoSummary`
| Props | 型     |
|-------|--------|
| todos | Todo[] |

---

## 機能一覧

| No    | 機能     | 概要                                       |
|-------|----------|--------------------------------------------|
| F-001 | Todo追加 | 入力欄に入力し「追加」ボタン押下でTodo追加 |
| F-002 | Todo削除 | 削除ボタン押下で対象Todoを削除             |
| F-003 | 完了切替 | チェックボックスで完了状態をトグル         |
| F-004 | 件数表示 | 未完了・完了・合計の件数を画面下部に表示   |

---

## 実装ロードマップ（STEPガイド）

エージェントはこのロードマップに従って、1STEPずつ実装を進める。
各STEPには **学ぶこと** と **完了条件** が明示されている。

---

### フェーズ0 開発環境

#### STEP 1 — プロジェクト作成

- **目的**: Vite + React + TypeScriptのプロジェクト構成を理解する
- **学ぶこと**: Viteのプロジェクト構成 / `src/main.tsx` / `src/App.tsx`
- **完了条件**: アプリが `http://localhost:5173` で起動する

---

### フェーズ1 画面を表示する

#### STEP 2 — タイトルを表示する

- **目的**: JSXを書けるようになる
- **学ぶこと**: JSX / HTMLとの違い / `App.tsx`
- **完了条件**: ブラウザに `Todo App` が表示される

#### STEP 3 — レイアウトを作る

- **目的**: Reactでも通常のHTMLが書けることを理解する
- **学ぶこと**: `div` / `input` / `button` / `ul` / `li`
- **完了条件**: 入力欄・追加ボタン・リスト領域がレイアウトされる（まだ動作不要）

---

### フェーズ2 Componentを理解する

#### STEP 4 — TodoFormを作る

- **目的**: Componentとは何かを理解する
- **学ぶこと**: `function Component()` / Component分割
- **構成**:
  ```
  page
  └── TodoForm
  ```

#### STEP 5 — TodoListを作る

- **学ぶこと**: Componentの追加
- **構成**:
  ```
  page
  └── TodoList
  ```

#### STEP 6 — TodoItemを作る

- **学ぶこと**: Componentのネスト
- **構成**:
  ```
  TodoList
  └── TodoItem
  ```

---

### フェーズ3 TypeScript

#### STEP 7 — Todo型を作る

- **目的**: `interface` を理解する
- **学ぶこと**: `interface` / オブジェクト型
- **実装**:
  ```ts
  interface Todo {
    id: number;
    title: string;
    completed: boolean;
  }
  ```

#### STEP 8 — ダミーデータを表示する

- **学ぶこと**: 配列 / オブジェクト
- **実装**:
  ```ts
  const todos: Todo[] = [
    { id: 1, title: "牛乳を買う", completed: false },
    { id: 2, title: "散歩する",   completed: true  },
  ];
  ```

---

### フェーズ4 mapを理解する

#### STEP 9 — mapで一覧表示

- **目的**: 配列をJSXにレンダリングできるようになる
- **学ぶこと**: `map()` / `key`
- **実装**:
  ```ts
  todos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
  ```

---

### フェーズ5 Props

#### STEP 10 — Propsでデータを渡す

- **目的**: 親→子へデータを渡す仕組みを理解する
- **学ぶこと**: Props / 親子Component
- **データフロー**:
  ```
  App.tsx → TodoList → TodoItem
  ```

---

### フェーズ6 useState

#### STEP 11 — 入力欄をState化

- **学ぶこと**: `useState` / `onChange`
- **実装**:
  ```ts
  const [title, setTitle] = useState("");
  ```

#### STEP 12 — Todo一覧をState化

- **学ぶこと**: State管理
- **実装**:
  ```ts
  const [todos, setTodos] = useState<Todo[]>([]);
  ```

---

### フェーズ7 Event

#### STEP 13 — 追加ボタンを押せるようにする

- **学ぶこと**: `onClick` / イベントハンドラ

#### STEP 14 — Todo追加ロジックを実装する (F-001)

- **学ぶこと**: State更新 / `setTodos`
- **処理フロー**:
  ```
  入力値チェック（空文字はスキップ）
  → Todo生成（id / title / completed: false）
  → setTodos で一覧に追加
  → 入力欄クリア
  ```

---

### フェーズ8 削除

#### STEP 15 — 削除ボタンを実装する (F-002)

- **学ぶこと**: `filter()`
- **実装**:
  ```ts
  setTodos(todos.filter((t) => t.id !== id));
  ```

---

### フェーズ9 完了切替

#### STEP 16 — チェックボックスを実装する (F-003)

- **学ぶこと**: `map()` / オブジェクト更新（スプレッド構文）
- **実装**:
  ```ts
  setTodos(todos.map((t) =>
    t.id === id ? { ...t, completed: !t.completed } : t
  ));
  ```

---

### フェーズ10 条件分岐

#### STEP 17 — 件数表示を実装する (F-004)

- **学ぶこと**: `filter()` / `length`
- **表示項目**:
  - 未完了件数 (`completed === false`)
  - 完了件数 (`completed === true`)
  - 合計件数

---

### フェーズ11 コンポーネント整理

#### STEP 18 — TodoSummaryを作る

- **学ぶこと**: Component分割
- `TodoSummary` に件数表示ロジックを切り出す

#### STEP 19 — typesフォルダを作成する

- **学ぶこと**: 型を分ける理由
- `types/todo.ts` に `Todo` interfaceを移動する

#### STEP 20 — Propsの型を整理する

- **学ぶこと**: 型をまとめる / 再利用性の向上

---

### フェーズ12 リファクタリング

#### STEP 21 — コードを整理する

- 不要なコード・コメントを削除する

#### STEP 22 — 命名を改善する

- 変数名・関数名が意図を表しているか確認する

#### STEP 23 — 完成確認

- コードを最初から全て読み通す
- 動作確認（追加・削除・完了切替・件数表示）

---

## 実装ルール

エージェントが実装する際は以下のルールを守ること。

1. **1STEPずつ進める**: 次のSTEPへ進む前に完了条件を満たしていること。
2. **TypeScriptを使う**: `any` 型は使用禁止。必ず型を明示する。
3. **Props型を定義する**: 各コンポーネントは Props の `interface` を定義する。
4. **空文字チェック**: Todo追加時に空文字は追加しない。
5. **keyを必ず付ける**: `map()` でリストを描画するときは必ず `key` を指定する。
6. **コンポーネントを分割する**: 1コンポーネント1責務を意識する。
7. **Stateは App.tsx で管理**: 子コンポーネントは Props で受け取る。
8. **進捗を記録する**: STEPが完了するたびに `docs/Todo.md` の該当STEP見出しに `✅` を付ける。

---

## 最終確認チェックリスト

実装完了後、以下を自分の言葉で説明できるか確認する。

- [ ] JSXとは何か
- [ ] Componentとは何か
- [ ] Componentを分割する理由
- [ ] Propsとは何か
- [ ] 親コンポーネント・子コンポーネントの関係
- [ ] `interface` とは何か
- [ ] `Todo[]` が意味するもの
- [ ] `useState` の役割
- [ ] `setState` を呼ぶと何が起きるか
- [ ] `map()` を使う理由
- [ ] `filter()` を使う理由
- [ ] `key` が必要な理由
- [ ] `onClick` と `onChange` の違い
- [ ] データが `App.tsx → TodoList → TodoItem` と流れる理由
