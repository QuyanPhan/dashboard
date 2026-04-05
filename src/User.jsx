import React, { useState } from "react";
import "./User.css";

function User() {
  const [section, setSection] = useState("dashboard");
  const [title, setTitle] = useState("");
  const [topic, setTopic] = useState("Hardware");
  const [message, setMessage] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [searchCategory, setSearchCategory] = useState("All");
  const [isPosting, setIsPosting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const currentUser = "User 1";

  const [posts, setPosts] = useState([
    {
      id: 1,
      username: "User 1",
      title: "Laptop Repair Help",
      topic: "Hardware",
      message: "My laptop screen is flickering. Does anyone know how to fix it?"
    },
    {
      id: 2,
      username: "User 2",
      title: "Website Bug Report",
      topic: "Software",
      message: "The login page shows an error when I enter my password."
    },
    {
      id: 3,
      username: "User 1",
      title: "Project Status",
      topic: "Update",
      message: "Our dashboard design is finished."
    }
  ]);

  const yourPosts = posts.filter((post) => post.username === currentUser);
  const filteredPosts = posts.filter((post) => searchCategory === "All" || post.topic === searchCategory);

  function handleSubmit(e) {
    e.preventDefault();

    if (title === "" || message === "") {
      return;
    }

    setIsPosting(true);

    setTimeout(() => {
      if (editingId === null) {
        const newPost = {
          id: Date.now(),
          username: currentUser,
          title: title,
          topic: topic,
          message: message
        };

        setPosts([newPost, ...posts]);
      } else {
        const updatedPosts = posts.map((post) => {
          if (post.id === editingId) {
            return {
              ...post,
              title: title,
              topic: topic,
              message: message
            };
          }
          return post;
        });

        setPosts(updatedPosts);
        setEditingId(null);
      }

      setTitle("");
      setTopic("Hardware");
      setMessage("");
      setIsPosting(false);
      setSection("yourPosts");
    }, 1000);
  }

  function handleEdit(post) {
    setTitle(post.title);
    setTopic(post.topic);
    setMessage(post.message);
    setEditingId(post.id);
    setSection("create");
  }

  function handleDelete(id) {
    const newPosts = posts.filter((post) => post.id !== id);
    setPosts(newPosts);
  }

  function handleSave() {
    setIsSaving(true);

    setTimeout(() => {
      setIsSaving(false);
    }, 1000);
  }

  return (
    <div className="dashboard">
      <div className="top-bar">User Dashboard</div>

      <div className="dashboard-body">
        <div className="sidebar">
          <h2>Menu</h2>
          <button onClick={() => setSection("dashboard")}>All Posts</button>
          <button onClick={() => setSection("search")}>Search</button>
          <button onClick={() => setSection("create")}>Create Post</button>
          <button onClick={() => setSection("yourPosts")}>Your Posts</button>
          <button onClick={() => setSection("team")}>Team</button>
          <button onClick={() => setSection("profile")}>Profile</button>
        </div>

        <div className="main-content">
          {section === "dashboard" && (
            <div className="posts-area">
              <h2>All Posts</h2>

              {posts.map((post) => (
                <div className="id" key={post.id}>
                  <div className="user">{post.username}</div>
                  <div className="topic">{post.topic}</div>
                  <div className="title">{post.title}</div>
                  <div className="message">{post.message}</div>
                </div>
              ))}
            </div>
          )}

          {section === "search" && (
            <div className="section-box">
              <h2>Search</h2>

              <select value={searchCategory} onChange={(e) => setSearchCategory(e.target.value)}>
                <option value="All">All</option>
                <option value="Hardware">Hardware</option>
                <option value="Software">Software</option>
                <option value="Update">Update</option>
              </select>

              {filteredPosts.length === 0 && <p>No posts found.</p>}

              {filteredPosts.length > 0 && filteredPosts.map((post) => (
                <div className="id" key={post.id}>
                  <div className="user">{post.username}</div>
                  <div className="topic">{post.topic}</div>
                  <div className="title">{post.title}</div>
                  <div className="message">{post.message}</div>
                </div>
              ))}
            </div>
          )}

          {section === "create" && (
            <div className="create-post-box">
              <h2>{editingId === null ? "Create Post" : "Edit Post"}</h2>

              <form onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />

                <select value={topic} onChange={(e) => setTopic(e.target.value)}>
                  <option value="Hardware">Hardware</option>
                  <option value="Software">Software</option>
                  <option value="Update">Update</option>
                </select>

                <textarea
                  placeholder="Message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                ></textarea>

                {!isPosting && <button type="submit" className="post-button">{editingId === null ? "Post" : "Update"}</button>}
                {isPosting && <button type="button" className="post-button" disabled>Posting...</button>}
              </form>
            </div>
          )}

          {section === "yourPosts" && (
            <div className="posts-area">
              <h2>Your Posts</h2>

              {yourPosts.length === 0 && <p>No posts yet.</p>}

              {yourPosts.length > 0 && yourPosts.map((post) => (
                <div className="id" key={post.id}>
                  <div className="user user-row">
                    <span>{post.username}</span>

                    <div className="actions">
                      <button className="edit-button" onClick={() => handleEdit(post)}>Edit</button>
                      <button className="delete-button" onClick={() => handleDelete(post.id)}>Delete</button>
                    </div>
                  </div>

                  <div className="topic">{post.topic}</div>
                  <div className="title">{post.title}</div>
                  <div className="message">{post.message}</div>
                </div>
              ))}
            </div>
          )}

          {section === "team" && (
            <div className="section-box">
              <h2>Team</h2>
              <p>Team posts and updates will show here.</p>
            </div>
          )}

          {section === "profile" && (
            <div className="section-box">
              <h2>Profile</h2>
              <input type="text" placeholder="Edit username" />
              <input type="text" placeholder="Edit team" />
              {!isSaving && <button className="post-button" onClick={handleSave}>Save</button>}
              {isSaving && <button className="post-button" disabled>Saving...</button>}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default User;