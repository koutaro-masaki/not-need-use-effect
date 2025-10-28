import { useState } from "react";

const App: React.FC = () => {
  const [userName, setUserName] = useState("Bob");
  const [pending, setPending] = useState(false);
  // 更新APIのつもり
  // 2秒待ってから状態に反映する
  const handlePostUpdateUserName = async (value: string) => {
    if (value === userName) return;

    setPending(true);
    await new Promise((r) => setTimeout(r, 2000));
    setUserName(value);
    setPending(false);
  };

  return (
    <div>
      <h1>Dialog State Demo</h1>

      <div>ユーザー名 in サーバー：{userName}</div>

      <div>{pending && "通信中..."}</div>

      <div>
        ユーザー名 in クライアント：
        <UserName
          key={userName}
          name={userName}
          onSubmit={handlePostUpdateUserName}
        />
      </div>

      <div>
        <button type="button" onClick={() => setUserName("Bob")}>
          ユーザー名リセット
        </button>
      </div>
    </div>
  );
};

type UserNameProps = {
  name: string;
  onSubmit: (value: string) => void;
};
const UserName: React.FC<UserNameProps> = (props) => {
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

export default App;
