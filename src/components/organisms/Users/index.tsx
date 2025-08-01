import Card from "../../molecules/Card";
import { useUser } from "../../../context/users";
import CodeBlock from "../../molecules/CodeBlock";
import { UsersContainer } from "./styles";

const Users = () => {
  const { users, addUser, removeUser } = useUser();

  const newUser = { id: 1, name: "Luis", address: "Rua 01" };

  const codeString = `const UserContext = createContext<IUserContext>({} as IUserContext);
  
  export const UserProvider = ({ children }: UserProviderProps) => {
    const [users, setUsers] = useState<UserProps[]>([]);
  
    const addUser = useCallback((user: UserProps) => {
      setUsers((prev) => [...prev, user]);
    }, []);
  
    const removeUser = useCallback(
      (userId: number) => {
        const newUsers = users.filter((user) => user?.id !== userId);
        setUsers(newUsers);
      },
      [users]
    );
  
    return (
      <UserContext.Provider value={{ users, addUser, removeUser }}>
        {children}
      </UserContext.Provider>
    );
  };`;

  return (
    <UsersContainer>
      <Card>
        <h2>Users</h2>

        <button onClick={() => addUser(newUser)}>Add</button>
        <button onClick={() => removeUser(1)}>Remove</button>

        {users?.map((user) => (
          <p key={user?.id}>{user?.name}</p>
        ))}
      </Card>

      <CodeBlock codeString={codeString} />
    </UsersContainer>
  );
};

export default Users;
