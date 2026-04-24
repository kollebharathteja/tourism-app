import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import PlaceCard from "../components/PlaceCard";

function Home() {
  const places = useQuery(api.places.getPlaces);

  return (
    <div>
      <h1>Tourist Places</h1>

      {places?.map((place) => (
        <PlaceCard key={place._id} place={place} />
      ))}
    </div>
  );
}

export default Home;