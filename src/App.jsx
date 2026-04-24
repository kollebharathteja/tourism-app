import { useState } from "react";
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api.js";

export default function App() {

  // ---------------- LOGIN ----------------

  const loginUser = useMutation(api.users.loginUser);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogin = async () => {
    try {
      const res = await loginUser({
        email,
        password,
      });

      if (res.role === "admin") {
        setIsAdmin(true);
        alert("Admin Login Successful");
      } else {
        alert("Not an admin");
      }

    } catch (err) {
      alert(err.message);
    }
  };

  // ---------------- PLACES ----------------

  const generateUploadUrl = useMutation(api.places.generateUploadUrl);
  const addPlace = useMutation(api.places.addPlace);
  const places = useQuery(api.places.getPlaces);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!image) {
      alert("Select image");
      return;
    }

    try {

      const uploadUrl = await generateUploadUrl();

      const result = await fetch(uploadUrl, {
        method: "POST",
        headers: {
          "Content-Type": image.type,
        },
        body: image,
      });

      const { storageId } = await result.json();

      await addPlace({
        name,
        description,
        storageId,
      });

      alert("Uploaded Successfully");

      setName("");
      setDescription("");
      setImage(null);

    } catch (err) {
      console.error(err);
      alert("Upload failed");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* TITLE */}

      <h1 className="text-4xl font-bold mb-6 text-center">
        Madanapalle Tourism
      </h1>

      {/* LOGIN SECTION */}

      {!isAdmin && (
        <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-md mb-8">

          <h2 className="text-2xl font-bold mb-4 text-center">
            Admin Login
          </h2>

          <input
            type="email"
            placeholder="Enter Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 w-full mb-3 rounded"
          />

          <input
            type="password"
            placeholder="Enter Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="border p-2 w-full mb-3 rounded"
          />

          <button
            onClick={handleLogin}
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded w-full"
          >
            Login
          </button>

        </div>
      )}

      {/* ADMIN PANEL */}

      {isAdmin && (
        <div className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-md mb-8">

          <h2 className="text-2xl font-bold mb-4 text-center">
            Upload Tourist Place
          </h2>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              placeholder="Place Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border p-2 w-full mb-3 rounded"
            />

            <textarea
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="border p-2 w-full mb-3 rounded h-32"
            />

            <input
              type="file"
              onChange={(e) => setImage(e.target.files[0])}
              className="mb-3"
            />

            <button
              type="submit"
              className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded w-full"
            >
              Upload Place
            </button>

          </form>

        </div>
      )}

      {/* PLACES */}

      <h2 className="text-2xl font-bold mb-4 text-center">
        Tourist Places
      </h2>

      <div className="grid md:grid-cols-3 gap-6">

        {places?.map((place) => (
          <div
            key={place._id}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >

            {place.imageUrl && (
              <img
                src={place.imageUrl}
                alt={place.name}
                className="h-48 w-full object-cover"
              />
            )}

            <div className="p-4">

              <h3 className="text-xl font-semibold">
                {place.name}
              </h3>

              <p className="text-gray-600 mt-2">
                {place.description}
              </p>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}