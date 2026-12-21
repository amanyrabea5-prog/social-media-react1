import React, { createContext, useState } from "react";

export type userData = {
  _id: string;
  name: string;
  username: string;
  email: string;
  photo?: string;
  cover?: string;
};

type PageProp = {
  isLogin: null | string;
  setLogin: React.Dispatch<React.SetStateAction<string | null>>;
  setUser: React.Dispatch<React.SetStateAction<userData | null>>;
  user: null | userData;
};

export const authContext = createContext<PageProp | null>(null);

export default function AuthContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isLogin, setLogin] = useState<string | null>(() =>
    localStorage.getItem("userToken")
  );

  const [user, setUser] = useState<null | userData>(() => {
    const stored = localStorage.getItem("userData");
    return stored ? JSON.parse(stored) : null;
  });

  return (
    <authContext.Provider value={{ isLogin, setLogin, user, setUser }}>
      {children}
    </authContext.Provider>
  );
}
