# You not need useEffect

useEffectを解消する実装パターンのサンプルプロジェクト。

## 概要

以下の要件を満たすコンポーネントの実装です
- サーバーに保存されているユーザー名を表示する
- 名前をクリックするとinputに切り替わり、自由に編集できる
- フォーカスが外れる時に保存処理が実行される
- 保存処理を待っている間も編集後の内容を表示する（ちらつきを回避する）
- 自分の編集以外の要因でサーバーの値が変更されたら表示に反映させたい

ただし、以下の要件は満たしません
- 編集中にサーバーの値が変更されたら表示に反映するのを待ちたい

## インストール

```bash
npm install
```

## 使用方法

開発サーバーを起動：

```bash
npm run dev
```

ブラウザで `http://localhost:5173` にアクセスしてください。

## 解説

https://ja.react.dev/learn/you-might-not-need-an-effect#resetting-all-state-when-a-prop-changes と https://zenn.dev/uhyo/articles/react-key-techniques を読むのが良いです。

![図解](./figure.png)

「使う側が`key`を指定する必要を知っていないといけないのは気持ち悪い」ということであれば、もう一段コンポーネントを被せて、keyの存在を隠蔽すると良いです。
```tsx
export const UserName: React.FC<UserNameProps> = (props) => {
  return <UserNameImpl key={props.name} {...props} />;
};
const UserNameImpl: React.FC<UserNameProps> = ({ name, onSubmit }) => {
  const [value, setValue] = useState(name);
  const [editing, setEditing] = useState(false);

  return editing ? (
    <input
      value={value}
      onChange={(e) => setValue(e.target.value)}
      onBlur={() => {
        setEditing(false);
        onSubmit(value);
      }}
    />
  ) : (
    <span onClick={() => setEditing(true)}>{value}</span>
  );
};
```