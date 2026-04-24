import { useState } from "react";
import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

function AddPlaceForm({ userId }) {
  const addPlace = useMutation(api.places.addPlace);

  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");

  const handleSubmit = async () => {
    await addPlace({
      name,
      description,
      imageUrl,
      userId,
    });

    alert("Place added!");
  };

  return (
    <div>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <textarea
        placeholder="Description"
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        placeholder="Image URL"
        onChange={(e) => setImageUrl(e.target.value)}
      />
      <button onClick={handleSubmit}>Add Place</button>
    </div>
  );
}

export default AddPlaceForm;