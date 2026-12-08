import { Mic, VideoOff, Phone, StarCheckIcon,LucideFlower2, DiamondIcon } from "lucide-react";

export default function Hero() {
  return (
    <>
      <div className="hero-content">
        <p className="rating"><LucideFlower2 size = {20}/> 4.5/5 User Rating <LucideFlower2 size = {20}/></p>
        <h1>
          Meetings that
          <br />
          always think ahead.
        </h1>
        <p className="hero-copy">
          Meet, collaborate, and get things done with AI by your side.
          <br />
          Turn conversations into meaningful outcomes.
        </p>
        <div className="hero-actions">
          <a className="button button-light">Start for free</a>
          <a className="button button-dark">Book a demo</a>
        </div>
        <p className="hero-note">No credit card required <DiamondIcon size = {10}/> Free forever plan</p>
        <p className="rating-2"><StarCheckIcon size = {20}/> geting Straight to the point....</p>
      </div>
      

      <div className="hero-bottom-buttons">
        <button type="button">
          <Mic size={15} />
        </button>
        <button type="button">
          <VideoOff size={15} />
        </button>
        <button className="end-call" type="button" aria-label="End meeting">
          <Phone size={15} />
        </button>
      </div>
    </>
  );
}