import Image from "next/image";
import Link from "next/link";
import Directions from "./components/Directions";
import FaqList from "./components/FaqList";
import Palms from "./components/Palms";
import RegistrationClosed from "./components/RegistrationClosed";
import Slideshow from "./components/home/Slideshow";
import { photos } from "@/content/photos";
import { faqs, registerHref, registrationOpen, show } from "@/content/site";
import gmbbLogo from "../../public/GMBB_logo.png";
import lexusLogo from "../../public/Lexus_logo.png";
import mazdaLogo from "../../public/Mazda_logo.png";
import mgLogo from "../../public/MG_logo.png";
import nwaaLogo from "../../public/NWAA_logo.png";
import rrgLogo from "../../public/RRG_logo.png";

const doors = [
  {
    title: "Visit",
    text: "Something for everyone, completely free",
    button: "The show",
    href: "/#visit",
    photo: photos.vwCamper,
    position: "50% 50%",
    className: "sea",
  },
  {
    title: "Exhibit",
    text: "Free to display, for owners and clubs",
    button: "Register",
    href: registerHref,
    photo: photos.redRoadster,
    position: "58% 50%",
    className: "red",
  },
  {
    title: "Directions",
    text: "Didsbury Park, please park considerately and head to the park on foot",
    button: "Find us",
    href: "/#directions",
    photo: photos.militaryVehicles,
    position: "46% 50%",
    className: "gold",
  },
  {
    title: "Support",
    text: "North West Air Ambulance and Greater Manchester Blood Bikes",
    button: "Our charities",
    href: "/#charity",
    photo: photos.miniMoke,
    position: "56% 50%",
    className: "rust",
  },
];

const sponsors = [
  { name: "RRG", logo: rrgLogo, href: "https://www.rrg-group.com/lexus/" },
  { name: "Lexus", logo: lexusLogo, href: "https://www.rrg-group.com/lexus/" },
  { name: "MG", logo: mgLogo, href: "https://www.mg.co.uk/" },
  { name: "Mazda", logo: mazdaLogo, href: "https://www.mazda.co.uk/" },
];

export default function Home() {
  return (
    <>
      <header className="hero">
        <svg className="sun" viewBox="-100 -100 200 200" aria-hidden="true">
          <circle r="100" fill="#e47a2f" />
          <circle r="80" fill="#ea9336" />
          <circle r="60" fill="#f0ad3c" />
          <circle r="40" fill="#f7cc72" />
        </svg>
        <Palms
          className="palms"
          viewBox="0 0 560 700"
          preserveAspectRatio="xMaxYMax meet"
          trees={[
            { palm: 1, transform: "translate(415 710) scale(.62)" },
            { palm: 2, transform: "translate(330 710) scale(.55)" },
          ]}
        />
        <div className="picture">
          <Image
            src={photos.blackChevrolet.src}
            alt={photos.blackChevrolet.alt}
            sizes="(max-width: 820px) 135vh, max(54vw, 90vh)"
            priority
          />
        </div>
        <div className="intro">
          <h1>Didsbury Car Show</h1>
          <p>Free admission. Free to display.</p>
          <Link className="button" href={registerHref}>
            Register your car
          </Link>
          <Link className="button light" href="/#visit">
            Plan your visit
          </Link>
        </div>
      </header>

      <div className="facts">
        <dl className="wrap">
          <div>
            <dt>Date</dt>
            <dd>{show.date}</dd>
          </div>
          <div>
            <dt>Time</dt>
            <dd>{show.time}</dd>
          </div>
          <div>
            <dt>Location</dt>
            <dd>{show.location}</dd>
          </div>
        </dl>
      </div>

      <div className="wrap doors">
        {doors.map((door) => (
          <Link key={door.title} className={door.className} href={door.href}>
            <Image
              src={door.photo.src}
              alt={door.photo.alt}
              sizes="(max-width: 820px) 100vw, 640px"
              style={{ objectPosition: door.position }}
            />
            <div>
              <h2>{door.title}</h2>
              <p>{door.text}</p>
              <span className="pill">{door.button}</span>
            </div>
          </Link>
        ))}
      </div>

      <section className="welcome" id="visit">
        <div className="picture">
          <Image
            src={photos.beachBuggy.src}
            alt={photos.beachBuggy.alt}
            sizes="(max-width: 820px) 120vw, 80vw"
          />
        </div>
        <div className="text">
          <h2 className="heading">Welcome to Didsbury Car Show</h2>
          <p>
            Join us for an exciting event showcasing a diverse range of
            vehicles, from classic cars to modern marvels. Whether you&apos;re a
            car enthusiast or just looking for a fun day out, there&apos;s
            something for everyone. Don&apos;t miss out on the chance to enjoy a
            day filled with excitement. We look forward to seeing you there!
          </p>
        </div>
      </section>

      <Slideshow />
      <Directions />

      <section className="register" id="register">
        <div className="wrap">
          <div>
            <h2 className="heading">Register your car</h2>
            {registrationOpen ? (
              <Link className="button light" href="/signup">
                Register
              </Link>
            ) : (
              <RegistrationClosed />
            )}
          </div>
          <ul>
            {registrationOpen && <li>{faqs.register.answer}</li>}
            <li>{faqs.arrive.answer}</li>
            <li>{faqs.day.answer}</li>
          </ul>
        </div>
      </section>
      <div className="stripes" />

      <section className="charity" id="charity">
        <div className="wrap">
          <div className="logos">
            <a href="https://www.nwairambulance.org.uk/">
              <Image src={nwaaLogo} alt="North West Air Ambulance" />
            </a>
            <a href="https://www.gmbb.org.uk/">
              <Image src={gmbbLogo} alt="Greater Manchester Blood Bikes" />
            </a>
          </div>
          <div>
            <h2>
              Proudly supporting North West Air Ambulance and Greater Manchester
              Blood Bikes
            </h2>
            <p>
              Our car show brings the community together to celebrate great cars
              while making a real difference. All donations help fund
              life-saving emergency transport and vital medical deliveries
              across our region. Join us and support the heroes who are there
              when it matters most.
            </p>
          </div>
        </div>
      </section>

      <section className="sponsors" aria-label="Sponsors">
        <div className="wrap">
          <p>
            Sponsored by RRG Lexus, MG and Mazda. Come and see their latest
            models.
          </p>
          <div className="logos">
            {sponsors.map(({ name, logo, href }) => (
              <a key={name} href={href}>
                <Image src={logo} alt={name} sizes="100px" />
              </a>
            ))}
          </div>
        </div>
      </section>

      <section className="faq" id="faq">
        <div className="wrap">
          <h2 className="heading">Frequently asked questions</h2>
          <FaqList
            items={[faqs.time, faqs.fee, faqs.club, faqs.vendor, faqs.day]}
          />
        </div>
      </section>
    </>
  );
}
