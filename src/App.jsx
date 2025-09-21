import { useState, useEffect } from "react";
import load from "./assets/load.gif";
import axios from "axios";

function App() {
  const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [id, setId] = useState("");
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const[author,setAuthor]=useState("");
    const[publicationYear,setPublicationYear]=useState("");

    function findall() {
        setLoading(true);
        axios.get("http://localhost:8080/api/books")
            .then(response => {
                setUsers(response.data);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    }

    const findbyid = () => {
        if (!id) return;
        setLoading(true);
        axios.get(`http://localhost:8080/api/books/${id}`)
            .then(response => {
                setUsers([response.data]);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    };

    const deleteall = () => {
        setLoading(true);
        axios.delete("http://localhost:8080/api/books")
            .then(() => {
                setUsers([]);
                setLoading(false);
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    };

    const deletebyid = () => {
        if (!id) return;
        setLoading(true);
        axios.delete(`http://localhost:8080/api/books/${id}`)
            .then(() => {
                setUsers(users.filter(user => user.id !== parseInt(id)));
                setLoading(false);
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    };
    const createbook = () =>{
         axios.post("http://localhost:8080/api/books", { title,author,price,publicationYear })
            .then(() => {
                findall();
                setTitle("");
                setAuthor("");
                setPrice("");
                setPublicationYear("");
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });

    }
    const updatebook =()=>{
        axios.put(`http://localhost:8080/api/books/${id}`, { title,author,price,publicationYear })
            .then(() => {
                createbook();
                findall();
                setId("");
                setTitle("");
                setAuthor("");
                setPrice("");
                setPublicationYear("");
            })
            .catch(error => {
                console.error("Error value " + error);
                setLoading(false);
            });
    }

     useEffect(() => {
         findall();
     }, []);

    if (loading) {
        return <img src={load} alt="Loading..." />;
    }

    return (
        <>
            <div>
                <button onClick={findall}>Get All</button>
                <button onClick={findbyid}>Get By ID</button>
                <button onClick={deleteall}>Delete All</button>
                <button onClick={deletebyid}>Delete By ID</button>
                <button onClick={createbook}>Create Book</button>
                <button onClick={updatebook}>Update Book</button>
                <input
                    type="number"
                    placeholder="Enter ID"
                    value={id}
                    onChange={e => setId(e.target.value)}
                   />
                <input
                    type="text"
                  placeholder="Title"
                  value={title}
                    onChange={e => setTitle(e.target.value)}
                  />
                <input
                    type="text"
                    placeholder="author"
                    value={author}
                    onChange={ e => setAuthor(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="Price"
                    value={price}
                    onChange={e => setPrice(e.target.value)}
                />
                <input
                    type="number"
                    placeholder="year"
                    value={publicationYear}
                    onChange={e => setPublicationYear(e.target.value)}
                />

                

            </div>
            <div>
  
    <ul>
      {users.map((user) => (
        <li key={user.id}>
          {user.id} - {user.title} - {user.author} - {user.price} - {user.publicationYear}
        </li>
      ))}
    </ul>
  
</div>
            
        </>
    );
}

export default App;
