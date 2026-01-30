export default function DirectionsPage() {
  return (
    <div className="p-8">
      <h1 className="text-4xl font-bold mb-8">Directions</h1>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-4">For Exhibitors</h2>
        <p className="text-lg">
          If you have registered to show your car, please use the entrance point
          highlighted below, as all other access routes will be shut.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-4">For Spectators</h2>
        <p className="text-lg">
          If you are coming to the show as a spectator, please come to the park
          on foot. There will be no parking inside the park. If you are planning
          on driving to the show, please be mindful of street parking and make
          sure that you do not block any driveways or other access routes in
          case of an emergency.
        </p>
      </section>
    </div>
  );
}
