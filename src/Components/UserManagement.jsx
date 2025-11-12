import React, { useState, useEffect } from "react";
import axios from "axios";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");
  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingPosts, setLoadingPosts] = useState(false);
  const [error, setError] = useState(null);

  
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("https://jsonplaceholder.typicode.com/users");
        setUsers(res.data);
      } catch (err) {
        setError("Failed to fetch users.");
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, []);

  
  useEffect(() => {
    if (selectedUser) {
      const fetchPosts = async () => {
        setLoadingPosts(true);
        try {
          const res = await axios.get(
            `https://jsonplaceholder.typicode.com/posts?userId=${selectedUser.id}`
          );
          setPosts(res.data);
        } catch (err) {
          setError("Failed to fetch posts.");
        } finally {
          setLoadingPosts(false);
        }
      };
      fetchPosts();
    }
  }, [selectedUser]);

  
  const filteredUsers = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.container}>
      <h2>User Management System</h2>

      
      <input
        type="text"
        placeholder="Search by name..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.input}
      />

      
      {loadingUsers ? (
        <p>Loading users...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <ul style={styles.list}>
          {filteredUsers.map((user) => (
            <li
              key={user.id}
              style={{
                ...styles.userItem,
                backgroundColor:
                  selectedUser?.id === user.id ? "#e0f7fa" : "#fff",
              }}
              onClick={() => setSelectedUser(user)}
            >
              <strong>{user.name}</strong> <br />
              <small>{user.email}</small>
            </li>
          ))}
        </ul>
      )}

     
      {selectedUser && (
        <div style={styles.details}>
          <h3>{selectedUser.name}'s Details</h3>
          <p>
            <strong>Email:</strong> {selectedUser.email}
          </p>
          <p>
            <strong>Phone:</strong> {selectedUser.phone}
          </p>
          <p>
            <strong>Company:</strong> {selectedUser.company.name}
          </p>

          <h4>Posts:</h4>
          {loadingPosts ? (
            <p>Loading posts...</p>
          ) : (
            <ul style={styles.posts}>
              {posts.slice(0, 5).map((post) => (
                <li key={post.id}>
                  <strong>{post.title}</strong>
                  <p>{post.body}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    margin: "20px auto",
    width: "80%",
    textAlign: "center",
  },
  input: {
    padding: "8px",
    margin: "10px",
    width: "250px",
  },
  list: {
    listStyle: "none",
    padding: 0,
    maxHeight: "200px",
    overflowY: "auto",
    border: "1px solid #ccc",
    borderRadius: "8px",
  },
  userItem: {
    padding: "10px",
    borderBottom: "1px solid #eee",
    cursor: "pointer",
  },
  details: {
    marginTop: "20px",
    background: "#f9f9f9",
    padding: "15px",
    borderRadius: "8px",
  },
  posts: {
    listStyle: "none",
    padding: 0,
    textAlign: "left",
  },
};

export default UserManagement;
