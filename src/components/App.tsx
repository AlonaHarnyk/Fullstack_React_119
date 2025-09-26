import axios from "axios";
import { useState, useEffect } from "react";
import Timer from "./Timer";
import Sidebar from "./Sidebar";
import { useLocalStorage } from 'usehooks-ts'


export default function App() {
  const [user, setUser] = useState<{name: string} | null>(null);
  const [clicks, setClicks] = useLocalStorage('my-clicks', 10)
  // const [clicks, setClicks] = useState(() => {
  //   const data = localStorage.getItem("clicks");
  //   if (data !== null) {
  //     return JSON.parse(data);
  //   }
  //   return 0;
  // });



  const [isVisible, setIsVisible] = useState(false);
  const [isSideBarOpen, setIsSideBarOpen] = useState(false)

  useEffect(() => {

    const fetchUser = async () => {
      try {
        const res = await axios.get<{name: string}>(`https://swapi.info/api/people/1`)
        setUser(res.data)
      } catch (error) {
        console.log(error)
      }
    }

    fetchUser()

    // axios
    //   .get(`https://swapi.info/api/people/${clicks}`)
    //   .then((response) => setUser(response.data));
  }, []);

  useEffect(() => {
    console.log(clicks)

    return () => {
      console.log('return')
    }

  }, [clicks])

  console.log('App rendered')

  const openSidebar = () => setIsSideBarOpen(true)
  const closeSidebar = () => setIsSideBarOpen(false)

  useEffect(() => {
    localStorage.setItem("clicks", JSON.stringify(clicks));
  }, [clicks]);

  return (
    <>
      <h1>Side effects</h1>
      <button onClick={() => setIsVisible(!isVisible)}>Show timer</button>
      {isVisible && <Timer />}
      <button onClick={() => setClicks(clicks + 1)}>Click</button>
      <p>{clicks}</p>
      {user && <pre>{user.name}</pre>}
      <button onClick={openSidebar}>Open sidebar</button>
      {isSideBarOpen && <Sidebar onClose={closeSidebar} />}
    </>
  );
}
