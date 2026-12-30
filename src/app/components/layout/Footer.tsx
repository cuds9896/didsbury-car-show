import Image from "next/image";
import { show } from "@/content/site";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <Image src="/badge.svg" alt="" width={212} height={142} />
        <p>
          {show.date}, {show.time}
          <br />
          {show.location}
        </p>
        <p>
          For enquiries, please contact us at
          <br />
          <a href={`mailto:${show.email}`}>{show.email}</a>
        </p>
      </div>
    </footer>
  );
}
