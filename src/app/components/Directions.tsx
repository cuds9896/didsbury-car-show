import Image from "next/image";
import exhibitorMap from "../../../public/ExhibitorMap.jpg";

export default function Directions({ as: Title = "h2" }: { as?: "h1" | "h2" }) {
  return (
    <section className="directions" id="directions">
      <div className="wrap">
        <div className="text">
          <Title className="heading">Directions</Title>
          <h3>For spectators</h3>
          <p>
            If you are coming to the show as a spectator, please come to the
            park on foot. There will be no parking inside the park. If you are
            planning on driving to the show, please be mindful of street parking
            and make sure that you do not block any driveways or other access
            routes in case of an emergency.
          </p>
          <h3>For exhibitors</h3>
          <p>
            If you have registered to show your car, please use the entrance
            point highlighted on the map, as all other access routes will be
            shut.
          </p>
        </div>
        <Image
          src={exhibitorMap}
          alt="Map showing the exhibitor route: along Sandhurst Road from Wilmslow Road, then into the park at the Dalston Drive corner"
          sizes="(max-width: 820px) 100vw, 600px"
        />
      </div>
    </section>
  );
}
