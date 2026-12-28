import { fit, photo } from '../heroPhoto';

// Pencil sketch of the banner photo: dodging the grey photo with its own blurred negative leaves only the outlines
export default function Sketch() {
  return (
    <div className="absolute inset-0 isolate bg-white">
      <img {...photo} alt="" className={`${fit} grayscale`} />
      <img {...photo} alt="" className={`${fit} grayscale invert blur-[5px] mix-blend-color-dodge`} />
      <div className="absolute inset-0 bg-[#ece3cf] mix-blend-multiply" />
    </div>
  );
}
