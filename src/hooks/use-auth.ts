const localApiAddress = `http://localhost:3001`;

const fetchFunc = async () => {
    
}

const useAuth = () => {
  const createUser = async (userInfo: {
    name: string;
    email: string;
    password: string;
    personalNumber: number;
  }) => {
    const json = await fetch(`${localApiAddress}/users`, {
      method: "POST",
      body: JSON.stringify(userInfo),
      headers: {
        "Content-Type": "application/json"
      }
    });
    const response = json.json();
    console.log(response);
  };

  const logIn = (email: string, password: string) => {};

  return {
    createUser,
    logIn
  };
};

export default useAuth;
