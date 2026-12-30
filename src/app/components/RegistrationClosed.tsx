import { show } from "@/content/site";

export default function RegistrationClosed() {
  return (
    <p className="closed">
      Registration for {show.year} isn’t open yet. For enquiries, email{" "}
      <span>
        <a href={`mailto:${show.email}`}>{show.email}</a>.
      </span>
    </p>
  );
}
