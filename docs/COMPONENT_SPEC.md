# Todoアプリ設計書 
- プロジェクト名：Todo App 
- バージョン：1.0.0 
- 作成日：2026-08-03 
- 開発環境：React + TypeScript + Vite 
--- 

# 1. 概要
## 目的 Todoを管理するシンプルなWebアプリを作成する。
 Reactの基本的な考え方である
- Component
- Props
- State
- Event
- List表示
- TypeScript
 を学習することを目的とする。
 ---
  # 2. 画面一覧
|画面ID|画面名| 
|-------|-------|
|SCR-001|Todo一覧画面|
画面は1画面のみ。 

---

# 3. 画面レイアウト
+------------------------------------------------+
　　　　　　　　　　　　 Todo App
+----------------------------------------------+ 
入力欄
 [　　　　　　　]
 [追加] 
 -----------------------------------------------
  □ 牛乳を買う
  　　 　　[削除] 
  -----------------------------------------------
   ☑ 散歩する 
   　　　　[削除] 
   
   -----------------------------------------------
   未完了：1件 
   完了：1件 
   合計：2件
　 +------------------------------------------------+
---

# 4. 機能一覧

|No|機能|
|---|----|
|F-001|Todo追加|
|F-002|Todo削除|
|F-003|完了切替|
|F-004|件数表示|

---

# 5. 機能詳細

## F-001 Todo追加

### 概要

入力欄に文字を入力し「追加」ボタンを押すとTodoを追加する。

### 入力

- Todo名

### 処理

1. 入力チェック
2. Todo生成
3. 一覧へ追加
4. 入力欄クリア

### エラー

空文字の場合
追加しない
---

## F-002 Todo削除

### 概要

削除ボタン押下で対象Todoを削除する。

---

## F-003 完了切替

### 概要

チェックボックス押下で完了状態を切り替える。

false → true

true → false

---

## F-004 件数表示

画面下に

- 未完了件数
- 完了件数
- 合計件数

を表示する。

---

# 6. データ設計

## Todo

|項目|型|必須|
|----|----|----|
|id|number|〇|
|title|string|〇|
|completed|boolean|〇|

TypeScript
ts interface Todo { id: number; title: string; completed: boolean; }
---

# 7. 状態管理

React useStateを使用する。
ts const [todos, setTodos] = useState<Todo[]>([]);
入力欄
ts const [title, setTitle] = useState("");
---

# 8. コンポーネント設計
src/ ├ App.tsx components/ ├ TodoForm.tsx ├ TodoItem.tsx ├ TodoList.tsx └ TodoSummary.tsx
---

## page.tsx

役割

- 全体管理
- State保持

---

## TodoForm

役割

- 入力欄
- 追加ボタン

Props

|名前|型|
|----|----|
|onAdd|(title:string)=>void|

---

## TodoList

役割

Todo一覧表示

Props

|名前|型|
|----|----|
|todos|Todo[]|
|onDelete|(id:number)=>void|
|onToggle|(id:number)=>void|

---

## TodoItem

役割

Todo1件表示

Props

|名前|型|
|----|----|
|todo|Todo|
|onDelete|(id:number)=>void|
|onToggle|(id:number)=>void|

---

## TodoSummary

役割

件数表示

Props

|名前|型|
|----|----|
|todos|Todo[]|

---

# 9. ディレクトリ構成
src/ ├ App.tsx ├ main.tsx ├ index.css ├ components/ │ ├ TodoForm.tsx │ ├ TodoItem.tsx │ ├ TodoList.tsx │ └ TodoSummary.tsx └ types/ └ todo.ts
---

# 10. 今回学ぶReact

- JSX
- Component
- Props
- useState
- Event
- map
- key
- 条件分岐

---

# 11. 今回学ぶTypeScript

- interface
- 型注釈
- 配列
- オブジェクト
- 関数型

---

# 12. 実装順序

1. プロジェクト作成
2. 画面レイアウト作成
3. Todo型作成
4. Todo一覧表示（ダミーデータ）
5. useState導入
6. Todo追加
7. Todo削除
8. 完了切替
9. 件数表示
10. コンポーネント分割
11. リファクタリング

---

# 完成イメージ

✅ Todo追加

✅ Todo削除

✅ 完了切替

✅ 件数表示

✅ コンポーネント分割

✅ TypeScript対応

---

# 学習目標

このアプリ完成後、以下を説明できるようになること。

- React Componentとは何か
- Propsとは何か
- Stateとは何か
- useStateの役割
- mapを使う理由
- keyが必要な理由
- TypeScriptのinterfaceとは何か
- コンポーネントを分割する理由

上記設計書を学びの区切りが分かるように細かく区切ったTODOリストを作成してください。