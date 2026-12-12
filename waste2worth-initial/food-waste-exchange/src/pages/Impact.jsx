import { useState } from "react";
import { useFood } from "../context/FoodContext";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { storage } from "../firebase/firebaseConfig";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";

export default function Impact() {
  const { foodList } = useFood();
  const [content, setContent] = useState("");
  const [image, setImage] = useState(null);
  const [posts, setPosts] = useState([]);

  const handlePost = async () => {
    let imageUrl = "";
    if (image) {
      const storageRef = ref(storage, `impact/${image.name}`);
      await uploadBytes(storageRef, image);
      imageUrl = await getDownloadURL(storageRef);
    }

    const newPost = { content, imageUrl, likes: 0, id: Date.now() };
    setPosts([newPost, ...posts]);
    setContent("");
    setImage(null);
  };

  const likePost = (id) => {
    setPosts(posts.map(p => p.id === id ? {...p, likes: p.likes+1} : p));
  };

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6">
      <h2 className="text-2xl font-bold mb-4">Impact Feed</h2>

      {/* New Post */}
      <div className="border p-4 rounded shadow space-y-4">
        <ReactQuill value={content} onChange={setContent} />
        <input type="file" onChange={e=>setImage(e.target.files[0])} />
        <button onClick={handlePost} className="bg-primary text-white px-4 py-2 rounded">Post</button>
      </div>

      {/* Feed */}
      <div className="space-y-4">
        {posts.map(post => (
          <div key={post.id} className="border p-4 rounded shadow space-y-2">
            <div dangerouslySetInnerHTML={{ __html: post.content }} />
            {post.imageUrl && <img src={post.imageUrl} alt="impact" className="max-h-64 w-full object-cover rounded"/>}
            <button onClick={()=>likePost(post.id)} className="text-blue-500">👍 {post.likes}</button>
          </div>
        ))}
      </div>
    </div>
  );
}
