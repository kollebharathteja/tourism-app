import { useMutation } from "convex/react";
import { api } from "../../convex/_generated/api";

function PlaceCard({ place, user }) {
  const deletePlace = useMutation(api.places.deletePlace);

  return (
    <div>
      <h3>{place.name}</h3>
      <img src={place.imageUrl} width="200" />
      <p>{place.description}</p>

      {user?.role === "admin" && (
        <button
          onClick={() =>
            deletePlace({ id: place._id, userId: user._id })
          }
        >
          Delete
        </button>
      )}
    </div>
  );
}

export default PlaceCard;