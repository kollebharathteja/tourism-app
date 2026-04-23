import { useState } from "react";

import {
  useMutation,
  useQuery,
} from "convex/react";

import { api } from "../convex/_generated/api.js";

function App() {

  const generateUploadUrl =
    useMutation(
      api.places.generateUploadUrl
    );

  const addPlace =
    useMutation(
      api.places.addPlace
    );

  const places =
    useQuery(
      api.places.getPlaces
    );

  const [name, setName] =
    useState("");

  const [
    description,
    setDescription
  ] = useState("");

  const [image, setImage] =
    useState(null);

  const handleSubmit =
    async (e) => {

      e.preventDefault();

      if (!image) {
        alert("Select image");
        return;
      }

      // Generate upload URL
      const uploadUrl =
        await generateUploadUrl();

      // Upload image
      const result =
        await fetch(uploadUrl, {
          method: "POST",

          headers: {
            "Content-Type":
              image.type,
          },

          body: image,
        });

      // Get storage ID
      const { storageId } =
        await result.json();

      // Save to database
      await addPlace({
        name,
        description,
        storageId,
      });

      alert(
        "Uploaded Successfully"
      );

      // Reset form
      setName("");
      setDescription("");
      setImage(null);
    };

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
      }}
    >

      <h1>
        Madanapalle Tourism
      </h1>

      <form
        onSubmit={handleSubmit}
      >

        <input
          type="text"
          placeholder="Place Name"
          value={name}
          onChange={(e) =>
            setName(
              e.target.value
            )
          }
          style={{
            padding: "10px",
            width: "300px",
          }}
        />

        <br />
        <br />

        <textarea
          placeholder="Description"
          value={description}
          onChange={(e) =>
            setDescription(
              e.target.value
            )
          }
          style={{
            padding: "10px",
            width: "300px",
            height: "100px",
          }}
        />

        <br />
        <br />

        <input
          type="file"
          onChange={(e) =>
            setImage(
              e.target.files[0]
            )
          }
        />

        <br />
        <br />

        <button
          type="submit"
          style={{
            padding:
              "10px 20px",
          }}
        >
          Upload Place
        </button>

      </form>

      <hr />

      <h2>
        Tourist Places
      </h2>

      {

        places?.map(
          (place) => (

            <div
              key={place._id}
              style={{
                marginBottom:
                  "30px",
              }}
            >

              <h3>
                {place.name}
              </h3>

              <p>
                {
                  place.description
                }
              </p>

              {

                place.imageUrl && (

                  <img
                    src={
                      place.imageUrl
                    }
                    alt={
                      place.name
                    }
                    width="300"
                  />

                )

              }

            </div>

          )
        )

      }

    </div>
  );
}

export default App;